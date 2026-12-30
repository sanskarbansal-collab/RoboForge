# Technology choices

## Implemented in the prototype

The versions are pinned in [package.json](../package.json) and [the lockfile](../package-lock.json). [D06](DECISIONS.md) records the decision after the firmware trial.

| Layer | Choice | Alternative and trade-off |
|---|---|---|
| Student workspace | React 19, TypeScript 5.9, Vite 7 | Plain TypeScript needs less setup. React keeps the displayed controls, partial results and replay tied to the same state. TypeScript checks the shape of each trace and report. |
| View | SVG and CSS | Canvas or Three.js would suit more complex scenes. An SVG ruler and side view make the bumper gap easy to inspect in one dimension. |
| Execution | AVR8js 0.21.2, Arduino Uno HEX | A teaching language is easier to instrument. AVR8js executes the compiled sketch, with only a limited set of peripherals modelled by this app. |
| Mechanics | Fixed 10 ms updates in a Web Worker | A general physics engine could support turns and inertia. A fixed step makes one straight lane reproducible and separates CPU work from display frames. |
| Code input | 34 presets and local HEX import | A full code editor would require a compilation path and diagnostics. Presets run offline at the cost of limiting what can be edited in the page. |
| Storage | React state for two completed batches | IndexedDB could restore projects later. Session-only state keeps this lesson usable on shared devices and loses history on refresh. |
| Development | Node.js 22.18+ and npm, built-in Node test runner | The engine can be tested without a browser or extra test framework. Browser interactions still need separate checks. |

Arduino CLI is optional for rebuilding presets. The [script](../scripts/build-firmware.mjs) compiles each integer threshold from 2 to 35 cm for `arduino:avr:uno`. [The offline packager](../scripts/offline.mjs) embeds the worker, styles, programs and runtime license text in one HTML document.

## Evidence • 28 December 2026
Local trial with the installed Arduino CLI 1.3.1, Arduino AVR core 1.8.6 and target `arduino:avr:uno`. We compared two stopping distances with an ultrasonic trigger on D9, echo on D10 and forward motor outputs on D5 and D6. The test changed only the brake distance and included a third, deliberately invalid input to check compiler feedback.

- Both 20 cm and 4 cm compiled. Each used 1,434 bytes of program storage and 9 bytes of global memory. The HEX files differed.
- Removing the first semicolon produced a nonzero exit and a diagnostic at the next line. Check the preceding line when showing the error.
- This trial tested local compilation only. The subsequent [controlled echo test](ARCHITECTURE.md) checked board behaviour in the emulator.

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

## Decisions to revisit

Consider a Node or Python compile service only after testing isolated jobs, cancellation and resource limits. Compare browser storage with a hosted database only if students need to resume work or move between machines. The [future architecture](ARCHITECTURE.md) preserves those design options. Neither service is needed for the starter lab.
