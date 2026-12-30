import { build } from 'vite'
import { resolve } from 'node:path'
import { readFileSync, writeFileSync } from 'node:fs'

const read = (p) => readFileSync(p, 'utf8')
const firmware = {}
for (let n = 2; n <= 35; n++)
  firmware[n] = read('public/firmware/' + n + '.hex')
const result = await build({
  define: { __OFFLINE__: JSON.stringify(firmware) },
  build: {
    write: false,
    modulePreload: false,
    cssCodeSplit: false,
    rollupOptions: { input: resolve('src/main.tsx') },
  },
})
const js = result.output.find((i) => i.type === 'chunk' && i.isEntry).code
const css = result.output.find((i) => i.fileName.endsWith('.css')).source
const licenses = ['react', 'react-dom', 'scheduler', 'avr8js']
  .map((name) => name + '\n' + read('node_modules/' + name + '/LICENSE'))
  .join('\n')
const template = read('index.html')
const html = template
  .replace('</head>', () => '<style>' + css + '</style></head>')
  .replace(
    /<script[^>]+src="\/src\/main.tsx"><\/script>/,
    () =>
      '<script type="module">' +
      js.replaceAll('</script', '<\\/script') +
      '</script>',
  )
  .replace(
    '</body>',
    () => '<!--\n' + licenses.replaceAll('--', '- -') + '\n--></body>',
  )
if (
  !html.includes(':00000001FF') ||
  html.includes('src="/src/') ||
  html.includes('src="/assets/')
)
  throw Error('Incomplete offline assets')
writeFileSync('dist/Sketchlane.html', html)
