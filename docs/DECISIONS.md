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
