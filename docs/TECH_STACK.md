# Technology choices

The four-week budget favours small, replaceable parts. These choices are proposals except for the local planning tools. No application dependencies have been added. See [decisions](DECISIONS.md).

## Responsibility by layer
| Layer and need | Alternatives | Proposed route and cost | Test that could change it |
|---|---|---|---|
| Workspace, F01–F05 | React with Vite or plain TypeScript | React with Vite for coordinated editor, pin and replay state. Extra build setup. | Prototype a running-to-failed transition. Use plain TypeScript if state remains small and simpler. |
| View, N01 | Canvas 2D or Three.js | Start with a top-down Canvas projection of trace data. It cannot teach depth or camera controls. | Test whether learners can point out the sensor and stopping distance. Trial 3D if placement is confusing. |
| Engine, N02 | Fixed straight-line model or general rigid-body solver | Fixed steps in a worker make motion inspectable. Turning and traction are outside this lesson. | Compare repeated verdicts. Revisit for turns, sliding or ramps. |
| Code, F03 | Uno firmware in AVR8js or a small teaching language | Try actual compiled code first. Simulated peripherals still need separate models. | Run the two sketches below against timed echoes. Review D03 on day 3. |
| API, N03 | Node HTTP service or Python service | Node coordinates request validation and isolated jobs. Compiler work must run outside the request process. Python is viable if the team maintains it more easily. | Compare build turnaround under 20 concurrent submissions and check cancellation. |
| Persistence, F06 | IndexedDB or a server API with PostgreSQL | Keep revisions and traces in one local transaction. Lose automatic cross-device access. | Abort a write and race two tabs. Revisit for teacher access or shared projects. |
| Editor, F03 | Native input with line diagnostics or Monaco | Start with a labelled text area. Lower setup cost, fewer editing aids. | Add a richer editor if line navigation repeatedly blocks students. |

## Workspace and service boundaries
The public lesson description can use static HTML. The interactive lab depends on current input and local state. Browser rendering fits that task. A native phone app and search indexing of drafts add no value to the first lab.

- Empty screen • Choose the starter car.
- Loading • Building revision 2, with Cancel available.
- Success • Three case rows and a selectable brake event.
- Failure • Keep the source and previous result, mark the old revision and offer a specific correction or retry.

The service accepts one board target. Reject an unsupported board before compiling and verify zero jobs started. For a build timeout, inspect the request ID, queue wait and worker exit reason, then test a known small sketch. Do not log student source. See the [contract and three database lookups](ARCHITECTURE.md).

## Evidence • 28 December 2026
Local trial with the installed Arduino CLI 1.3.1, Arduino AVR core 1.8.6 and target `arduino:avr:uno`. We compared two stopping distances with an ultrasonic trigger on D9, echo on D10 and forward motor outputs on D5 and D6. The test changed only the brake distance and included a third, deliberately invalid input to check compiler feedback.

- Both 20 cm and 4 cm compiled. Each used 1,434 bytes of program storage and 9 bytes of global memory. The HEX files differed.
- Removing the first semicolon produced a nonzero exit and a diagnostic at the next line. Check the preceding line when showing the error.
- Only local compilation was tested. Timing, board emulation, sensor semantics, browser speed and safe hosted compilation remain unverified.

## Weighted decision trial • F03
Choose weights before rating. Score 1 for poor fit to 5 for strong fit. Scores below are engineering estimates. The compile trial supports feasibility of producing firmware only.

| Criterion | Weight | Compiled Uno | Teaching subset | Reason |
|---|---:|---:|---:|---|
| Transfer to a physical Uno | 45% | 5 | 2 | Students want to reuse sketches. A subset would reject some language features. |
| Delivery in four weeks | 25% | 2 | 4 | The compiler and peripherals require integration. A narrowly defined subset can ship sooner. |
| Explain a failure | 20% | 3 | 5 | Pin observations are indirect. A small interpreter can expose each operation. |
| Hosting simplicity | 10% | 2 | 5 | Local interpretation avoids hosted builds. |
| Weighted total | 100% | 3.55 | 3.40 | Multiply each rating by its weight and sum. |

Move 15 percentage points from transfer to delivery. The totals become 3.10 and 3.70. The choice reverses, so test firmware early. Ask learners whether sketch portability is essential before treating the ratings as evidence.

## Tools to defer
Use deterministic hints before an AI service. Revisit after repeated misunderstandings. Use request and response before sockets unless live collaboration becomes necessary. Use bounded job slots before a separate queue, then measure N03. Use direct browser storage before an ORM or remote database. Defer sign-in while there is no remote project ownership. Begin with a static web host and an isolated compile service in a test environment. Measure compiler cost per class and log anonymous error codes and durations before public use. No hosting provider is selected.
