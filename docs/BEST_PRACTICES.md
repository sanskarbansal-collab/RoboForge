# Engineering practices

## Keep experiments reproducible
- Give quantities explicit units, such as `gapCm`, `echoUs` and `timeMs`. Keep simulation time separate from drawing time.
- Separate the sketch runner, pin map, world model, recorder and verdict evaluator. The renderer reads snapshots and never changes scores.
- A verdict must follow from the trace and versioned rules. Never special-case a sketch, filename or threshold. Test that two programs with identical output traces earn the same result.
- Validate project format, parameter limits and wiring before starting. Treat imported content as data. Never execute pasted text as browser JavaScript.
- For a future build service, enforce the proposed [compile contract](ARCHITECTURE.md) on the server. Never trust client permissions, filenames or flags. Block public builds until isolation, cleanup and limits have been tested.
- Offer keyboard alternatives to dragging. Use text beside colour. Preserve input across errors. Distinguish an empty history from a failed read. Keep Cancel available during a build.

## Verification

1. Use Node.js 22.18 or newer and run `npm ci` after checkout or a lockfile change.
2. Run `npm test`. Check the actual pin outputs, the two scoring boundaries, a missing echo and the six final gaps. Extend [the tests](../tests/engine.test.ts) when a new failure is found.
3. Run `npm run build` for type checking and bundling. Use `npm run preview` for the [demo](../README.md). Test one wiring fault, one repaired run and a cancelled run. Check keyboard navigation and a narrow viewport separately.
4. For an offline release, run `node scripts/offline.mjs` after the build and open `dist/Sketchlane.html` with the server stopped. Both preset runs should still work.
5. When changing the sketch, run `npm run firmware` with the documented toolchain, review the generated files and retest all presets. Keep the starter source and firmware in the same change.
6. Run `git status`, review `git diff --cached` and run `git diff --cached --check`. Keep generated bundles, personal files, credentials and dependencies out of the commit. Record which checks ran and what remains open in [progress](PROGRESS.md).
