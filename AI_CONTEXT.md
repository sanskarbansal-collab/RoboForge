# Project context

RoboForge is a working name for a free browser lab. School and college learners should be able to explain a failed robot run by matching a sensor reading to a motor command.

## Current task
Start with [progress](docs/PROGRESS.md) and [F01–F05](docs/REQUIREMENTS.md). Check the proposed stopping lesson for contradictions. After the foundation snapshot, the first engineering task is the [D03](docs/DECISIONS.md) trial with two compiled sketches, synthetic echoes and measured motor outputs. Report evidence before expanding the editor.

## Limits and open questions
- Settled under D01 • Free student pilot and a one-month time budget. Git and Markdown for the foundation.
- Proposed under D02–D05 • One kit, one stopping exercise, browser replay, optional local saves and adjustable motor profiles. No application stack has been approved or installed for this project. Read the [comparison](docs/TECH_STACK.md).
- Unknown • Can the proposed board model deliver accurate echo timing? Do students struggle more with wiring or interpreting motion? What hardware is available in the first lab?
- Deferred • General CAD, AI generation, arbitrary electrical simulation, accounts and collaboration. Check the [roadmap](docs/ROADMAP.md) before changing scope.

## Review prompt for a fresh session
Read the requirements, architecture and progress. Trace F03 and F04 through a valid echo and a timeout. Identify any missing evidence or conflict with D03. Return a short review with file references. Do not edit files during this review.

Follow [AGENTS.md](AGENTS.md). Refresh this handover when the task changes.
