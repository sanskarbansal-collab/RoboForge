import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Track } from './Track'
import { Circuit, Icon, Mark } from './Tools'
import { starts, decode, type Report } from './engine'
import sketch from '../firmware/StopLab/StopLab.ino?raw'
import './style.css'
import SimulationWorker from './worker.ts?worker&inline'
declare const __OFFLINE__: Record<number, string> | undefined
type Batch = { name: string; reports: Report[] }
type Tab = 'Playground' | 'Wiring' | 'Code'
const tabs = { Playground: 'track', Wiring: 'wire', Code: 'code' } as const
function App() {
  const [threshold, setThreshold] = useState(4)
  const [custom, setCustom] = useState<{ name: string; hex: string } | null>(
    null,
  )
  const [wire, setWire] = useState('D10')
  const [tab, setTab] = useState<Tab>('Playground')
  const [batch, setBatch] = useState<Batch | null>(null)
  const [draft, setDraft] = useState<Report[]>([])
  const [previous, setPrevious] = useState<Batch | null>(null)
  const [slot, setSlot] = useState(1)
  const [tick, setTick] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [replay, setReplay] = useState(0)
  const [rate, setRate] = useState(1)
  const [busy, setBusy] = useState(0)
  const [error, setError] = useState('')
  const [wide, setWide] = useState(false)
  const modal = useRef<HTMLDialogElement>(null)
  const file = useRef<HTMLInputElement>(null)
  const worker = useRef<Worker | null>(null)
  const runId = useRef(0)
  const timer = useRef<number>(0)
  const report = busy ? draft[slot] : batch?.reports[slot]
  const last = report ? report.trace.length - 1 : 0
  const point = report?.trace[tick] ?? {
    ms: 0,
    gap: starts[slot],
    sensed: null,
    left: 0,
    right: 0,
  }
  const name = custom?.name ?? threshold + ' cm'
  const pinError = wire !== 'D10'
  const source = sketch.replace(
    'thresholdCm = 4;',
    'thresholdCm = ' + threshold + ';',
  )
  const brakePoint = report?.trace[report.brake]
  const nPass = batch?.reports.filter((r) => r.pass).length
  const done = !!report && tick === last
  useEffect(() => {
    if (!playing || !last) return
    const start = performance.now(),
      initial = tick
    let frame = 0
    function advance(now: number) {
      const next = Math.min(
        last,
        initial + Math.floor(((now - start) * rate) / 10),
      )
      setTick(next)
      if (next === last) setPlaying(false)
      else frame = requestAnimationFrame(advance)
    }
    frame = requestAnimationFrame(advance)
    return () => cancelAnimationFrame(frame)
  }, [playing, rate, report, slot, replay, last])
  useEffect(() => {
    const esc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setWide(false)
    }
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [])
  function seek(i: number) {
    setPlaying(false)
    setTick(i)
  }
  function cancel() {
    window.clearTimeout(timer.current)
    worker.current?.terminate()
    worker.current = null
    runId.current++
    setBusy(0)
    setDraft([])
    seek(0)
  }
  function changed() {
    cancel()
    setError('')
    if (batch) setPrevious(batch)
    setBatch(null)
  }
  function adjust(n: number) {
    if (n !== threshold) {
      changed()
      setThreshold(Math.min(35, Math.max(2, n)))
    }
  }
  function reset() {
    changed()
    setThreshold(4)
    setWire('D10')
    setSlot(1)
    setTab('Playground')
    setRate(1)
    setPrevious(null)
    setCustom(null)
    setWide(false)
  }
  function select(i: number) {
    setSlot(i)
    setTick(0)
    setReplay((v) => v + 1)
    setPlaying(!!batch && !busy)
    setTab('Playground')
  }
  function switchTab(t: Tab) {
    setTab(t)
    if (t !== 'Playground') {
      setPlaying(false)
      setWide(false)
    }
  }
  async function run() {
    if (busy) {
      cancel()
      return
    }
    if (pinError) {
      switchTab('Wiring')
      return
    }
    cancel()
    setTab('Playground')
    const id = runId.current
    const reports: Report[] = []
    setBusy(1)
    setError('')
    const fail = (message: string) => {
      if (runId.current === id) {
        cancel()
        setError(message)
      }
    }
    timer.current = window.setTimeout(
      () => fail('This run took too long. Reset and try again.'),
      45000,
    )
    try {
      let hex =
        custom?.hex ??
        (typeof __OFFLINE__ !== 'undefined'
          ? __OFFLINE__[threshold]
          : undefined)
      if (!hex) {
        const response = await fetch(
          import.meta.env.BASE_URL + 'firmware/' + threshold + '.hex',
        )
        if (!response.ok) throw Error('Could not load the sketch. Try again.')
        hex = await response.text()
      }
      if (runId.current !== id) return
      const w = new SimulationWorker()
      worker.current = w
      w.onerror = () => fail('The simulator stopped. Try resetting the rover.')
      w.onmessage = ({ data }) => {
        if (runId.current !== id) return
        if (data.error) return fail(data.error)
        reports[data.index] = data.report
        const count = reports.filter(Boolean).length
        setDraft(reports.slice())
        if (count === 1) {
          setTick(0)
          setPlaying(true)
        }
        if (count < starts.length) {
          setBusy(count + 1)
          return
        }
        window.clearTimeout(timer.current)
        w.terminate()
        worker.current = null
        if (batch) setPrevious(batch)
        setBatch({ name, reports })
        setBusy(0)
        setDraft([])
      }
      w.postMessage({ hex, slot })
    } catch (e) {
      fail(String(e))
    }
  }
  async function loadHex(f: File) {
    const id = runId.current
    try {
      if (f.size > 110000) throw Error('Too large')
      const hex = await f.text()
      if (id !== runId.current) return
      decode(hex)
      changed()
      setCustom({ name: f.name, hex })
    } catch {
      setError('Choose a valid Arduino Uno HEX file without a bootloader.')
    }
  }
  const hint =
    report?.reason === 'Too close' || report?.reason === 'Collision'
      ? 'Try a larger brake distance so the rover stops sooner.'
      : report?.reason === 'Too far'
        ? 'Try a smaller brake distance so the rover gets closer.'
        : report?.pass
          ? 'The front of the rover stayed in the striped zone for half a second.'
          : report?.reason
  const speed = ((point.left + point.right) * 30) / 510
  return (
    <div className={'app ' + (wide ? 'wide' : '')}>
      <header>
        <div className="logo">
          <Mark />
          Sketchlane
        </div>
        <nav aria-label="Lab views">
          {(Object.keys(tabs) as Tab[]).map((t) => (
            <button
              key={t}
              onClick={() => switchTab(t)}
              aria-pressed={tab === t}
            >
              <Icon name={tabs[t]} />
              {t}
              {t === 'Wiring' && pinError ? ' !' : ''}
            </button>
          ))}
        </nav>
        <button
          className="help"
          onClick={() => {
            setPlaying(false)
            modal.current?.showModal()
          }}
        >
          <Icon name="book" />
          Lab guide
        </button>
      </header>
      <main>
        <aside>
          <div className="mission">
            <div className="label">
              <Icon name="track" size={17} />
              Challenge 1
            </div>
            <h1>Stop before the wall</h1>
            <p>
              Get the front of your rover into the <strong>striped zone</strong>
              , 15–25 cm from the wall.
            </p>
          </div>
          <div className="controls">
            <div className="step">
              <b>1</b>
              <span>Choose a starting distance</span>
            </div>
            <div className="picks" role="group" aria-label="Start distance">
              {starts.map((v, i) => (
                <button
                  disabled={!!busy}
                  key={v}
                  onClick={() => select(i)}
                  aria-pressed={i === slot}
                >
                  {v} cm
                </button>
              ))}
            </div>
            <div className="step">
              <b>2</b>
              {custom ? 'Your program' : 'Set the brake distance'}
            </div>
            {custom ? (
              <div className="custom">
                <span>{custom.name}</span>
                <button
                  onClick={() => {
                    changed()
                    setCustom(null)
                  }}
                >
                  Use starter
                </button>
              </div>
            ) : (
              <>
                <div className="number">
                  <button
                    aria-label="Decrease brake distance"
                    onClick={() => adjust(threshold - 1)}
                    disabled={threshold === 2}
                  >
                    <Icon name="minus" />
                  </button>
                  <output htmlFor="brake">
                    {threshold} <span>cm</span>
                  </output>
                  <button
                    aria-label="Increase brake distance"
                    onClick={() => adjust(threshold + 1)}
                    disabled={threshold === 35}
                  >
                    <Icon name="plus" />
                  </button>
                </div>
                <input
                  type="range"
                  id="brake"
                  aria-label="Brake distance"
                  min="2"
                  max="35"
                  value={threshold}
                  onChange={(e) => adjust(+e.target.value)}
                />
                <div className="ends">
                  <span>2 cm</span>
                  <span>35 cm</span>
                </div>
              </>
            )}
            <button className="go" onClick={run}>
              <Icon name={busy ? 'stop' : pinError ? 'wire' : 'play'} />
              {busy ? 'Cancel run' : pinError ? 'Fix wiring' : 'Run rover'}
            </button>
            {error ? (
              <p className="problem" role="alert">
                {error}
              </p>
            ) : (
              <div className="small" role="status">
                {busy
                  ? 'Checking start ' + busy + ' of 3…'
                  : pinError
                    ? 'Connect Echo to D10 first.'
                    : 'Checks all three starting distances.'}
              </div>
            )}
          </div>
          <div className="scores">
            <div className="scoreTitle">
              <b>Test runs</b>
              <span>
                {!busy && batch ? nPass + ' / 3 passed' : 'Final gap'}
              </span>
            </div>
            {starts.map((v, i) => {
              const result = busy ? draft[i] : batch?.reports[i]
              const prev = previous?.reports[i]
              return (
                <button
                  key={v}
                  className="result"
                  aria-pressed={i === slot}
                  onClick={() => select(i)}
                  disabled={!!busy}
                >
                  <span>{v} cm start</span>
                  {prev && (
                    <span
                      className="past"
                      title={'Previous run · ' + previous?.name}
                    >
                      {prev.trace.at(-1)!.gap.toFixed(1)} →
                    </span>
                  )}
                  {result ? (
                    <strong className={result.pass ? 'correct' : 'incorrect'}>
                      <Icon size={16} name={result.pass ? 'check' : 'close'} />
                      {result.trace.at(-1)!.gap.toFixed(1)} cm
                    </strong>
                  ) : (
                    <span>{busy ? 'Testing…' : '—'}</span>
                  )}
                </button>
              )
            })}
            {previous && <div className="small">Previous gap → New gap</div>}
          </div>
        </aside>
        <section className="work">
          {tab === 'Playground' ? (
            <>
              <div className="scene">
                <Track point={point} start={starts[slot]} invalid={pinError} />
                <div className="hud">
                  <div className="gauge">
                    <Icon name="speed" />
                    <div>
                      Speed <strong>{Number(speed.toFixed(1))} cm/s</strong>
                    </div>
                  </div>
                  <div className="gauge">
                    <Icon name="ruler" />
                    <div>
                      Sensor{' '}
                      <strong>
                        {point.sensed === null
                          ? '—'
                          : point.sensed.toFixed(1) + ' cm'}
                      </strong>
                    </div>
                  </div>
                  <button
                    aria-label={wide ? 'Show controls' : 'Expand track'}
                    title={wide ? 'Show controls' : 'Expand track'}
                    onClick={() => setWide(!wide)}
                  >
                    <Icon name={wide ? 'close' : 'expand'} />
                  </button>
                </div>
              </div>
              <div className="player">
                <button
                  className="circle"
                  aria-label={playing ? 'Pause' : 'Play replay'}
                  disabled={!report}
                  onClick={() => {
                    if (done) setTick(0)
                    setPlaying(!playing)
                  }}
                >
                  <Icon name={playing ? 'pause' : 'play'} size={18} />
                </button>
                <button
                  aria-label="Rewind"
                  title="Rewind"
                  disabled={!report}
                  onClick={() => seek(0)}
                >
                  <Icon name="reset" />
                </button>
                <input
                  type="range"
                  min={0}
                  max={last || 1}
                  value={tick}
                  disabled={!report}
                  aria-label="Replay time"
                  onChange={(e) => seek(+e.target.value)}
                />
                <span>{(point.ms / 1000).toFixed(2)} s</span>
                <select
                  aria-label="Replay speed"
                  value={rate}
                  onChange={(e) => setRate(+e.target.value)}
                >
                  {[0.5, 1, 2].map((v) => (
                    <option key={v} value={v}>
                      {v}×
                    </option>
                  ))}
                </select>
              </div>
              <div
                className={'feedback ' + (done && report?.pass ? 'won' : '')}
                aria-live="polite"
              >
                <Icon
                  name={done && report?.pass ? 'check' : 'light'}
                  size={24}
                />
                <div>
                  {report ? (
                    <>
                      <b>
                        {done
                          ? report.reason
                          : playing
                            ? 'Rover replay'
                            : 'Paused'}
                      </b>{' '}
                      {done
                        ? hint
                        : 'Motor power (0–255) · Left ' +
                          point.left +
                          ' · Right ' +
                          point.right}
                    </>
                  ) : busy ? (
                    'Starting the virtual Arduino…'
                  ) : pinError ? (
                    'Your sensor needs a connection. Open Wiring to fix it.'
                  ) : custom ? (
                    'Run your program at three starting distances.'
                  ) : (
                    <>
                      <b>Try it!</b> The rover will brake when the sensor reads{' '}
                      {threshold} cm or less.
                    </>
                  )}
                </div>
                {brakePoint && (
                  <button onClick={() => seek(report!.brake)}>
                    First brake · {(brakePoint.ms / 1000).toFixed(2)} s
                  </button>
                )}
              </div>
            </>
          ) : tab === 'Wiring' ? (
            <Circuit
              wire={wire}
              change={(v) => {
                if (v !== wire) {
                  changed()
                  setWire(v)
                }
              }}
            />
          ) : (
            <div className="toolview">
              <h2>Inside the rover</h2>
              <p>
                {custom
                  ? 'This HEX file is compiled. Its original sketch is unavailable.'
                  : 'Change the brake distance to update the highlighted line. The rover checks the sensor before it powers both wheels.'}
              </p>
              {!custom ? (
                <pre>
                  {source
                    .trim()
                    .split('\n')
                    .map((line, i) => (
                      <span className={i === 0 ? 'current' : ''} key={i}>
                        <em>{i + 1}</em>
                        {line + '\n'}
                      </span>
                    ))}
                </pre>
              ) : (
                <h3>{custom.name}</h3>
              )}
              <div className="files">
                {!custom && (
                  <a
                    href={
                      'data:text/plain;charset=utf-8,' +
                      encodeURIComponent(source)
                    }
                    download="StopLab.ino"
                  >
                    <Icon name="download" />
                    Save sketch
                  </a>
                )}
                <input
                  hidden
                  type="file"
                  ref={file}
                  accept=".hex"
                  onChange={(e) => {
                    if (e.target.files?.[0]) loadHex(e.target.files[0])
                    e.target.value = ''
                  }}
                />
                <button onClick={() => file.current?.click()}>
                  <Icon name="upload" />
                  Load HEX
                </button>
              </div>
              <p>
                To use your own code, compile it for Arduino Uno in Arduino IDE.
                Load the HEX file without a bootloader. It stays on this device.
              </p>
            </div>
          )}
        </section>
      </main>
      <dialog ref={modal}>
        <button
          className="close"
          aria-label="Close guide"
          onClick={() => modal.current?.close()}
        >
          <Icon name="close" />
        </button>
        <h2>Your first run</h2>
        <ol>
          <li>
            Pick a starting point. Click <b>Run rover</b> and watch where the
            front stops.
          </li>
          <li>
            The green stripes mark the target. The front needs to stop 15–25 cm
            from the wall.
          </li>
          <li>
            Too close? Set a bigger brake distance. Too far? Try a smaller one.
          </li>
          <li>
            Click a test run to replay it. Choose <b>First brake</b> to see the
            instant the motors switched off. Slow down with 0.5×.
          </li>
        </ol>
        <details>
          <summary>How does the simulation work?</summary>
          <p>
            The slider selects one of 34 compiled Uno programs. The model uses
            D9 and D10 for sound pulses, D5 and D6 for equal forward motor
            power, and Timer0. It assumes instant braking on a straight road. A
            real rover may roll farther.
          </p>
        </details>
        <button
          className="restart"
          onClick={() => {
            reset()
            modal.current?.close()
          }}
        >
          <Icon name="reset" />
          Reset lesson
        </button>
      </dialog>
    </div>
  )
}
createRoot(document.getElementById('root')!).render(<App />)
