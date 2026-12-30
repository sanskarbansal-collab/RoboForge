// Rebuild the offline lesson. Only the repository's own sketch is compiled.
import { execFileSync } from 'node:child_process'
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const bundled =
  '/Applications/Arduino IDE.app/Contents/Resources/app/lib/backend/resources/arduino-cli'
const cli =
  process.env.ARDUINO_CLI || (existsSync(bundled) ? bundled : 'arduino-cli')
const root = mkdtempSync(join(tmpdir(), 'sketchlane-'))
const sketch = join(root, 'StopLab')
const build = join(root, 'build')
const source = readFileSync('firmware/StopLab/StopLab.ino', 'utf8')
if (!source.includes('thresholdCm = 4;'))
  throw Error('Check the starter constant before rebuilding.')
mkdirSync(sketch)
mkdirSync('public/firmware', { recursive: true })
try {
  for (const cm of [
    4,
    20,
    ...Array.from({ length: 34 }, (_, i) => i + 2).filter(
      (i) => i !== 4 && i !== 20,
    ),
  ]) {
    writeFileSync(
      join(sketch, 'StopLab.ino'),
      source.replace('thresholdCm = 4;', 'thresholdCm = ' + cm + ';'),
    )
    execFileSync(
      cli,
      ['compile', '-b', 'arduino:avr:uno', '--build-path', build, sketch],
      {
        env: { ...process.env, ARDUINO_BUILD_CACHE_PATH: join(root, 'cache') },
        timeout: 60000,
      },
    )
    const hex = readFileSync(join(build, 'StopLab.ino.hex'), 'utf8').replaceAll(
      '\r',
      '',
    )
    writeFileSync('public/firmware/' + cm + '.hex', hex)
    console.log('Compiled', cm, 'cm')
  }
} finally {
  rmSync(root, { recursive: true, force: true })
}
