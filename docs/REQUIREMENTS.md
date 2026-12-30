# Requirements

## Problem and evidence
The project brief specifies a free, browser-based learning tool for school and college students, a one-month build and an interview demonstration. The [problem statement](../README.md) describes a plausible incident. Frequency, student demand and typical diagnosis time are unknown. A compiler check is technical evidence only.

## Who can do what
A guest can edit a local copy, run it, inspect the result and clear their own browser data. Bundled lessons are read-only. A teacher can open the same lesson independently. There are no accounts, shared grades or teacher access to a student's work. Anyone using the same browser profile can see retained projects. Offer a temporary session on shared devices. A compiler may process a submitted sketch only for its current request.

## First lab • Stop before the wall
Use a virtual two-wheel car with a front ultrasonic sensor. Measure the gap from the front bumper, with the sensor flush to it. Start stationary on a straight lane. Test initial gaps of 50, 80 and 110 cm. For each case, approach and settle at 15–25 cm inclusive for 0.5 s within 10 simulated seconds. Require absolute speed below 1 cm/s during that interval. Contact fails immediately. A car that never moves times out. A broken build, missing sensor or echo timeout is an invalid run, never a passing score.

| ID | Student action and purpose | Given, when, then | Failure and recovery |
|---|---|---|---|
| F01 | Open a kit to begin without hardware | Given a new session, choosing the lab opens the car, pin map and editable starter sketch. | If the template fails to load, show Retry and keep any existing draft. |
| F02 | Check the wiring to isolate a connection error | Given trigger D9 and echo D10 in the starter, selecting those pins highlights their sensor connections. A valid mapping permits Run. | Disconnect echo or assign it to a motor pin. Mark the conflict and block Run until repaired. |
| F03 | Edit and run the sketch to control the car | Given valid wiring, Run freezes the inputs. Sensor pulses reach the controller and motor outputs change the simulated motion. | A syntax error shows a line and compiler message. Keep the text and never run the previous binary. |
| F04 | Replay a failed stop to identify the cause | Given a completed run, select the first zero command after motion. The view shows time, sensed gap, actual gap, wheel commands and position from the same tick. | If the command never occurred, label it absent and show the final sample. A timeout with no echo has its own diagnosis. |
| F05 | Rerun a change to see if it generalises | Given an edited threshold, run all three starts. Each row shows verdict, reason and final gap. Compare with the previous completed run. | Double-clicking Run starts one batch. Superseded results cannot overwrite a newer edit. Cancel leaves previous results labelled with their revision. |
| F06 | Keep a local project to review after class | Given an explicit save, reloading restores that revision and its complete report. Clearing it removes its runs. | On a quota error keep the unsaved work in memory, show Save failed and allow retry or a temporary session. |

## Acceptance walk-through
Start F01 with the lesson's 4 cm threshold. Verify F02, run F03 and inspect F04. If the measured gap was already below 15 cm at the stop command, explain why the command came too late. Change to 20 cm, run F05 and inspect each result. If F06 is enabled, save and reopen. Expected outcomes depend on calibrating the model. Never assign verdicts by checking the threshold in the source.

Additional recovery tests for the [request path](ARCHITECTURE.md)
1. Lose the compiler reply. Retry the unchanged job with the same ID. Display at most one report.
2. Start compilation and edit the code. Reject the late reply as stale. The new draft stays editable.
3. Stop a controller that never returns. Show a time-limit message and permit Reset.
4. Interrupt a local write between report and trace. Reopening must recover the prior complete revision.
5. Launch in a second browser profile. The first profile's drafts must be absent. Attempt to change the bundled template and verify a fresh copy is unchanged.

## Quality and access targets
These targets need measurements before any release claim.

| ID | Proposed target and why | Verification |
|---|---|---|
| N01 | Keep controls responsive on a lab laptop. At least 95 of 100 pause clicks respond within 150 ms. | On an 8 GB laptop with integrated graphics, record click-to-paint times across ten running sessions at 1280 × 720. Record browser and CPU. |
| N02 | Repeatable scores make comparisons fair. | For each start, run the same binary and model 20 times at two display rates. Require identical verdicts and final gaps within 1 mm. |
| N03 | Avoid class delays. At least 19 of 20 simultaneous valid builds return within 8 s on a warm test host. | Record end-to-end timings, errors and resource use for a 20-seat lab. Test cold starts separately. |
| N04 | Protect drafts. Zero partial saves, duplicate reports or cross-profile reads. | Repeat each recovery test 10 times. Inspect local stores and requests. Check that no sketch body appears in logs. |
| N05 | Beginners can complete the lab with a keyboard and without relying on colour. | Tab through pin selection, Run, Replay and Reset. Check focus, readable text labels and reasons in every state. |

## Pilot
Observe five learners across both age groups with appropriate permission. Use anonymous timings. First ask for a recent example. Then give them the faulty car without revealing the fix. Record time to first run, explanation, correction and hints used. Aim for four of five to explain the cause and pass all cases within five minutes without a hint. Compare against ordinary run output using matched tasks in alternating order. Treat the pilot as exploratory.

## Scope
The [roadmap](ROADMAP.md) assigns priority to F01–F06 and lists the items deferred beyond this lab.
