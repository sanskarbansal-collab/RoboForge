# Roadmap

## Four-week project plan

| Milestone | Evidence so far | Remaining work |
|---|---|---|
| Week 1 · Test the idea | Ten foundation documents, two compiled variants and a controlled echo experiment | Check whether students have trouble diagnosing a late stop in their own work. |
| Week 2 · Build the lesson | A side-view rover, pin exercise, adjustable threshold, code preview and HEX import | Observe a first-time learner. Try another independently compiled sketch. |
| Week 3 · Explain failure | Three starts, first brake, replay, comparison and run cancellation | Exercise late replies, repeated resets, interrupted echoes and timeouts. Evaluate optional local saves. |
| Week 4 · Pilot | [Pilot criteria](REQUIREMENTS.md) defined | Observe five learners, measure responsiveness on classroom hardware and fix the most common problem. |

## Priorities

- **Must** keep F01–F05 reliable for one complete lesson. A single start can hide a program that relies on fixed delays. All three starts use the same firmware.
- **Should** add F06 when students need to resume their work. Explore motor profiles for unlisted kits with similar behaviour.
- **Could** add a second exercise once learners can diagnose the first one. A new sensor needs its own tested behaviour.
- **Deferred** general CAD, arbitrary circuit physics, hosted compilation, AI hints, accounts and multiplayer. These require additional modelling, testing or operational work.

## One-minute demo
- **0–10 s** Open the kit. Show the distance sensor, pin mapping and the 4 cm threshold.
- **10–22 s** Run the car. Read its final gap and the failed target.
- **22–37 s** Scrub to the first brake command. Point to the simultaneous sensor reading and motor outputs. Ask what would happen if it stopped earlier.
- **37–50 s** Change one number to 20 cm and run all three starts.
- **50–60 s** Compare the two runs. Explain why the new result changed and how this simplified model differs from a real motor.

## Release check
Show F01–F05 in a fresh session on two different laptops. Pass applicable quality and recovery tests. Report pilot outcomes even if they miss target. No public compilation until isolation and resource limits are tested. The demo must reflect actual results.

## After the pilot
Prioritise custom component profiles if several students bring unsupported kits. Consider a classroom dashboard only after teachers describe a recurring assessment task. Consider AI explanations if learners still misunderstand accurate replay evidence.
