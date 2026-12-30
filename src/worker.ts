import { simulate, starts } from './engine.ts'

self.onmessage = ({ data }: { data: { hex: string; slot: number } }) => {
  try {
    // Run the chosen lane first so motion begins while other cases are being checked.
    for (const i of [
      data.slot,
      ...starts.map((_, i) => i).filter((i) => i !== data.slot),
    ]) {
      self.postMessage({ index: i, report: simulate(data.hex, starts[i]) })
    }
  } catch (error) {
    self.postMessage({ error: String(error) })
  }
}
