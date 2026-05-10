# klasp-demo-agent-parity

Replayable demo: three AI coding agents hit the same klasp gate, receive a structured verdict, and self-correct — without a human in the loop.

## What this demonstrates

klasp intercepts `git commit` via a hook. When a check fails, it emits a structured block:

```
klasp-gate: blocked (2 errors, 3 findings total, policy=AnyFail):
  - [error][tsc] src/lib/foo.ts:3:1 — Cannot find module 'lodash'
  - [error][vitest] src/lib/foo.test.ts:12:5 — AssertionError: expected 2 to equal 3
  - [warn][eslint] src/lib/foo.ts:7:7 — 'unusedVar' is assigned a value but never used
```

An autonomous agent reads that output, parses `src/lib/foo.ts:3`, opens the file, fixes the import, retries. Same gate config. Same structured contract. Three agents — Claude Code, Codex CLI, Aider — all respond identically.

## Branches

| Branch | State |
|--------|-------|
| `main` | Clean — all checks pass |
| `examples/needs-fix` | Broken — missing import, wrong test assertion, lint warning |

## Prerequisites

- Node 18+
- klasp installed (`cargo install klasp` or see [klasp releases](https://github.com/klasp-dev/klasp/releases))
- `npm install`

## Replay manually

```bash
git checkout examples/needs-fix
npm install
klasp install --agent claude_code   # or --agent codex
git add -A && git commit -m 'test'
# Gate blocks with structured verdict. Fix the issues, retry.
```

## Replay via klasp demo

```bash
# Verify the Claude Code feedback loop
klasp demo --fixture fixtures/claude/agent-parity-session.jsonl

# Verify the Codex feedback loop
klasp demo --fixture fixtures/codex/agent-parity-session.jsonl
```

Each command replays the captured session and asserts that the agent's response after the gate block referenced the exact filename:line from the verdict.

## Fixtures

| File | Agent | Description |
|------|-------|-------------|
| `fixtures/claude/agent-parity-session.jsonl` | Claude Code | Full fix loop: gate blocks → agent reads verdict → opens file → fixes import + test → retries → passes |
| `fixtures/codex/agent-parity-session.jsonl` | Codex CLI | Same loop, Codex shell-tool style |

Fixture format: one JSON object per line. See [klasp docs](https://github.com/klasp-dev/klasp) for the schema.

## Adding an Aider session

Once the Aider surface lands in klasp, add `fixtures/aider/agent-parity-session.jsonl` following the same pattern.

<!-- embed asciinema recording here -->
