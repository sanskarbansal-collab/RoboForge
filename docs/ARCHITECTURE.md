# How the rover runs

## Current implementation

The browser loads static files. There is no application server, database or remote compiler. A single run evaluates one firmware image in three independent starting positions.

```mermaid
flowchart TD
    UI[React controls] -->|Chosen preset or local HEX| W[Web Worker]
    W -->|Reset for each start| CPU[AVR8js Uno model]
    CPU -->|D9 trigger| S[Distance sensor]
    S -->|D10 echo| CPU
    CPU -->|D5 and D6 commands| M[Straight track]
    M -->|Current gap| S
    M -->|Sample every 10 ms| T[Trace and verdict]
    T -->|One report per start| UI
    UI -->|Selected sample| V[SVG replay]
```

### From a click to a report

1. [App.run](../src/main.tsx) checks the echo connection. With D10 selected, it obtains the chosen preset from a static file, the offline package or a user-selected HEX file. The name of a file never determines the score.
2. [The worker](../src/worker.ts) evaluates the chosen start first. It sends one report at a time so the first replay can start before the remaining two finish. Each call to [simulate](../src/engine.ts) gets a fresh board, trace and starting gap.
3. [decode](../src/engine.ts) converts Intel HEX into 16,384 words of flash. It checks record length, checksum, supported data and end records, the 32 KiB address limit and presence of data and an end marker. The file picker also caps imports at 110,000 bytes. A valid file may still require unsupported peripherals.
4. [board](../src/engine.ts) steps AVR instructions and ticks the simulated CPU at 16,000 cycles per millisecond. It models ports B and D and Timer0. The [sketch](../firmware/StopLab/StopLab.ino) drives D9 high and low. On the falling edge, the model schedules D10 high after 200 µs, then low after a pulse of approximately 58 µs per centimetre.
5. The sketch reads the pulse with a 25 ms timeout. If the width exceeds `58 × thresholdCm`, it writes 160 to both motors. Otherwise it writes zero. It waits 60 ms before the next measurement. The engine reads Timer0 compare registers for PWM and the output port for direct digital levels.
6. At each 10 ms tick the model records time, current gap, last completed sensor estimate and both motor commands. It converts the average motor duty to a forward speed, then moves the rover. A report stores the start, trace, index of the first brake, pass flag and reason.
7. React keeps the current and previous complete batches in memory. [Track](../src/Track.tsx) draws a selected sample. Pause, seek and replay rates change the visible sample without rerunning the CPU. Refresh clears the batches.

### Why a 20 cm threshold gives a 19.39 cm stop

The model uses `speed = 30 × (left + right) / 510` cm/s and `nextGap = max(0, gap - speed × 0.01)` cm. At 160 on both wheels the rover moves about 18.82 cm/s. It can travel about 1.13 cm during the sketch's 60 ms wait alone. The recorded sensor value is the last modelled echo width divided by 58. It can lag behind the current gap.

| Start at 80 cm, threshold 20 cm | Gap | Sensor estimate | D5 and D6 |
|---|---:|---:|---|
| 3.22 s | 19.58 cm | 20.71 cm | 160, 160 |
| 3.23 s | 19.39 cm | 19.40 cm | 0, 0 |
| 3.73 s | 19.39 cm | 19.40 cm | 0, 0 |

These are rounded trace samples. The first brake is the first recorded pair of zero commands after motion. The model assumes instantaneous braking. A physical kit may coast.

### Scoring and failures

- A rover must first move at least 1 cm/s. The engine then requires 51 consecutive samples below 1 cm/s, spanning 500 ms. It checks the final gap against 15–25 cm inclusive. A stationary rover cannot earn a pass by starting in the target.
- Contact fails immediately. At 100 ms a missing trigger or unavailable echo fails the run. Two consecutive unequal wheel samples are unsupported. The second sample allows a tick between the sketch's two writes. A run can use up to 10 seconds of simulated time.
- An absent echo is represented by `null`. If firmware stops requesting measurements after a valid pulse, the last sensor estimate can persist. Detecting stale measurements is an open check.
- Cancel terminates the worker, drops partial results and advances the run ID. Late callbacks compare their captured ID to the active one. A separate 45-second wall-clock limit bounds the UI wait for a batch.

### Controlled echo experiment

[The first test](../tests/engine.test.ts) supplies these inputs to each board and repeats after reset. Both runs matched the expected outputs.

| Input | Pulse width | 4 cm program | 20 cm program |
|---|---:|---|---|
| 30 cm | 1,740 µs | 160, 160 | 160, 160 |
| 10 cm | 580 µs | 160, 160 | 0, 0 |
| No echo | Timeout | 0, 0 | 0, 0 |

## Future design only

The following design preserves the original plan for source compilation and optional saves. None of these endpoints, compiler jobs or persistent stores is part of the current app.

### Proposed request and response
1. **Browser.** Validate the supported pins and freeze a revision with a new run ID. Keep editing available, disable duplicate submissions and show Building. Keep geometry and test results local.
2. **API.** A guest sends `POST /api/compile` with a random request ID, board identifier and sketch text. Associate it with an ephemeral session. Permit only the Uno target, plain source up to 16 KiB and bundled headers. The client cannot set compiler arguments or filesystem paths. Apply per-session limits.
3. **Compiler.** Use a disposable, unprivileged, isolated workspace with no network access, a read-only toolchain and bounded CPU, wall time, memory, output and disk. Discard source after execution. Return HEX and a toolchain version on 200. Return a line diagnostic on 422, too large on 413, rate-limited on 429 or timed out on 504. Strip paths and never echo other users' data.
4. **Retry.** Deduplicate the session and request ID for a short, bounded window. Reject a different payload under the same key with 409. A lost response may reuse the same key. If the cache expired, recompiling is safe because the browser stores a single report per run ID. Apply only results matching the active revision. Never reuse a failed build's old firmware.
5. **Worker.** Reset the controller and world for each start. Feed trigger events into a simulated echo pulse. Map motor output duty cycles to wheel speeds. Integrate straight-line motion and test contact. Return trace samples, events and verdicts under the run ID. Terminate a stalled worker and offer Reset.
6. **Storage.** Only save complete results on request. On failure, keep the in-memory result marked unsaved. The server has no student project database in this proposal.

### Proposed local data model
| Entity | Primary key | References | Required data and limits |
|---|---|---|---|
| Lesson | lessonId | None | Read-only version, kit, pin roles, goal and starts |
| Project | projectId | lessonId → Lesson | Name, current revision number, updated time |
| Revision | projectId + revision | projectId → Project | Source, wiring, parameters and model version. Immutable after save |
| Run | runId | projectId + revision → Revision | Three case results, creation time and engine version. Prior run ID is optional |
| Trace | runId + caseId | runId → Run | Ordered samples, event times and optional failure reason |

A lesson has many local projects. A project has many revisions. One revision can have several runs. A future implementation would enforce references within a single IndexedDB transaction. For example, project P7, revision 2 saves run R9 and traces for 50, 80 and 110 cm. If the third trace fails, abort the entire write so revision 1 remains current. Compare the expected revision inside that transaction to catch simultaneous tab writes. Offer reload or save a copy on conflict.

Delete a project and its dependent records together. Keep shared lessons intact. No names, roll numbers or contact details. Temporary sessions make no persistent writes. Explain shared-browser exposure before saving.

### Three proposed lookups
- List local projects by most recently updated time.
- Retrieve the selected revision with its two latest complete runs for comparison.
- Retrieve a trace by run and case, then locate the nearest stored sample to a selected timestamp.
