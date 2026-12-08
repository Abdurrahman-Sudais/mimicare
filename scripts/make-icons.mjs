// Generates every favicon from the mark's exact geometry.
// Run with: npm run icons
// Writes app/icon.svg, app/icon.png (512), app/apple-icon.png (180) and app/favicon.ico (16, 32, 48).
import sharp from 'sharp'
import { writeFile } from 'node:fs/promises'

const PLUM = '#2B1B2E'
const CLAY = '#D7745A'
const OAT = '#F8F2E9'

// The mark (viewBox 12 20 160 120), reversed for the plum tile.
const mark = `<path d="M104 128V100a28 28 0 0 1 56 0v28" fill="none" stroke="${CLAY}" stroke-width="24" stroke-linecap="round"/><path d="M24 128V72a40 40 0 0 1 80 0v56" fill="none" stroke="${OAT}" stroke-width="24" stroke-linecap="round"/>`

/** A 512 tile with the mark centred at `width` of the tile, nudged up 1.5% for optical balance. */
function tile({ radius, width }) {
  const s = (512 * width) / 160
  const w = 160 * s
  const h = 120 * s
  const x = (512 - w) / 2
  const y = (512 - h) / 2 - 512 * 0.015
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" rx="${radius}" fill="${PLUM}"/><g transform="translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${s.toFixed(4)}) translate(-12 -20)">${mark}</g></svg>`
}

const iconSvg = tile({ radius: 128, width: 0.64 })
// iOS rounds the corners itself, so the apple icon is a full square.
const appleSvg = tile({ radius: 0, width: 0.6 })

const png = (svg, size) => sharp(Buffer.from(svg), { density: 300 }).resize(size, size).png().toBuffer()

/** Minimal .ico writer: PNG-compressed entries (supported by every current browser). */
function ico(images) {
  const header = Buffer.alloc(6)
  header.writeUInt16LE(0, 0)
  header.writeUInt16LE(1, 2)
  header.writeUInt16LE(images.length, 4)
  const dir = Buffer.alloc(16 * images.length)
  let offset = 6 + dir.length
  images.forEach(({ size, data }, i) => {
    const o = i * 16
    dir.writeUInt8(size >= 256 ? 0 : size, o)
    dir.writeUInt8(size >= 256 ? 0 : size, o + 1)
    dir.writeUInt8(0, o + 2)
    dir.writeUInt8(0, o + 3)
    dir.writeUInt16LE(1, o + 4)
    dir.writeUInt16LE(32, o + 6)
    dir.writeUInt32LE(data.length, o + 8)
    dir.writeUInt32LE(offset, o + 12)
    offset += data.length
  })
  return Buffer.concat([header, dir, ...images.map((i) => i.data)])
}

await writeFile('app/icon.svg', iconSvg)
await writeFile('app/icon.png', await png(iconSvg, 512))
await writeFile('app/apple-icon.png', await png(appleSvg, 180))
const sizes = [16, 32, 48]
await writeFile('app/favicon.ico', ico(await Promise.all(sizes.map(async (size) => ({ size, data: await png(iconSvg, size) })))))
console.log('Icons written: app/icon.svg, app/icon.png, app/apple-icon.png, app/favicon.ico')
