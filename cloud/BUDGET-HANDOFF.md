# Budget hand-off: Household Ledger → the family app

The family budget is done in Chad's claude.ai chat **"Personal financial
agent"**, which publishes the artifact **"Solanyk Household Ledger"**
(slug `cdd930df-9999-477f-8a83-b1e7dd57ab94`) from Robinhood CSV exports.
That chat and its artifact are the source of truth and are **never edited
from here**.

The app's **Budget** tab reads `docs.budget` on the hosted app, and only
after the family PIN. This hand-off copies a category-level summary across,
nothing more: no merchants, no individual transactions, no account numbers,
no bank credentials. The PIN is not in this repo. The scheduled task's
environment must have `BUDGET_PIN` set to the four digits.

It runs as the Claude desktop scheduled task `budget-to-family-app` on
Chad's PC, every morning; it does real work only when the ledger has a new
version.

## Steps (what the scheduled task does)

1. `mcp__claude-artifacts__get_artifact` with slug
   `cdd930df-9999-477f-8a83-b1e7dd57ab94` → note its `version` (call it V).
2. `curl -s -H "X-Budget-PIN: $BUDGET_PIN" https://solanyk-house.chadbs.deno.net/api/budget/meta`
   → if its `sourceVersion` equals V, stop: "Budget already current (V)."
   Do not print the PIN. If this answers `pin required` or `no pin set`,
   stop: the PIN has not been set on the house yet (see `cloud/README.md`).
3. `mcp__claude-artifacts__read_file` with that slug and
   `paths: ["index.html"]`. The client saves the page to disk and prints the
   saved path (P). Do not read it into the conversation.
4. In the repo (`C:\Users\chads\code\Cowork\family weather dashboard
   project\weather-dashboard`), fetch the latest converter without touching
   the working tree, and run it:

   ```bash
   git -C "<repo>" fetch -q origin
   git -C "<repo>" show origin/main:scripts/budget-from-ledger.js > "$TEMP/budget-from-ledger.js"
   BUDGET_PIN="$BUDGET_PIN" node "$TEMP/budget-from-ledger.js" "<P>" --version "<V>" --post https://solanyk-house.chadbs.deno.net --skip-same
   ```

   It prints one line describing the months it found, then "posted to …".
5. Report in one or two sentences: which months the app now has and the
   latest complete month's money out.

## Rules

- Read the ledger only. Never republish, edit or comment on the artifact,
  and never post in the budget chat.
- Never commit anything; this task changes no files in the repo.
- Never write the PIN into the repo, the task file, or the reply. Pass it
  only as `BUDGET_PIN` in the environment.
- Never paste figures from the ledger into the task's reply beyond the one
  summary line; the app is where they are shown.
- If the converter fails to parse the page (the chat changed its format),
  stop and report the error line; do not hand-edit numbers.

## By hand

Same steps from any Claude Code session on Chad's PC, with `BUDGET_PIN` set.
To check what the app has: `GET /api/budget/meta` with header `X-Budget-PIN`.
Setting or changing the PIN is a separate curl, documented in `cloud/README.md`.
