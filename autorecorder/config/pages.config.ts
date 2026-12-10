/**
 * One entry per tested doc page of https://docs.copilotkit.ai/agent-spec, in the order
 * the clips are numbered. docUrl, demoUrl and the filename are derived from project.config.ts.
 *
 * Every demo route is served from the root of the app (demoSuffix is ''), because this harness
 * puts each doc page on its own route rather than a `/demo-chat` sub-page.
 *
 * Pages with nothing to run (Headless Interrupts, Sub-agents, Headless UI: no code for Agent Spec) are
 * in SKIP_RECORDING. The quickstart's starter path boots the cloned starter as its own dev server.
 *
 * Not registered: Intelligence, Backend and Deploy pages (QA-RULES §9).
 */
import { definePages } from '../core/types';
import { PAGES_A } from './pages-a';
import { PAGES_B } from './pages-b';
import { PAGES_C } from './pages-c';

/** Registered but not recorded, with the reason printed on every run. */
export const SKIP_RECORDING: Record<string, string> = {
  'headless-interrupts': 'N/A: the page prints no code for Agent Spec ("Not available for agent-spec yet"), and Agent Spec has no interrupts.',
  subagents: 'N/A: the page prints no code for Agent Spec ("Not available for agent-spec yet").',
  // Owner 2026-12-07: N/A like subagents; the clip only worked through the harness-added headless-simple route.
  'headless-ui': 'N/A: the page prints no code for Agent Spec ("Not available for agent-spec yet").',
  // Owner 2026-12-10: the page opens with "Not available for agent-spec yet": N/A in the report, no clip.
  'prebuilt-chat': 'N/A: the page says "Not available for agent-spec yet".',
  'prebuilt-sidebar': 'N/A: the page says "Not available for agent-spec yet".',
  'prebuilt-popup': 'N/A: the page says "Not available for agent-spec yet".',
  voice: 'N/A: the page says "Not available for agent-spec yet".',
  'reasoning-messages': 'N/A: the page says "Not available for agent-spec yet".',
  reasoning: 'N/A: the page says "Not available for agent-spec yet".',
  'frontend-tools': 'N/A: the page says "Not available for agent-spec yet".',
  'tool-based': 'N/A: the page says "Not available for agent-spec yet".',
  'tool-rendering': 'N/A: the page says "Not available for agent-spec yet".',
  'state-rendering': 'N/A: the page says "Not available for agent-spec yet".',
  'a2ui-dynamic': 'N/A: the page says "Not available for agent-spec yet".',
  'a2ui-fixed': 'N/A: the page says "Not available for agent-spec yet".',
  'json-render': 'N/A: the page says "Not available for agent-spec yet".',
  hashbrown: 'N/A: the page says "Not available for agent-spec yet".',
  'mcp-apps': 'N/A: the page says "Not available for agent-spec yet".',
  'open-generative-ui': 'N/A: the page says "Not available for agent-spec yet".',
  'shared-state': 'N/A: the page says "Not available for agent-spec yet".',
  'state-streaming': 'N/A: the page says "Not available for agent-spec yet".',
  'agent-readonly': 'N/A: the page says "Not available for agent-spec yet".',
  'use-interrupt': 'N/A: the page says "Not available for agent-spec yet".',
};

export const PAGES = definePages([
  {
    // Quickstart, "Use an existing agent" path (the harness base).
    id: 'quickstart', name: 'Quickstart', videoName: 'Quickstart',
    docPath: 'quickstart', route: '',
    ideFile: 'backend/page_quickstart/main.py', startLine: 1, endLine: 38,
    extraTabs: [
      { filePath: 'frontend/app/api/copilotkit/[[...slug]]/route.ts', startLine: 1, endLine: 36 },
      { filePath: 'frontend/app/providers.tsx', startLine: 1, endLine: 11 },
      { filePath: 'frontend/app/layout.tsx', startLine: 1, endLine: 16 },
      { filePath: 'frontend/app/page.tsx', startLine: 1, endLine: 11 },
    ],
    prompt: 'Can you tell me a joke?',
  },
  {
    // Quickstart, "Start from scratch" path: the with-agent-spec starter, a normal working clip (owner
    // 2026-12-07): doc, the starter's page.tsx, the doc's `pnpm dev` booting, then the app answering.
    // Off camera (CI only, ci/quickstart-starter.sh): the doc's `git clone` + `pnpm install`, the ag-ui
    // sibling clone and the .env files; `npx copilotkit@latest project select` is interactive and skipped
    // (HARNESS: keys come from the job env). Ports (QA-RULES §4): the agent's override is `PORT` in
    // agent/.env (starter README) + `AGENT_URL` for the UI; the UI has none, so dev:ui gets `--port 3353` (HARNESS).
    id: 'quickstart-starter', name: 'Quickstart - Start from scratch', videoName: 'QuickstartStarter',
    docPath: 'quickstart', route: '',
    ideFile: 'qa-scratch/quickstart-starter/with-agent-spec/src/app/page.tsx', startLine: 595, endLine: 635,
    generated: true, // cloned by ci/quickstart-starter.sh
    prompt: 'Can you tell me a joke?',
    devServer: {
      cwd: 'qa-scratch/quickstart-starter/with-agent-spec',
      command: 'pnpm',
      args: ['dev'],
      originUrl: 'http://localhost:3353',
      readyPattern: /Ready in/,
      readyTimeoutMs: 300_000,
      warmTimeoutMs: 180_000,
      settleMs: 3000,
    },
  },
  ...PAGES_A,
  ...PAGES_B,
  ...PAGES_C,
]);
