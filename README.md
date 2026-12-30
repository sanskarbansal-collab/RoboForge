# Sketchlane

**Can you get a rover to stop 20 cm from a wall?** Sketchlane is a browser lab for school and college students. Run an Arduino program, pause when the wheels stop and see what the distance sensor reported. Change one setting and test the same program from three starting points.

The first working lesson is **Stop before the wall**. The target is the striped zone, 15–25 cm from the wall. You can try it without an Arduino, a user account or an online compiler.

## Run locally

Use Node.js 22.18.0 or newer and npm. The repository includes the compiled starter programs.

```sh
git clone https://github.com/sanskarbansal-collab/Sketchlane.git
cd Sketchlane
npm ci
npm run dev
```

Open the address printed by Vite.

## Try the lesson

Want to work out the answer yourself? Start with the [first lab worksheet](docs/FIRST_LAB.md).

1. Leave the starting distance at **80 cm** and the brake distance at **4 cm**. Select **Run rover**. All three attempts finish too close to the wall.
2. Choose **First brake**. Move the replay slider back a little. Watch the sensor reading and both motor commands change together.
3. Set the brake distance to **20 cm**. Run again. Compare the old and new gaps for all three starts.
4. In **Wiring**, move Echo to **D5**. That pin already controls a motor. Restore **D10** to enable the next run.
5. Open **Code** to see the threshold in the Arduino sketch. **Save sketch** downloads a copy.

| Start | Final gap with 4 cm setting | Final gap with 20 cm setting |
|---|---:|---:|
| 50 cm | 3.51 cm | 19.51 cm |
| 80 cm | 3.39 cm | 19.39 cm |
| 110 cm | 3.65 cm | 19.65 cm |
| **Passed** | **0 of 3** | **3 of 3** |

These are simulated results from [the engine tests](tests/engine.test.ts). The display rounds to one decimal place. At the 80 cm start, the first sampled stop moved from **4.08 s to 3.23 s**. The program waits between readings, so the rover can travel a little beyond the selected distance before it brakes.

## How a run works

- [The sketch](firmware/StopLab/StopLab.ino) triggers an ultrasonic measurement on D9, reads the echo on D10 and controls two motor outputs on D5 and D6.
- [The React workspace](src/main.tsx) selects one of 34 [compiled Uno programs](public/firmware) covering 2–35 cm. A [Web Worker](src/worker.ts) runs the selected start first, then the other two.
- [The engine](src/engine.ts) runs the compiled instructions with AVR8js, supplies a simulated echo and advances the rover from the motor outputs every 10 ms. The final gap determines the score after the rover settles.
- [The track](src/Track.tsx) replays recorded samples as SVG. [The wiring view](src/Tools.tsx) shows the pin assignments. Playback speed affects only the replay.

## Test and package

| Command | Result |
|---|---|
| `npm test` | Runs the engine tests and prints the six reference stops |
| `npm run build` | Checks TypeScript and builds the web app in `dist/` |
| `npm run preview` | Serves that build locally |
| `node scripts/offline.mjs` | After building, creates `dist/Sketchlane.html` for offline use in a browser |

To try a different program, compile it for an Arduino Uno and choose **Code → Load HEX**. Use basic Intel HEX without a bootloader and the same pins and Timer0 setup. The file stays in the browser. To regenerate the bundled programs, install Arduino CLI and the `arduino:avr` core, then run `npm run firmware`. The [build script](scripts/build-firmware.mjs) also accepts an `ARDUINO_CLI` executable path.

## Scope

This prototype models one rover moving straight ahead with equal wheel commands and instantaneous braking. The sensor and motor model has yet to be calibrated against a physical kit. The code view previews the starter source. Free-form C++ compilation, arbitrary circuit design, turning and saved projects are future work. Refreshing clears the run history.

## Project documents

| Read | Contents |
|---|---|
| [Requirements](docs/REQUIREMENTS.md) · [Roadmap](docs/ROADMAP.md) | Student goals, acceptance checks and remaining work |
| [Architecture](docs/ARCHITECTURE.md) · [Tech stack](docs/TECH_STACK.md) | Timing, data flow, trade-offs and experiments |
| [Decisions](docs/DECISIONS.md) · [Progress](docs/PROGRESS.md) | Dated choices and verification results |
| [Engineering practices](docs/BEST_PRACTICES.md) · [Project context](AI_CONTEXT.md) · [Working rules](AGENTS.md) | Testing, handover and contribution guidance |
