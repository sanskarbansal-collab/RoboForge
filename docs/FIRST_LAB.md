# First lab · Why did the rover stop too late?

Your goal is to stop the front of the rover inside the striped zone, **15 to 25 cm from the wall**. You can change one number. Try to explain your choice before you run it.

## 1. Watch the first stop

Open **Playground**, keep the start at **80 cm** and the brake distance at **4 cm**, then select **Run rover**. Choose **First brake** and move the replay slider back a little.

- How far from the wall was the rover when both motor values first reached zero?
- Had the front of the rover already passed the striped zone?

## 2. Change one thing

Keep the starting distance the same. Pick a new brake distance. Predict whether the rover will stop earlier or later, then run it again.

| Starting gap | First final gap | New final gap | Inside the zone? |
|---|---|---|---|
| 50 cm | | | |
| 80 cm | | | |
| 110 cm | | | |

If the rover gets too close, try a larger brake distance. If it stops too far away, try a smaller one. See if you can pass all three starts with the same setting.

## 3. Try a wiring mistake

Open **Wiring** and change Echo to **D5**. Find the other part that already uses that pin. Put Echo back on **D10**. Why did the first attempt run and miss the target, while this wiring mistake stopped the run from starting?

Finish by opening **Code**. Find `thresholdCm` and explain how the number you changed affects the wheels.
