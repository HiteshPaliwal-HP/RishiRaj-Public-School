/**
 * Compress & convert gallery photos to WebP
 *
 * Input:  Images/{Events,Classrooms,Sports,Annual Day}/*.{jpg,jpeg,JPG,JPEG,png,PNG}
 * Output: Same folder, same filename but .webp extension
 *         (originals are NOT deleted — Vite glob pattern will be updated to prefer .webp)
 *
 * Settings:
 *   - Max 1400px wide (keeps lightbox quality, still much smaller than 12 MP originals)
 *   - WebP quality 85
 *
 * Run: node scripts/compress-gallery.mjs
 */

import sharp from 'sharp'
import { readdir, stat, mkdir } from 'fs/promises'
import { join, basename, extname, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dir = fileURLToPath(new URL('.', import.meta.url))
const root  = join(__dir, '..')

const CATEGORIES = ['Events', 'Classrooms', 'Sports', 'Annual Day']
const IMG_EXTS   = new Set(['.jpg', '.jpeg', '.png', '.gif'])

let totalBefore = 0
let totalAfter  = 0
let count = 0

for (const cat of CATEGORIES) {
  const dir   = join(root, 'Images', cat)
  const files = (await readdir(dir)).filter(f => IMG_EXTS.has(extname(f).toLowerCase()))

  console.log(`\n📁 ${cat} (${files.length} photos)`)

  for (const file of files) {
    const src  = join(dir, file)
    const name = basename(file, extname(file))
    const dest = join(dir, `${name}.webp`)

    // Skip if webp already exists and is newer
    try {
      const [srcStat, destStat] = await Promise.all([stat(src), stat(dest)])
      if (destStat.mtimeMs >= srcStat.mtimeMs) {
        console.log(`  ⏭  ${file} (already converted)`)
        continue
      }
    } catch { /* dest doesn't exist yet — proceed */ }

    const { size: before } = await stat(src)

    await sharp(src)
      .rotate()
      .resize({ width: 1400, withoutEnlargement: true })
      .webp({ quality: 85 })
      .toFile(dest)

    const { size: after } = await stat(dest)
    totalBefore += before
    totalAfter  += after
    count++

    const pct = Math.round((1 - after / before) * 100)
    console.log(
      `  ✓ ${file.padEnd(40)} ${mb(before).padStart(7)} → ${mb(after).padStart(7)}  (${pct}% smaller)`
    )
  }
}

console.log(`\n${'─'.repeat(70)}`)
console.log(`Converted ${count} photos`)
console.log(`Total: ${mb(totalBefore)} → ${mb(totalAfter)}  (${Math.round((1 - totalAfter / totalBefore) * 100)}% smaller overall)`)
console.log(`\nNext: update gallery.ts glob patterns to match only .webp files.`)

function mb(bytes) {
  return bytes >= 1_048_576
    ? `${(bytes / 1_048_576).toFixed(1)} MB`
    : `${(bytes / 1024).toFixed(0)} KB`
}
