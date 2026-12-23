// Standalone Node.js tool distributed with used_open_sources_license. No packages or credentials.
import { createHash } from 'node:crypto'
import { lstat, mkdir, open, readFile, writeFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

export const publicRoot = 'https://raw.githubusercontent.com/HA193/mitsubunkun/main/used_open_sources_license/'
export const chunkSize = 48 * 1024 * 1024
export const sha256 = bytes => createHash('sha256').update(bytes).digest('hex')
export const sourceName = /^(?:server|extensions|addons|docker)\/[a-zA-Z0-9][a-zA-Z0-9._-]{0,199}$/u
const hex = /^[a-f0-9]{64}$/u
const reserved = /\/(?:con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/iu
const limit = 4 * 1024 * 1024

export function checkTag(tag) {
  if (typeof tag !== 'string' || !/^v(?:0|[1-9]\d*)(?:\.(?:0|[1-9]\d*)){2,3}$/u.test(tag))
    throw new Error('Invalid source version. Use vX.Y.Z or vX.Y.Z.N.')
}

export function checkFile(file) {
  const { path, size, sha256: digest } = file
  if (typeof path !== 'string' || !sourceName.test(path) || path.includes('..') || path.endsWith('.') ||
      reserved.test(path) || !Number.isSafeInteger(size) || size <= 0 || typeof digest !== 'string' || !hex.test(digest))
    throw new Error('Invalid source file record.')
}

export function checkManifest(manifest, tag) {
  checkTag(tag)
  if (manifest?.format !== 1 || manifest.tag !== tag || manifest.chunkSize !== chunkSize ||
      !Array.isArray(manifest.files) || !manifest.files.length) throw new Error('Invalid source manifest for ' + tag)
  const names = new Set()
  const objects = new Map()
  for (const file of manifest.files) {
    checkFile(file)
    const name = file.path.toLowerCase()
    if (names.has(name)) throw new Error('Duplicate source file: ' + file.path)
    names.add(name)
    if (!Array.isArray(file.parts) || file.parts.length !== Math.ceil(file.size / chunkSize))
      throw new Error('Invalid part count: ' + file.path)
    for (const [index, hash] of file.parts.entries()) {
      const size = Math.min(chunkSize, file.size - index * chunkSize)
      if (typeof hash !== 'string' || !hex.test(hash) || (objects.has(hash) && objects.get(hash) !== size))
        throw new Error('Invalid part: ' + file.path)
      objects.set(hash, size)
    }
  }
  return objects
}

export const sumsFor = files => files.map(file => file.sha256 + '  ' + file.path + '\n').join('')

async function localBytes(root, path, max) {
  const [dir, name] = path.split('/')
  const file = join(root, dir, name)
  const stat = await lstat(file)
  if (!(await lstat(join(root, dir))).isDirectory() || !stat.isFile() || stat.size > max)
    throw new Error('Invalid source input: ' + path)
  return readFile(file)
}

export async function downloadBytes(path, max, request = fetch) {
  const response = await request(publicRoot + path, { redirect: 'error', signal: AbortSignal.timeout(180000) })
  if (response.status !== 200 || !response.body) {
    await response.body?.cancel()
    throw new Error('Cannot fetch ' + path + ' (HTTP ' + response.status + ')')
  }
  const chunks = []
  let bytes = 0
  for await (const part of response.body) {
    bytes += part.length
    if (bytes > max) throw new Error('Oversized source input: ' + path)
    chunks.push(part)
  }
  return Buffer.concat(chunks, bytes)
}

export async function restoreSources(tag, { root = import.meta.dirname, output, expected, download, request } = {}) {
  checkTag(tag)
  if (expected !== undefined && (typeof expected !== 'string' || !hex.test(expected)))
    throw new Error('Invalid expected SHA-256.')
  const get = download ? (path, max) => downloadBytes(path, max, request) : (path, max) => localBytes(root, path, max)
  const bytes = await get(tag + '/manifest.json', limit)
  const digest = sha256(bytes)
  const checksum = await get(tag + '/manifest.json.sha256', 100)
  if ((expected !== undefined && digest !== expected) || checksum.toString() !== digest + '  manifest.json\n')
    throw new Error('Source manifest SHA-256 mismatch.')
  const manifest = JSON.parse(bytes)
  const objects = checkManifest(manifest, tag)
  const sums = sumsFor(manifest.files)
  if ((await get(tag + '/SHA256SUMS.txt', limit)).toString() !== sums) throw new Error('Source file list mismatch.')
  if (output) {
    await mkdir(output)
    const groups = new Set(manifest.files.map(file => file.path.split('/')[0]))
    for (const group of groups) await mkdir(join(output, group))
  }
  let total = 0
  for (const file of manifest.files) {
    const hash = createHash('sha256')
    const writer = output ? await open(join(output, file.path), 'wx') : null
    try {
      for (const id of file.parts) {
        const size = objects.get(id)
        const data = await get('objects/' + id + '.part', size)
        if (data.length !== size || sha256(data) !== id) throw new Error('Source part SHA-256 mismatch: ' + id)
        hash.update(data)
        if (writer) await writer.writeFile(data)
      }
      if (hash.digest('hex') !== file.sha256) throw new Error('Source file SHA-256 mismatch: ' + file.path)
    } finally {
      await writer?.close()
    }
    total += file.size
  }
  if (output) await writeFile(join(output, 'SHA256SUMS.txt'), sums, { flag: 'wx' })
  return { tag, digest, files: manifest.files.length, objects: objects.size, bytes: total }
}

if (import.meta.main) {
  const { positionals, values } = parseArgs({
    allowPositionals: true,
    options: { verify: { type: 'boolean' }, download: { type: 'boolean' }, sha256: { type: 'string' } },
  })
  if (positionals.length !== (values.verify ? 1 : 2) || (!values.verify && !positionals[1]))
    throw new Error('Usage: node restore.mjs vX.Y.Z <new-directory> | --verify [--download] [--sha256 HASH]')
  const output = values.verify ? undefined : resolve(positionals[1])
  const result = await restoreSources(positionals[0], { output, expected: values.sha256, download: values.download })
  console.log('검사 성공', result.tag, result.files, 'files,', result.bytes, 'bytes', output || '')
}
