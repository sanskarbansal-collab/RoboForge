# Progress log

## 30 December 2026 · Working prototype

The project uses **Sketchlane** as its working name across the app, repository and offline build.

The public submission now includes the source, Arduino sketch, precompiled programs, test suite and build scripts alongside the ten foundation documents. [D08](DECISIONS.md) records the change in scope. The initial documentation snapshot remains in Git history.

### What runs

The student can choose a start, adjust the braking threshold, run three approaches, inspect the first brake and compare the previous gaps. Wiring offers an echo-pin exercise. Code shows the sketch, exports the current preset and accepts compatible local HEX.

### What was checked

- Installed dependencies from the lockfile with `npm ci` using a local npm cache. All five [engine tests](../tests/engine.test.ts) passed. The TypeScript check and Vite build passed. The offline packager reproduced the browser-tested HTML byte for byte.
- The controlled echo experiment matched the expected motor outputs after reset. All 34 presets were distinct and decoded. The tests covered malformed input, inclusive scoring boundaries, absent echo, braking and settling time.
- Compared all six [reference results](../README.md). The 4 cm setting failed all three starts. At 20 cm all three passed. From 80 cm, both motor commands first reached zero at 4.08 s and 3.23 s respectively.
- In the browser, checked the before/after scores, First brake, a D5 conflict, a disconnected echo and the D10 repair. Reviewed the narrow layout. The ruler originally showed double the intended distance between major marks. Corrected the labels and checked the 80 cm start.

### Still open

Test a second independently compiled sketch, late sensor failures, cancellation and device performance. Measure beginner comprehension with the [pilot](REQUIREMENTS.md). Full circuit design, editable source compilation, persistent projects and physical validation remain outside this prototype.

## 28 December 2026 · Project foundation

Reviewed the project guide, worked example and ten template files. Focused the first lesson on one two-wheel rover. Documented requirements, a four-week plan, alternatives, scoring rules, recovery cases and a proposed architecture.

The [compiler trial](TECH_STACK.md) produced distinct Uno firmware for the 4 cm and 20 cm sketches. A missing semicolon produced a compiler error. This milestone established that the sketches compiled. Browser execution, the rover UI and end-to-end scoring followed on 30 December.

## Foundation review index

| Guide steps | Evidence |
|---|---|
| 01–04 | [Problem](../README.md), [requirements](REQUIREMENTS.md), [scope and demo](ROADMAP.md) |
| 05–11 | [Technology trials and weighted comparison](TECH_STACK.md) |
| 12–14 | [Runtime and proposed future services](ARCHITECTURE.md), [acceptance checks](REQUIREMENTS.md) |
| 15–18 | [Document map](../README.md), [handover](../AI_CONTEXT.md), [rules](../AGENTS.md), [verification](BEST_PRACTICES.md) |
| 19–20 | [Decision log](DECISIONS.md) and this progress log |
| 21 | Run `git ls-tree -r --name-only 4b9fc35` to inspect the original ten-file snapshot. |
