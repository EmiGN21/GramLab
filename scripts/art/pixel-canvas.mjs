import { deflateSync } from 'node:zlib'

const crcTable = Uint32Array.from({ length: 256 }, (_, value) => {
  for (let bit = 0; bit < 8; bit += 1) value = (value >>> 1) ^ ((value & 1) ? 0xedb88320 : 0)
  return value >>> 0
})

function chunk(name, data) {
  const label = Buffer.from(name, 'ascii')
  let crc = 0xffffffff
  for (const bytes of [label, data]) {
    for (const byte of bytes) crc = (crc >>> 8) ^ crcTable[(crc ^ byte) & 255]
  }
  const result = Buffer.alloc(12 + data.length)
  result.writeUInt32BE(data.length, 0)
  label.copy(result, 4)
  data.copy(result, 8)
  result.writeUInt32BE((crc ^ 0xffffffff) >>> 0, 8 + data.length)
  return result
}

export function pixelCanvas(width, height, palette) {
  const pixels = new Uint8Array(width * height)
  function dot(x, y, ink) {
    if (x >= 0 && x < width && y >= 0 && y < height) pixels[y * width + x] = ink
  }
  function rect(x, y, w, h, ink) {
    for (let row = y; row < y + h; row += 1) {
      for (let column = x; column < x + w; column += 1) dot(column, row, ink)
    }
  }
  function stamp(x, y, rows, colors, scale = 1) {
    rows.forEach((row, dy) => [...row].forEach((symbol, dx) => {
      if (symbol !== '.') rect(x + dx * scale, y + dy * scale, scale, scale, colors[symbol])
    }))
  }
  function polygon(points, ink) {
    const rows = points.map(([, y]) => y)
    for (let y = Math.min(...rows); y < Math.max(...rows); y += 1) {
      const scan = y + 0.5
      const edges = points.flatMap(([x1, y1], i) => {
        const [x2, y2] = points[(i + 1) % points.length]
        if ((y1 > scan) === (y2 > scan)) return []
        return [Math.round(x1 + ((scan - y1) * (x2 - x1)) / (y2 - y1))]
      }).sort((a, b) => a - b)
      for (let i = 0; i < edges.length; i += 2) rect(edges[i], y, edges[i + 1] - edges[i], 1, ink)
    }
  }
  function png({ transparent = false } = {}) {
    const header = Buffer.alloc(13)
    header.writeUInt32BE(width, 0)
    header.writeUInt32BE(height, 4)
    header[8] = 8
    header[9] = 3 // indexed color
    const scanlines = Buffer.alloc((width + 1) * height)
    for (let y = 0; y < height; y += 1) {
      scanlines.set(pixels.subarray(y * width, (y + 1) * width), y * (width + 1) + 1)
    }
    const colors = Buffer.from(palette.flatMap((hex) => [
      Number.parseInt(hex.slice(1, 3), 16),
      Number.parseInt(hex.slice(3, 5), 16),
      Number.parseInt(hex.slice(5, 7), 16),
    ]))
    return Buffer.concat([
      Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
      chunk('IHDR', header),
      chunk('PLTE', colors),
      ...(transparent ? [chunk('tRNS', Buffer.from([0]))] : []),
      chunk('IDAT', deflateSync(scanlines, { level: 9 })),
      chunk('IEND', Buffer.alloc(0)),
    ])
  }
  return { dot, rect, stamp, polygon, png }
}
