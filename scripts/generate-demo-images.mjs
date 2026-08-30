// Generates the oversized, unoptimized-on-purpose PNG assets used by the
// perf demo (public/images/*). No image libraries required — this writes
// raw PNG bytes by hand (IHDR/IDAT/IEND chunks) using only Node's built-in
// zlib module for the deflate compression PNG requires.
//
// Re-run with: node scripts/generate-demo-images.mjs
// (Only needed if you want to regenerate/resize the demo images — the
// output is already committed to public/images.)

import { deflateSync } from 'node:zlib'
import { mkdirSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const outDir = join(__dirname, '..', 'public', 'images')
mkdirSync(outDir, { recursive: true })

const CRC_TABLE = (() => {
  const table = new Uint32Array(256)
  for (let n = 0; n < 256; n++) {
    let c = n
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
    }
    table[n] = c >>> 0
  }
  return table
})()

function crc32(buf) {
  let crc = 0xffffffff
  for (let i = 0; i < buf.length; i++) {
    crc = CRC_TABLE[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8)
  }
  return (crc ^ 0xffffffff) >>> 0
}

function chunk(type, data) {
  const typeBuf = Buffer.from(type, 'ascii')
  const lenBuf = Buffer.alloc(4)
  lenBuf.writeUInt32BE(data.length, 0)
  const crcBuf = Buffer.alloc(4)
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0)
  return Buffer.concat([lenBuf, typeBuf, data, crcBuf])
}

// Colorful gradient + high-frequency noise so it deflates like a real,
// unoptimized photo instead of a tiny flat-color PNG.
function pixel(x, y, w, h, seed) {
  const t = x / w
  const u = y / h
  const wobble = Math.sin((x + seed * 37) * 0.05) * Math.cos((y + seed * 53) * 0.05)

  // Purple -> yellow gradient, matching the deck's palette.
  const r = 109 + t * (250 - 109) + wobble * 12
  const g = 40 + u * (204 - 40) + wobble * 10
  const b = 217 - t * (217 - 21) + wobble * 12

  // Per-pixel jitter defeats deflate's run-length matching, keeping the
  // file size realistically "heavy" like an unoptimized camera photo.
  const noise = (Math.sin(x * 12.9898 + y * 78.233 + seed) * 43758.5453) % 1
  const jitter = noise * 24

  const clamp = (v) => Math.max(0, Math.min(255, Math.round(v)))
  return [clamp(r + jitter), clamp(g + jitter), clamp(b - jitter)]
}

function generatePng(width, height, seed) {
  const rowBytes = width * 3 + 1 // +1 for the filter-type byte per scanline
  const raw = Buffer.alloc(rowBytes * height)

  for (let y = 0; y < height; y++) {
    const rowStart = y * rowBytes
    raw[rowStart] = 0 // filter type 0 (none)
    for (let x = 0; x < width; x++) {
      const [r, g, b] = pixel(x, y, width, height, seed)
      const px = rowStart + 1 + x * 3
      raw[px] = r
      raw[px + 1] = g
      raw[px + 2] = b
    }
  }

  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(width, 0)
  ihdr.writeUInt32BE(height, 4)
  ihdr[8] = 8 // bit depth
  ihdr[9] = 2 // color type: truecolor (RGB)
  ihdr[10] = 0 // compression method
  ihdr[11] = 0 // filter method
  ihdr[12] = 0 // interlace method

  // level 1 (fast/low compression) — deliberately closer to what an
  // un-optimized export looks like than a hand-tuned max-compression PNG.
  const idat = deflateSync(raw, { level: 1 })

  const signature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])
  return Buffer.concat([
    signature,
    chunk('IHDR', ihdr),
    chunk('IDAT', idat),
    chunk('IEND', Buffer.alloc(0)),
  ])
}

const images = [
  // The Home page hero — intentionally huge and undersized-nowhere, so it
  // is both the LCP element and the CLS offender.
  { name: 'hero-1600.png', width: 1600, height: 900, seed: 1 },
  // Smaller pre-generated sizes for the optional srcset / responsive-images
  // stretch goal.
  { name: 'hero-800.png', width: 800, height: 450, seed: 1 },
  { name: 'hero-400.png', width: 400, height: 225, seed: 1 },
  // Below-the-fold gallery images (lazy-loading demo).
  { name: 'gallery-1.png', width: 600, height: 400, seed: 11 },
  { name: 'gallery-2.png', width: 600, height: 400, seed: 22 },
  { name: 'gallery-3.png', width: 600, height: 400, seed: 33 },
  { name: 'gallery-4.png', width: 600, height: 400, seed: 44 },
  { name: 'gallery-5.png', width: 600, height: 400, seed: 55 },
  { name: 'gallery-6.png', width: 600, height: 400, seed: 66 },
]

for (const img of images) {
  const buf = generatePng(img.width, img.height, img.seed)
  writeFileSync(join(outDir, img.name), buf)
  console.log(`${img.name}: ${(buf.length / 1024).toFixed(0)} KB`)
}
