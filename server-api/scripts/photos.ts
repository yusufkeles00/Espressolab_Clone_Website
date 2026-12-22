/**
 * data/photos.json listesindeki telifsiz fotoğrafları Wikimedia Commons'tan indirir: npm run photos
 * İnmiş dosyalar atlanır; yarıda kesilirse yeniden çalıştırmak yeterlidir.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { setTimeout as wait } from 'node:timers/promises'
import { fileURLToPath } from 'node:url'

interface PhotoSource {
  name: string
  file: string
  author: string
  license: string
  width: number
}

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..')
const folder = resolve(root, 'public/images/photos')
const sources = JSON.parse(readFileSync(resolve(root, 'server-api/data/photos.json'), 'utf8')) as PhotoSource[]
const headers = { 'User-Agent': 'demhane-student-project/1.0 (university coursework)' }

mkdirSync(folder, { recursive: true })
const failed: string[] = []

for (const [index, { name, file, width }] of sources.entries()) {
  const target = resolve(folder, `${name}.jpg`)
  const progress = `${index + 1}/${sources.length} ${name}`
  if (existsSync(target)) {
    console.log(`${progress}: zaten var`)
    continue
  }
  const url = `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=${width}`
  try {
    const response = await fetch(url, { headers })
    const type = response.headers.get('content-type') ?? ''
    if (!response.ok || !type.startsWith('image/')) throw new Error(`HTTP ${response.status}`)
    writeFileSync(target, Buffer.from(await response.arrayBuffer()))
    console.log(`${progress}: indirildi`)
  } catch (error) {
    failed.push(name)
    console.error(`${progress}: indirilemedi (${error instanceof Error ? error.message : 'bilinmeyen hata'})`)
  }
  // Kaynağa art arda yüklenmemek için kısa bekleme
  await wait(500)
}

const credits = sources.map((s) => `| ${s.name}.jpg | [${s.file}](https://commons.wikimedia.org/wiki/File:${encodeURIComponent(s.file)}) | ${s.author} | ${s.license} |`)
writeFileSync(resolve(folder, 'KAYNAKLAR.md'), `# Fotoğraf kaynakları\n\nTümü Wikimedia Commons'tan, telifsiz (CC0 veya kamu malı).\n\n| Dosya | Kaynak | Fotoğrafçı | Lisans |\n|---|---|---|---|\n${credits.join('\n')}\n`)

if (failed.length) {
  console.error(`\n${failed.length} fotoğraf inmedi: ${failed.join(', ')}. "npm run photos" komutunu yeniden çalıştır.`)
  process.exitCode = 1
} else {
  console.log('\nBütün fotoğraflar hazır.')
}
