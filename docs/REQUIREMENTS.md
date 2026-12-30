# Requirements

A school or college student should be able to explain why a rover missed its target and fix the next attempt without a kit. The [demo](../README.md) demonstrates a technical path. The pilot below will test whether it actually helps beginners.

## Functional requirements

| ID | Goal and current coverage | Acceptance check and recovery |
|---|---|---|
| F01 | Open a starter rover without signing in. Implemented. | A fresh session starts at 80 cm with a 4 cm threshold. Reset lesson restores the defaults and clears comparisons. |
| F02 | Diagnose sensor wiring. Implemented for the Echo pin only. | Choose D5, D6 or Disconnect. The app must prevent simulation and explain the conflict or missing wire. Reconnect D10 to run. |
| F03 | Run Arduino code. Implemented for presets and compatible HEX. | Changing the threshold selects its compiled program. Invalid HEX gives an error. Free-form source editing and compiler diagnostics are deferred. |
| F04 | Inspect a stop. Implemented. | Use First brake to find the first recorded zero pair after motion. Gap, last sensor reading and commands belong to the same sample. Hide this jump if no brake was recorded. |
| F05 | Compare outcomes across starts. Implemented. | Each complete run has three reports. After editing and rerunning, compare previous and current gaps. Cancelling must discard partial results. Late responses must never replace a new run. |
| F06 | Save and reopen a complete project. Planned. | Future saves should restore the exact revision and traces, or preserve the last complete save on failure. Save sketch currently exports source only. |

## Scoring

Test 50, 80 and 110 cm starting gaps independently. The rover must move, then remain below 1 cm/s for 500 ms within 10 simulated seconds. Its final front-bumper gap must be between 15 and 25 cm inclusive. Contact, an absent initial trigger or echo, sustained unequal wheel commands and timeout fail the case. Score the observed result from the [simulation trace](ARCHITECTURE.md). Never award a pass based on a filename or selected threshold.

## Acceptance walk-through

Use the 4 cm preset, inspect the first brake and repeat with 20 cm. Expect zero then three passes. Try a wiring fault and restore D10. Check the endpoint rules, such as a 15 cm pass and a 14.9 cm failure, with [the tests](../tests/engine.test.ts). Check cancellation, invalid files and delayed responses separately in a browser.

## Non-functional requirements

The following are targets. Formal performance, accessibility and classroom measurements remain open. N03 and N04 depend on features outside the current prototype.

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
