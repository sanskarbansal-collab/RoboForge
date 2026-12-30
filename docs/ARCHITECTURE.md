# Architecture and data

## One student, one run
Open the starter car → inspect the pin map → submit a sketch → run three approaches → inspect the first stop command → change one threshold → compare → optionally save on this device. Follow [F01–F06](REQUIREMENTS.md).

```mermaid
flowchart TD
    UI[Browser workspace] -->|Sketch and request ID| API[Compile API]
    API -->|Validated source| Build[Isolated compiler]
    Build -->|HEX or diagnostics| API
    API -->|Job ID and result| UI
    UI -->|Firmware, pins and test cases| Worker[Simulation worker]
    Worker -->|Events and verdicts| UI
    UI -->|Save revision and reports| DB[(IndexedDB)]
    DB -->|Reopen complete revision| UI
```

## Proposed request and response
1. **Browser.** Validate the supported pins and freeze a revision with a new run ID. Keep editing available, disable duplicate submissions and show Building. Keep geometry and test results local.
2. **API.** A guest sends `POST /api/compile` with a random request ID, board identifier and sketch text. Associate it with an ephemeral session. Permit only the Uno target, plain source up to 16 KiB and bundled headers. The client cannot set compiler arguments or filesystem paths. Apply per-session limits.
3. **Compiler.** Use a disposable, unprivileged, isolated workspace with no network access, a read-only toolchain and bounded CPU, wall time, memory, output and disk. Discard source after execution. Return HEX and a toolchain version on 200. Return a line diagnostic on 422, too large on 413, rate-limited on 429 or timed out on 504. Strip paths and never echo other users' data.
4. **Retry.** Deduplicate the session and request ID for a short, bounded window. Reject a different payload under the same key with 409. A lost response may reuse the same key. If the cache expired, recompiling is safe because the browser stores a single report per run ID. Apply only results matching the active revision. Never reuse a failed build's old firmware.
5. **Worker.** Reset the controller and world for each start. Feed trigger events into a simulated echo pulse. Map motor output duty cycles to wheel speeds. Integrate straight-line motion and test contact. Return trace samples, events and verdicts under the run ID. Terminate a stalled worker and offer Reset.
6. **Storage.** Only save complete results on request. On failure, keep the in-memory result marked unsaved. The server has no student project database in this proposal.

## What the model actually means
Use one simulation clock. Schedule echo edges in microseconds and advance mechanics at fixed 10 ms intervals. Render independently. For the initial straight lane, both wheel commands must match. Flag unequal commands as unsupported for this lesson. Fix forward direction in the motor driver. Use the average wheel speed for advance. With positive forward speed, subtract speed in cm/s × elapsed seconds from the gap in cm. Clamp at zero and record contact.

For a first trial, model a 30 cm/s maximum speed with instantaneous braking. Convert 160/255 duty to about 18.8 cm/s. A 60 ms wait alone permits roughly 1.13 cm of travel. Include actual echo and code timing when evaluating a run. This hand estimate makes a 20 cm trigger worth testing. It does not predict real braking distance.

## Paper check for D03
For the educational model, assume an echo width of 58 microseconds per cm. These expected values are calculated from the [test sketch](TECH_STACK.md), pending an emulator run.

| Input | Pulse width | 4 cm sketch, D5 and D6 | 20 cm sketch, D5 and D6 |
|---|---:|---|---|
| 30 cm | 1,740 µs | 160 on both | 160 on both |
| 10 cm | 580 µs | 160 on both | 0 on both |
| No echo | Timeout | 0 on both | 0 on both |

A timeout means the pulse was missing. Record the sensed gap as unavailable, stop safely in this model and return an invalid result even if the physical gap happens to be in the target zone.

Keep physical gap, sensed gap, echo validity, motor outputs and model version separately. Never infer intent from a zero command before motion. Label measured facts and suggested causes separately.

## Local data model
| Entity | Primary key | References | Required data and limits |
|---|---|---|---|
| Lesson | lessonId | None | Read-only version, kit, pin roles, goal and starts |
| Project | projectId | lessonId → Lesson | Name, current revision number, updated time |
| Revision | projectId + revision | projectId → Project | Source, wiring, parameters and model version. Immutable after save |
| Run | runId | projectId + revision → Revision | Three case results, creation time and engine version. Prior run ID is optional |
| Trace | runId + caseId | runId → Run | Ordered samples, event times and optional failure reason |

A lesson has many local projects. A project has many revisions. One revision can have several runs. The app enforces references within a single IndexedDB transaction. For example, project P7, revision 2 saves run R9 and traces for 50, 80 and 110 cm. If the third trace fails, abort the entire write so revision 1 remains current. Compare the expected revision inside that transaction to catch simultaneous tab writes. Offer reload or save a copy on conflict.

Delete a project and its dependent records together. Keep shared lessons intact. No names, roll numbers or contact details. Temporary sessions make no persistent writes. Explain shared-browser exposure before saving.

## Three lookups
- List local projects by most recently updated time.
- Retrieve the selected revision with its two latest complete runs for comparison.
- Retrieve a trace by run and case, then locate the nearest stored sample to a selected timestamp.
