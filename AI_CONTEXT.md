# Project context

Sketchlane is the current working name. The prototype teaches one debugging task. A student watches a two-wheel rover stop too close, finds the first brake command, changes the distance and compares three runs. The teaching hypothesis is that seeing a sensor value beside the motor command helps a beginner explain a failure. A learner pilot is still pending.

## Start here

Read the [demo](README.md), [progress](docs/PROGRESS.md) and [requirements](docs/REQUIREMENTS.md). Trace a run through [the workspace](src/main.tsx), [worker](src/worker.ts), [engine](src/engine.ts) and [sketch](firmware/StopLab/StopLab.ino). Run `npm test` and `npm run build` for a baseline.

Keep the ten supporting Markdown files and the root README together. Group related changes into small, meaningful commits. Keep this early prototype focused on the [first lab](docs/FIRST_LAB.md).

## Current limits and next checks

- D03 passed for the starter programs. D06 and D07 describe the local execution model and student views. D08 updates what the public repository contains.
- F01–F05 cover the starter lesson. F02 is one wiring exercise. F03 uses bundled firmware or compatible HEX. F06 remains a proposal. There is no hosted compiler, database, account system or general electrical solver.
- Next, exercise a separately compiled Uno sketch, test cancellation and stale replies, and check intermittent sensor loss after a good echo. Keep the sensor estimate separate from the physical gap.
- Observe whether a first-time learner can find the first brake and repair D10 without help. Record measurements separately from assumptions.

Follow [AGENTS.md](AGENTS.md) and the [verification checklist](docs/BEST_PRACTICES.md). Keep the next change small enough to demonstrate with one successful run and one failure.
