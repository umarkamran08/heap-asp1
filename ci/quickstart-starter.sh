#!/usr/bin/env bash
# CI only (HARNESS): prepares the Quickstart "Start from scratch" clip (page quickstart-starter, a normal
# working clip: doc -> IDE -> `pnpm dev` boot -> the starter app answering; owner 2026-12-07).
# Off camera, this script runs the doc's own commands up to `pnpm dev`, verbatim, in qa-scratch/quickstart-starter:
#   git clone https://github.com/CopilotKit/with-agent-spec.git; cd with-agent-spec; pnpm install
# and what the reader does around them:
#   1. pnpm, which the doc runs but never says to install (prerequisites list Node.js and Python only).
#   2. The doc's earlier step: sparse-clone ag-ui next to the starter (its agent/pyproject.toml points at
#      ../../ag-ui/integrations/agent-spec/python). The doc's `uv sync --extra ...` there is skipped: the
#      starter's own postinstall (`uv sync` in agent/) builds that package.
#   3. The doc's "Configure your environment" step and what `npx copilotkit@latest project select` writes
#      (interactive, skipped), as .env files from the job's secrets, never printed. Ports (QA-RULES §4, never
#      3000/8000): the starter's UI and agent both read PORT, so the agent gets the starter README's override
#      (PORT in agent/.env) and the UI the route's AGENT_URL; the UI has no override of its own, so
#      `--port 3353` is added to dev:ui.
# The recorder then runs the doc's `pnpm dev` itself (devServer in config/pages.config.ts), films its boot and
# opens the doc's "Navigate to localhost:3000" step on 3353. Output goes to ci-logs/quickstart-starter-probe.log.
set -u
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
S="$ROOT/qa-scratch/quickstart-starter"
W="$S/with-agent-spec"
UI_PORT=3353
AGENT_PORT=8352
mkdir -p "$S" "$ROOT/ci-logs"
LOG="$ROOT/ci-logs/quickstart-starter-probe.log"

command -v pnpm >/dev/null 2>&1 || npm install -g pnpm >/dev/null 2>&1 || echo "::warning::pnpm install failed"
echo "pnpm $(pnpm --version 2>/dev/null || echo missing)" > "$LOG"

if [ ! -d "$S/ag-ui" ]; then
  (cd "$S" && git clone --depth 1 --filter=blob:none --sparse https://github.com/ag-ui-protocol/ag-ui.git \
     && cd ag-ui && git sparse-checkout set integrations/agent-spec/python) >> "$LOG" 2>&1 \
    || echo "::warning::ag-ui sparse clone failed"
fi

[ -d "$W" ] || (cd "$S" && git clone https://github.com/CopilotKit/with-agent-spec.git) >> "$LOG" 2>&1 \
  || { echo "::warning::with-agent-spec clone failed"; exit 0; }

{
  printf 'CPK_INTELLIGENCE_API_KEY=%s\n' "${CPK_INTELLIGENCE_API_KEY:-}"
  printf 'AGENT_URL=http://localhost:%s/\n' "$AGENT_PORT"
} > "$W/.env"
{
  printf 'OPENAI_API_KEY=%s\n' "${OPENAI_API_KEY:-}"
  printf 'OPENAI_MODEL=gpt-6-luna\n'
  printf 'PORT=%s\n' "$AGENT_PORT"
} > "$W/agent/.env"
sed -i "s#\"dev:ui\": \"next dev --turbopack\"#\"dev:ui\": \"next dev --turbopack --port $UI_PORT\"#" "$W/package.json"
echo "$(date -u +%T) env files written, dev:ui: $(grep -o '"dev:ui": "[^"]*"' "$W/package.json")" >> "$LOG"

(cd "$W" && timeout 900 pnpm install) >> "$LOG" 2>&1 || echo "::warning::starter pnpm install failed (see ci-logs/quickstart-starter-probe.log)"
echo "$(date -u +%T) pnpm install done" >> "$LOG"
exit 0
