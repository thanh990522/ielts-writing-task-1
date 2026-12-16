import { build } from 'vite'
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { dirname } from 'node:path'
const file = process.argv[2] || 'dist/IELTS-with-HCT.html'
const bundle = await build({
  mode: 'offline',
  base: '/',
  logLevel: 'error',
  build: {
    write: false,
    assetsInlineLimit: 30 * 1024 * 1024,
    cssCodeSplit: false,
    modulePreload: false,
    rollupOptions: { output: { inlineDynamicImports: true } },
  },
})
const js = bundle.output
  .find((entry) => entry.type === 'chunk')
  .code.replace(/<\/script/gi, '<\\/script')
const css = bundle.output.find((entry) => entry.fileName.endsWith('.css')).source
let html = (await readFile('index.html', 'utf8'))
  .replace(
    '</head>',
    () => '<meta name="hct-offline" content="1"><style>' + css + '</style></head>',
  )
  .replace(
    '<script type="module" src="/src/main.tsx"></script>',
    () => '<script type="module">' + js + '</script>',
  )
for (const name of ['course.webp', 'chapters.webp', 'logo.svg']) {
  const url =
    'data:image/' +
    (name.endsWith('svg') ? 'svg+xml' : 'webp') +
    ';base64,' +
    (await readFile('public/' + name)).toString('base64')
  html = html.replaceAll('./' + name, () => url).replaceAll('/' + name, () => url)
}
await mkdir(dirname(file), { recursive: true })
await writeFile(file, html)
console.log('Wrote ' + file + ' (' + (Buffer.byteLength(html) / 1024 / 1024).toFixed(1) + ' MiB)')
