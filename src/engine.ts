import {
  CPU,
  avrInstruction,
  AVRIOPort,
  AVRTimer,
  portBConfig,
  portDConfig,
  timer0Config,
} from 'avr8js'

export const starts = [50, 80, 110]
export type Point = {
  ms: number
  gap: number
  sensed: number | null
  left: number
  right: number
}
export type Report = {
  start: number
  trace: Point[]
  brake: number
  pass: boolean
  reason: string
}

// Intel HEX for the Uno's 32 KiB flash. Accept data and end records only.
export function decode(hex: string) {
  const words = new Uint16Array(16384)
  const bytes = new Uint8Array(words.buffer)
  let end = false,
    length = 0
  for (const line of hex.trim().split(/\r?\n/)) {
    if (end || !/^:([0-9a-f]{2})+$/i.test(line))
      throw Error('Invalid HEX format')
    const row = line
      .slice(1)
      .match(/../g)!
      .map((b) => parseInt(b, 16))
    const [n, high, low, type] = row
    const at = high * 256 + low
    if (row.length !== n + 5 || row.reduce((a, b) => a + b, 0) % 256)
      throw Error('Bad HEX checksum or length')
    if (type === 1 && n === 0) end = true
    else if (type === 0 && at + n <= bytes.length) {
      bytes.set(row.slice(4, -1), at)
      length += n
    } else throw Error('Unsupported Uno firmware record')
  }
  if (!end || !length) throw Error('Incomplete HEX')
  return words
}

export function board(hex: string, readGap: () => number | null) {
  const cpu = new CPU(decode(hex))
  const b = new AVRIOPort(cpu, portBConfig)
  new AVRIOPort(cpu, portDConfig)
  new AVRTimer(cpu, timer0Config)
  let sensed: number | null = null,
    pulses = 0
  // D9 (PB1) falling edge starts the range measurement. D10 (PB2)
  // receives the echo at 16 cycles per microsecond after a 200 us lag.
  b.addListener((now, old) => {
    if (!(old & 2) || now & 2) return
    pulses++
    const cm = readGap()
    if (cm === null) {
      sensed = null
      return
    }
    const width = Math.max(1, Math.round(cm * 58))
    cpu.addClockEvent(() => b.setPin(2, true), 3200)
    cpu.addClockEvent(
      () => {
        b.setPin(2, false)
        sensed = width / 58
      },
      3200 + width * 16,
    )
  })
  function motor(pin: 5 | 6) {
    if (!(cpu.data[portDConfig.DDR] & (1 << pin))) return 0
    const mode = cpu.data[timer0Config.TCCRA]
    // Arduino analogWrite(0/255) disconnects PWM and drives the pin directly.
    if (mode & (pin === 5 ? 0x20 : 0x80))
      return cpu.data[pin === 5 ? timer0Config.OCRB : timer0Config.OCRA]
    return cpu.data[portDConfig.PORT] & (1 << pin) ? 255 : 0
  }
  return (ms: number) => {
    const until = ms * 16000
    while (cpu.cycles < until) {
      avrInstruction(cpu)
      cpu.tick()
    }
    return { sensed, left: motor(5), right: motor(6), pulses }
  }
}

export function verdict(gap: number) {
  return gap < 15 ? 'Too close' : gap > 25 ? 'Too far' : 'On target'
}

export function simulate(hex: string, start: number, noEcho = false): Report {
  let gap = start,
    brake = -1,
    stable = 0,
    moved = false,
    unequal = 0
  const advance = board(hex, () => (noEcho ? null : gap))
  const trace: Point[] = []
  function finish(reason: string): Report {
    return { start, trace, brake, reason, pass: reason === 'On target' }
  }
  for (let ms = 0; ms <= 10000; ms += 10) {
    const { left, right, sensed, pulses } = advance(ms)
    trace.push({ ms, gap, sensed, left, right })
    if (gap <= 0) return finish('Collision')
    if (ms >= 100 && !pulses) return finish('No trigger on D9')
    if (ms >= 100 && sensed === null) return finish('No echo on D10')
    // A sample may land between two successive analogWrite calls.
    unequal = left !== right ? unequal + 1 : 0
    if (unequal >= 2) return finish('Unequal wheel speeds')
    const speed = (30 * (left + right)) / 510
    if (moved && !left && !right && brake === -1) brake = trace.length - 1
    if (speed >= 1) moved = true
    if (moved && speed < 1) {
      if (++stable >= 51) return finish(verdict(gap))
    } else stable = 0
    gap = Math.max(0, gap - speed / 100)
  }
  return finish('Time limit')
}
