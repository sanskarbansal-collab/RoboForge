# Decision log

Keep prior records. If a choice changes, add a dated entry with a new ID and link both entries.

## D01 • Free student lab
28 December 2026 · Project owner · Accepted from the brief

The goal is a useful interview project within one month. We considered a paid engineering suite and an open student pilot. Begin with free access for school and college learners. This widens access and leaves hosting costs unresolved. Review revenue only after student use and a cost measurement.

## D02 • One complete stopping lesson
28 December 2026 · Project maintainer · Proposed beta scope

We could build a general 3D designer, offer three shallow challenges, or support one complete experiment. Prioritise F01–F05 with a two-wheel starter kit, adjustable sensor wiring, recorded states and three initial distances. A student can explain a failure and show a correction in one minute. This sacrifices free-form assembly. Revisit after the pilot if students need different parts to reproduce their own projects.

## D03 • Test real Uno execution first
28 December 2026 · Engineering lead · Proposed, conditional on the day-three trial

Compare the [two execution routes](TECH_STACK.md). Local compilation produced distinct firmware. The missing evidence is a browser trace. By day 3, supply controlled 30 cm and 10 cm echoes. With the 20 cm sketch, expect drive then stop. The 4 cm sketch should still drive at 10 cm. Both should stop on echo timeout. Reset and repeat. Capture pulse widths, pin outputs and timing.

If this fails, isolate whether timing, pin mapping or the board model caused it. Consider a bounded teaching subset after reviewing the evidence. Disclose any language limits. Never advertise full sketch compatibility from a partial interpreter. Revisit before hosting any user code.

## D04 • Local ownership of projects
28 December 2026 · Engineering lead · Proposed

A class can complete the initial exercise without accounts. Compare an in-memory draft, IndexedDB and hosted accounts with PostgreSQL. Prefer in-memory work by default and optional IndexedDB saves so students can resume on their device. Shared browser profiles expose saved drafts and clearing storage loses them. Offer temporary mode and clear controls. Reopen if learners need to switch machines or teachers need remote assessment.

## D05 • Unlisted parts
28 December 2026 · Project maintainer · Proposed

For a missing motor, consider changing a supported template, importing geometry or writing a new behavioural model. Prefer editable speed and wheel radius after the first lesson passes. This helps students approximate similar kits. A mesh alone describes shape. A part with different electrical behaviour requires a separately tested model. Revisit when pilot users identify a specific unsupported part.

## D06 • Offline firmware trial
30 December 2026 · Engineering · Implemented for the first prototype

D03 passed in the Node test runner with AVR8js. Bundle 34 Uno HEX files compiled from the same sketch with different integer thresholds. A worker runs the chosen firmware against a simplified ultrasonic sensor and straight lane. This avoids accepting untrusted source on a public compile server. The cost is a restricted editor. Support local Uno HEX import for other experiments within the same pin model. Revisit full source editing after a separate isolated build service is tested.

Use React and TypeScript for the workbench. A lightweight SVG renders the track from recorded samples. Its labels and robot parts can be inspected individually. Revisit Canvas or 3D if scene complexity grows.

## D07 • Separate student views and separate public submission
30 December 2026 · Project owner and engineering · Implemented locally

For the first lesson, a side view shows the front bumper against a ruler, a striped target and a wall. Keep the sensor pin exercise and program preview one click away. The two numbered choices precede a single Run rover button. The selected lane runs first while the others finish. A live comparison shows previous and current gaps. This adds navigation for advanced users, so measure whether first-time students can explain the stop and find Wiring unassisted.

The first submission kept the ten foundation documents in a separate Git history. D08 supersedes that publication boundary.

## D08 • Include the working prototype in the public submission

30 December 2026 · Project owner · Supersedes the publication boundary in D07

The mock interview requires the implemented code and current Markdown in the linked GitHub repository. Keep the initial foundation commit and add the current implementation, firmware, tests and build scripts to main. Keep generated build folders and local dependencies out of Git. Review the setup instructions and results whenever the engine, sketch or scoring changes. Publishing source does not establish a hosted classroom release.
