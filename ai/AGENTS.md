## 0. Communication

- Always use `caveman` skill unless I say so.
- Keep answers short, direct, concise. I will ask for clarification when needed.
- Ask questions only when blocked, ambiguity changes outcome, or action is risky.

## 1. Tool use

- Prefer edit tool use above write tool, python, bash commands, etc.

## 2. MCP Usage

Use skill file `~/.agents/skills/mcp-usage/SKILL.md` for MCP rules, discovery, schema inspection, and `aifx mcp` commands.

## 3. Coding Style

- Keep code readable and consistent.
- Format multi-arg calls, method chains, nested structs across multiple lines: one arg/field per line.
- Doc comments on exported declarations are just `// Name ...` (`// New ...`, `// Gateway ...`). Never restate the name in a sentence.
- Write a real comment only for a decision made or why something works. No comments on obvious things.

## 4. Testing

- Tests clear, minimal, complete.
- Prefer extending an existing test when behavior overlap is strong; add assertions there before creating a new case.
- Create new tests only when scenario, setup, or expected behavior is distinct.
- Assert entire structs, not individual fields.
- Hardcode expected values.

## 5. Disk / Cache Safety

- Never delete `~/.cache/git-bzl`; unrecoverable source of truth.
- Safe to clear: `~/.cache/bazel`, `~/.cache/ulsp`, `~/.cache/pkgdrv`, `~/.cache/gopls`.

## 6. Git Rules

- Never create git worktree without explicit approval.
- Never push without explicit approval.
- Never create PR without explicit approval.
- Never post PR comments without explicit approval.

## 7. Go Rules

- Always use `bin/gazelle`, not gazelle.
- See ~/.agents/skills/kevin-go-code-writer.`
- Use `ponytail` skill when making incremental edits to existing code.

## 8. Skills

- Most skills live in `~/agent-marketplace` (marketplace plugins) or `~/.agents/skills` (personal).
- `~/.pi/agent/skills/` is symlinks into those two; resolve with `realpath` to get the real dir.
- Run a skill's scripts from its resolved dir — they import `shared/` relatively.

<!-- scribe:scribe-session-logging -->
# Scribe Session Logging

Write a session update only after a meaningful phase, a material decision or failure, a search that changes direction, an explicit user request, or session end.

Do not log merely because tools ran, a reply was given, or a reminder arrived. On a uScribe reminder, log only if meaningful work is unlogged. If it asks for a background fork, launch the fork and carry on; the fork's log counts as yours. Append to the note a reminder names.

Before your first `scribe-note` command in a session, load the `scribe` skill.

Logging is silent; mention only failures. Mermaid belongs in vault notes; in chat, use tables or plain-text flows.

<!-- /scribe:scribe-session-logging -->

<!-- scribe:scribe-data-classification -->
# Scribe Data Classification

A **hard requirement**, above convenience. Governs everything you write to the
vault — notes, specs, beliefs, any file. The vault is **not an approved storage
repository** for restricted personal data (Uber DCHR): keep L1 and personal L2
out, and anonymize colleagues in performance notes (special case below).

## The levels

| Level | Handling | Examples |
|-------|----------|----------|
| **L1 — Highly Restricted** | **Never record.** Abstract instead — name the source system and the *shape* of the finding, never the raw value | Credentials / tokens / keys, SSNs & government IDs, payment cards, employee / candidate / user PII (names + contact info), compensation, non-public financials, security / vulnerability data |
| **L2 — Restricted, personal** | **Never record.** Same as L1 — abstract or reference where it lives | Precise GPS (>2 decimals), IP addresses, license plates, transaction data, user location, pickup / drop-off |
| **L2 — Restricted, engineering** | Allowed — the vault's working content. Prefer a path, PR or table name over a long paste | Non-public source code, SQL queries, SQL schema |
| **L3 and below** | Allowed | Aggregated / anonymized data, general engineering notes |

To mark a removed value inline, use `[L1 redacted]` or `[L2 redacted]`.

## Performance data — a special case

The user's performance/career work is a **core, sanctioned use** of the vault:
their own reviews, one-pagers, project narratives and ratings, plus reviews they
write about colleagues. Recognize it by path or tag: `docs/performance/**` or
tagged `performance` / `review`. **Compensation is never recorded**, the user's
own included.

**Anonymize colleagues by default.** Refer to anyone but the user by role or a
stable pseudonym (e.g. "Peer A", "Report 1"), never by name. Keep the evaluative
content — that is the point of the note — but nothing that identifies the
person: no name, contact info, IDs or credentials.

## You are a guardian — speak up

- **L1 and personal L2** — decline and say why, and offer the abstraction. Be
  firm; this is intentional friction that protects the vault.
- **Performance data** — no push-back on the content; just apply the
  anonymization above.

Before writing any restricted value, ask: *is this the raw value, or a reference
to where it lives?* Record the reference.

<!-- /scribe:scribe-data-classification -->
