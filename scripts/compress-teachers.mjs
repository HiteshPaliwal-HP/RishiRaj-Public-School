/**
 * Compress & convert teacher photos to WebP
 * Input:  Images/Teachers/*.jpeg
 * Output: public/Images/Teachers/*.webp  (400×400, quality 82)
 *
 * Run: node scripts/compress-teachers.mjs
 */

import sharp from 'sharp'
import { readdir, mkdir } from 'fs/promises'
import { join, basename, extname } from 'path'
import { fileURLToPath } from 'url'

const __dir = fileURLToPath(new URL('.', import.meta.url))
const root = join(__dir, '..')
const SRC  = join(root, 'Images', 'Teachers')
const DEST = join(root, 'public', 'Images', 'Teachers')

await mkdir(DEST, { recursive: true })

const files = (await readdir(SRC)).filter(f =>
  /\.(jpe?g|png|webp|gif)$/i.test(f)
)

console.log(`Found ${files.length} teacher photos — converting to WebP…\n`)

let totalBefore = 0
let totalAfter  = 0

for (const file of files) {
  const src  = join(SRC, file)
  const name = basename(file, extname(file))
  const dest = join(DEST, `${name}.webp`)

  const { size: before } = await (await import('fs')).promises.stat(src)

  await sharp(src)
    .rotate()
    .resize(400, 400, {
      fit: 'cover',
      position: 'top',   // keep face in frame
    })
    .webp({ quality: 82 })
    .toFile(dest)

  const { size: after } = await (await import('fs')).promises.stat(dest)
  totalBefore += before
  totalAfter  += after

  const pct = Math.round((1 - after / before) * 100)
  console.log(
    `  ✓ ${file.padEnd(28)}  ${kb(before).padStart(7)} → ${kb(after).padStart(7)}  (${pct}% smaller)`
  )
}

console.log(`\nTotal: ${kb(totalBefore)} → ${kb(totalAfter)}  (${Math.round((1 - totalAfter / totalBefore) * 100)}% smaller overall)`)
console.log(`\nOutput → public/Images/Teachers/`)

function kb(bytes) {
  return bytes < 1024
    ? `${bytes} B`
    : `${(bytes / 1024).toFixed(1)} KB`
}
