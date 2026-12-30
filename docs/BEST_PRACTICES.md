# Engineering practices

## Keep experiments reproducible
- Give quantities explicit units, such as `gapCm`, `echoUs` and `timeMs`. Keep simulation time separate from drawing time.
- Separate the sketch runner, pin map, world model, recorder and verdict evaluator. The renderer reads snapshots and never changes scores.
- A verdict must follow from the trace and versioned rules. Never special-case a sketch, filename or threshold. Test that two programs with identical output traces earn the same result.
- Validate project format, parameter limits and wiring before starting. Treat imported content as data. Never execute pasted text as browser JavaScript.
- Enforce the [compile contract](ARCHITECTURE.md) on the server. Never trust client permissions, filenames or flags. Block public builds until isolation, cleanup and limits have been tested.
- Offer keyboard alternatives to dragging. Use text beside colour. Preserve input across errors. Distinguish an empty history from a failed read. Keep Cancel available during a build.

## Verification
Before code exists, preview the Markdown, check each relative link, verify the stage list with `git status` and review `git diff --cached` and `git diff --cached --check`. Verify the saved files with `git ls-tree -r --name-only HEAD`. Add lint, test and build commands when they have been configured and run.

For implementation, pair each [requirement](REQUIREMENTS.md) with a positive and a failure test. Include denied access whenever a resource is restricted. Test 15 and 25 cm boundaries, a stationary car at the start, an echo timeout, a stale response, a cancelled build and a storage failure. Reproduce each bug with a failing test before fixing it. Record the device, model and actual output. Review generated changes line by line and explain their effect before committing.
