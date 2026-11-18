import { mkdir, writeFile } from 'node:fs/promises'
import { pixelCanvas } from './pixel-canvas.mjs'

const target = new URL('../../src/assets/retro/', import.meta.url)
await mkdir(target, { recursive: true })

const colors = ['#000000', '#151f2e', '#287876', '#52ccb1', '#f2d887', '#e4a765', '#f9e8b5', '#df7651', '#424c75']
const inks = { X: 1, t: 2, T: 3, g: 4, s: 5, S: 6, r: 7, p: 8 }

// Each pose is drawn at 16 by 20 source pixels on the same ground line.
const head = [
  '......XXXXX.....',
  '....XXTTTTtX....',
  '...XTgTTTTttX...',
  '...XTTTTttttX...',
  '...XXXXXXXXXXX..',
  '....XSSSSssX....',
  '....XSXSSXsX....',
  '....XSSsSSsX....',
  '.....XsSSsX.....',
  '....XXrrrrXX....',
]
const idle = [
  '...XgXtTTttX....',
  '...XgXtTgttXX...',
  '...XgXtTTttXsX..',
  '....XXXtttXXX...',
  '.....XppppX.....',
  '.....XpXXpX.....',
  '.....XpXXpX.....',
  '.....XXXXXXXX...',
]
const contactLeft = [
  '...XgXtTTttX....',
  '...XgXtTgttX....',
  '...XSXtTTttXX...',
  '....XXXtttXSX...',
  '.....XppppXX....',
  '.....XpXXppX....',
  '....XpX..XppX...',
  '...XXXX...XXXX..',
]
const contactRight = [
  '....XXtTTttXX...',
  '...XgXtTgttXsX..',
  '...XgXtTTttXX...',
  '....XXXtttXX....',
  '.....XppppX.....',
  '....XppXpX......',
  '...XppX.XpX.....',
  '...XXX..XXXX....',
]

const icon = pixelCanvas(16, 20, colors)
icon.stamp(0, 1, [...head, ...idle], inks)
await writeFile(new URL('guide.png', target), icon.png({ transparent: true }))

const strip = pixelCanvas(48, 20, colors)
for (const [index, body] of [idle, contactLeft, contactRight].entries()) {
  strip.stamp(index * 16, index === 0 ? 1 : 0, head, inks)
  strip.stamp(index * 16, 11, body, inks)
}
await writeFile(new URL('guide-walk.png', target), strip.png({ transparent: true }))
