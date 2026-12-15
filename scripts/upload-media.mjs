// Usage: node --env-file=.env.bucket scripts/upload-media.mjs
import { PutObjectCommand, S3Client, paginateListObjectsV2 } from '@aws-sdk/client-s3'
import { readdir, readFile } from 'node:fs/promises'
import path from 'node:path'

const mediaDir = path.resolve(import.meta.dirname, '../public/media')

const contentTypes = {
  '.avif': 'image/avif',
  '.gif': 'image/gif',
  '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg',
  '.mp4': 'video/mp4',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webm': 'video/webm',
  '.webp': 'image/webp',
}

const required = [
  'S3_BUCKET',
  'S3_ENDPOINT',
  'S3_REGION',
  'S3_ACCESS_KEY_ID',
  'S3_SECRET_ACCESS_KEY',
]
const missing = required.filter((name) => !process.env[name])
if (missing.length) {
  console.error(`Missing in .env.bucket: ${missing.join(', ')}`)
  process.exit(1)
}

const Bucket = process.env.S3_BUCKET
const client = new S3Client({
  endpoint: process.env.S3_ENDPOINT,
  region: process.env.S3_REGION,
  credentials: {
    accessKeyId: process.env.S3_ACCESS_KEY_ID,
    secretAccessKey: process.env.S3_SECRET_ACCESS_KEY,
  },
})

const uploaded = new Set()
for await (const page of paginateListObjectsV2({ client }, { Bucket })) {
  for (const { Key } of page.Contents ?? []) uploaded.add(Key)
}

const files = (await readdir(mediaDir)).filter((name) => !name.startsWith('.'))
const queue = files.filter((name) => !uploaded.has(name))
console.log(`${files.length} files, ${files.length - queue.length} already in the bucket`)

const total = queue.length
let done = 0

async function worker() {
  for (let name = queue.pop(); name; name = queue.pop()) {
    const ContentType = contentTypes[path.extname(name).toLowerCase()]
    if (!ContentType) throw new Error(`Unknown file type: ${name}`)
    const Body = await readFile(path.join(mediaDir, name))
    await client.send(new PutObjectCommand({ Bucket, Key: name, Body, ContentType }))
    done += 1
    if (done % 50 === 0 || done === total) console.log(`Uploaded ${done}/${total}`)
  }
}

await Promise.all(Array.from({ length: 10 }, worker))
console.log('Done')
