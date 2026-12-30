# Roadmap

## Foundation
The first milestone is the reviewed set of ten documents and a local Git snapshot. See [progress](PROGRESS.md) for evidence and outstanding reviews.

## First release priorities

| Priority | Work | Consequence or condition |
|---|---|---|
| Must | F01 starter car and F02 sensor wiring | Students need a working baseline and a way to distinguish a wiring fault from a coding fault. |
| Must | F03 code-driven motion | Without it, changing the sketch would have no physical consequence. |
| Must | F04 synchronised replay | A final score alone cannot reveal when the stop command arrived. |
| Must | F05 three repeatable tests and comparison | One starting position rewards hardcoded timing. |
| Should | F06 local save and reopen | A single session works without saving. Prioritise this before longer classroom trials. |
| Should | Editable motor speed and wheel radius on a supported template | Students with unlisted variants can approximate their own kit. Show the model limits. |
| Could | A simple 3D view, a second line-following exercise and downloadable projects | Add only after the stop task works reliably. Keep a top-down view as the baseline. |
| Won't in this beta | Arbitrary electronic parts, CAD editing, full circuit physics, ESP32, generative AI, accounts and multiplayer | Each adds a new modelling, testing or operational burden. |

## Four-week plan
1. **Week 1 • Prove the loop.** Run the two compiled variants against simulated echo pulses. Measure motor outputs. Decide the execution route by day 3 using [D03](DECISIONS.md). Test one straight approach and reset.
2. **Week 2 • Make it usable.** Add a starter kit, pin controls, code editor, run states and a moving two-wheel car. Show the same trace beside the motion. Try the first walk-through with a learner.
3. **Week 3 • Explain failure.** Add the three scenarios, recorded playback, comparison and error recovery. Test old responses and a controller that never yields. Add local save if the essentials pass.
4. **Week 4 • Pilot and harden.** Run the [student pilot and quality checks](REQUIREMENTS.md). Fix the most common failure. Record device results and demonstrate a fresh session. Publish only after verifying the release criteria and receiving launch approval.

## One-minute demo
- **0–10 s** Open the kit. Show the distance sensor, pin mapping and the 4 cm threshold.
- **10–22 s** Run the car. Read its final gap and the failed target.
- **22–37 s** Scrub to the first brake command. Point to the simultaneous sensor reading and motor outputs. Ask what would happen if it stopped earlier.
- **37–50 s** Change one number to 20 cm and run all three starts.
- **50–60 s** Compare the two runs. Explain why the new result changed and how this simplified model differs from a real motor.

## Release check
Show F01–F05 in a fresh session on two different laptops. Pass applicable quality and recovery tests. Report pilot outcomes even if they miss target. No public compilation until isolation and resource limits are tested. If the firmware route misses its gate, document the reduced language and rerun all relevant tests. The demo must reflect actual results.

## After the pilot
Prioritise custom component profiles if several students bring unsupported kits. Consider a classroom dashboard only after teachers describe a recurring assessment task. Consider AI explanations if learners still misunderstand accurate replay evidence.
