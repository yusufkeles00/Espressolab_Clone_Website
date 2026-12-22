// jobs.json içindeki ürün görsellerini üretir. Kullanım için bu klasördeki README.md dosyasına bak.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'
import { chromium } from 'playwright-core'

const here = dirname(fileURLToPath(import.meta.url))
const root = resolve(here, '../..')
const font = (name) => readFileSync(resolve(root, `node_modules/@fontsource/bebas-neue/files/bebas-neue-${name}-400-normal.woff2`)).toString('base64')
const face = (name, range) => `@font-face{font-family:"Bebas Neue";src:url(data:font/woff2;base64,${font(name)});unicode-range:${range}}`

const bundle = await build({ entryPoints: [resolve(here, 'scene.js')], bundle: true, write: false })
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH,
  channel: process.env.CHROME_PATH ? undefined : 'chrome',
  args: ['--no-sandbox', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
})
const page = await browser.newPage()
await page.setContent(`<style>${face('latin-ext', 'U+0100-02BA,U+1E00-1E9F')}${face('latin', 'U+0000-00FF,U+0131')}</style>`)
await page.addScriptTag({ content: bundle.outputFiles[0].text })
await page.waitForFunction('window.ready === true')

const jobs = JSON.parse(readFileSync(resolve(here, 'jobs.json'), 'utf8'))
for (const { path, shape, color, label, closeUp } of jobs) {
  const data = await page.evaluate((args) => window.renderProduct(...args), [shape, color, label, closeUp])
  const file = resolve(root, `public${path}`)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, Buffer.from(data.split(',')[1], 'base64'))
}
await browser.close()
console.log(`${jobs.length} görsel üretildi.`)
