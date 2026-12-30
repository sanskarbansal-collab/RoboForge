import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { board, decode, simulate, starts, verdict } from '../src/engine.ts'
const firmware = (cm: number) =>
  readFileSync('public/firmware/' + cm + '.hex', 'utf8')

test('D03 | 1740 µs, 580 µs, no echo and fresh reset', () => {
  for (const cm of [4, 20])
    for (let repeat = 0; repeat < 2; repeat++) {
      let gap: number | null = 30
      const advance = board(firmware(cm), () => gap)
      assert.deepEqual(advance(30), {
        left: 160,
        right: 160,
        sensed: 30,
        pulses: 1,
      })
      gap = 10
      const command = cm === 4 ? 160 : 0
      assert.deepEqual(advance(100), {
        left: command,
        right: command,
        sensed: 10,
        pulses: 2,
      })
      gap = null
      assert.deepEqual(advance(200), {
        left: 0,
        right: 0,
        sensed: null,
        pulses: 3,
      })
    }
})
test('every preset is distinct, complete and loadable', () => {
  const presets = new Set<string>()
  for (let cm = 2; cm <= 35; cm++) {
    const hex = firmware(cm)
    decode(hex)
    presets.add(hex)
  }
  assert.equal(presets.size, 34)
  assert.throws(() => decode(':00000000FF'))
  assert.throws(() => decode('bad'))
})
test('target boundaries are inclusive', () => {
  assert.deepEqual([14.9, 15, 25, 25.1].map(verdict), [
    'Too close',
    'On target',
    'On target',
    'Too far',
  ])
})
test('a missing echo cannot pass', () => {
  const result = simulate(firmware(20), 20, true)
  assert.equal(result.reason, 'No echo on D10')
  assert.equal(result.pass, false)
})
test('closed loop on all three lanes, first brake and settling time', () => {
  for (const start of starts)
    for (const cm of [4, 20]) {
      const result = simulate(firmware(cm), start)
      const { trace, brake } = result
      assert.equal(result.pass, cm === 20)
      assert.ok(trace[brake - 1].left > 0)
      assert.equal(trace[brake].left, 0)
      assert.ok(trace.at(-1)!.ms - trace[brake].ms >= 500)
      assert.ok(trace.at(-1)!.gap < cm + 0.1)
      console.log({
        cm,
        start,
        brakeMs: trace[brake].ms,
        finalGap: trace.at(-1)!.gap.toFixed(2),
      })
    }
})
