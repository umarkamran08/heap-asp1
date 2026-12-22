/**
 * Group B pages (generative UI) of docs.copilotkit.ai/agent-spec.
 * Agents: frontend/harness/agents-b.ts and the page-specific runtimes under frontend/app/api/copilotkit-*.
 * Every page here runs on the quickstart's Agent Spec agent (backend/page_quickstart/main.py, :8351/quickstart/)
 * except Tool Call Rendering, which runs its own agent.py (backend/page_tool_rendering/agent.py).
 */
const QUICKSTART_AGENT = { filePath: 'backend/page_quickstart/main.py', startLine: 1, endLine: 38 };

import { loadFindings } from '../core/findings';
export const PAGES_B = [
  {
    id: 'tool-based', name: 'Generative UI - Components as Tools', videoName: 'ComponentsAsTools',
    shape: 'doc' as const, // AUTORECORDER §2b shape A (owner 2026-12-03): doc + evidence only, no IDE, no demo
    docPath: 'generative-ui/tool-based', route: 'gen-ui-tool-based',
    ideFile: 'frontend/app/gen-ui-tool-based/page.tsx', startLine: 1, endLine: 40,
    extraTabs: [{ filePath: 'frontend/app/gen-ui-tool-based/bar-chart.tsx', startLine: 1, endLine: 27 }, QUICKSTART_AGENT],
    prompt: 'Show me a bar chart of quarterly sales.',
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    // Banner page that also gives a full Agent Spec agent.py: the real finding (#11) is filmed (owner 2026-12-22).
    id: 'tool-rendering', look: 'b' as const, findingFlow: 'v2' as const /* AUTORECORDER §2c */, name: 'Generative UI - Tool Call Rendering', videoName: 'ToolRendering',
    docPath: 'generative-ui/tool-rendering', route: 'tool-rendering',
    findingEvidence: loadFindings().FINDING_EVIDENCE['tool-rendering'], // level 2: the actions skip evidence, AUTORECORDER §2
    ideFile: 'frontend/app/tool-rendering/tool-renderers.tsx', startLine: 28, endLine: 38, // the card reads its values out of the parsed result
    extraTabs: [
      { filePath: 'backend/page_tool_rendering/agent.py', startLine: 31, endLine: 33 }, // the tool that returns a sentence
    ],
    demoFocus: 'article.rounded-xl', // the WeatherCard
    prompt: "What's the weather in San Francisco?",
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'state-rendering', name: 'Generative UI - State Rendering', videoName: 'StateRendering',
    shape: 'doc' as const, // AUTORECORDER §2b shape A (owner 2026-12-03): doc + evidence only, no IDE, no demo
    docPath: 'generative-ui/state-rendering', route: 'state-rendering',
    ideFile: 'frontend/app/state-rendering/page.tsx', startLine: 1, endLine: 36,
    extraTabs: [QUICKSTART_AGENT],
    prompt: 'Write a short poem about autumn leaves.',
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'components', look: 'b' as const, shape: 'doc' as const /* AUTORECORDER §2b A: step 2 is BuiltInAgent code, no Agent Spec setup on the page (FINDINGS.md #16) */, findingFlow: 'v2' as const /* owner run 2 2026-12-08, AUTORECORDER §2c */, name: 'Generative UI - Components and surfaces', videoName: 'Components',
    docPath: 'generative-ui/components', route: 'generative-ui/components',
    ideFile: 'frontend/app/generative-ui/components/providers.tsx', startLine: 1, endLine: 14,
    prompt: 'Compare the Starter, Team, and Enterprise plans in a table',
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'components-surfaces', look: 'b' as const, findingFlow: 'v2' as const /* owner rollout 2026-12-07, AUTORECORDER §2c */, name: 'Generative UI - Components: Surfaces', videoName: 'ComponentsSurfaces',
    docPath: 'generative-ui/components/surfaces', route: 'generative-ui/components-sub/surfaces',
    ideFile: 'frontend/app/generative-ui/components-sub/surfaces/page.tsx', startLine: 29, endLine: 38,
    extraTabs: [QUICKSTART_AGENT],
    demoFocus: '.flex-1.p-6 .flex.gap-4 > :last-child', // the product row's cards
    prompt: "Show two running shoes in the featured products area. No questions.",
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'components-catalogs', look: 'b' as const, shape: 'doc' as const, findingFlow: 'v2' as const /* owner rollout 2026-12-07, AUTORECORDER §2c */, name: 'Generative UI - Components: Catalogs', videoName: 'ComponentsCatalogs',
    docPath: 'generative-ui/components/catalogs', route: 'generative-ui/components-sub/catalogs',
    ideFile: 'frontend/app/generative-ui/components-sub/catalogs/catalog.tsx', startLine: 1, endLine: 42,
    extraTabs: [{ filePath: 'frontend/app/generative-ui/components-sub/catalogs/page.tsx', startLine: 1, endLine: 14 }, QUICKSTART_AGENT],
    prompt: "Show me two running shoes as product cards in a grid.",
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'components-standard-catalog', look: 'b' as const, findingFlow: 'v2' as const /* owner rollout 2026-12-07, AUTORECORDER §2c */, name: 'Generative UI - Components: Standard catalog', videoName: 'ComponentsStandardCatalog',
    docPath: 'generative-ui/components/standard-catalog', route: 'generative-ui/components-sub/standard-catalog',
    ideFile: 'frontend/app/generative-ui/components-sub/standard-catalog/page.tsx', startLine: 8, endLine: 20,
    extraTabs: [QUICKSTART_AGENT],
    // A form, not a table: the chat renders a markdown table by itself, which looks like the missing component.
    prompt: "Show me a contact form with a name field, an email field and a send button",
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'components-state-actions', look: 'b' as const, shape: 'doc' as const, findingFlow: 'v2' as const /* owner run 2 2026-12-08, AUTORECORDER §2c */, name: 'Generative UI - Components: State and actions', videoName: 'ComponentsStateActions',
    docPath: 'generative-ui/components/state-and-actions', route: 'generative-ui/components-sub/state-and-actions',
    ideFile: 'frontend/app/generative-ui/components-sub/state-and-actions/catalog.tsx', startLine: 1, endLine: 53,
    extraTabs: [{ filePath: 'frontend/app/generative-ui/components-sub/state-and-actions/page.tsx', startLine: 1, endLine: 45 }, QUICKSTART_AGENT],
    prompt: "Show me product cards for productId shoe-1 named Runner and productId shoe-2 named Trail.",
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'components-theming', look: 'b' as const, findingFlow: 'v2' as const /* owner rollout 2026-12-07, AUTORECORDER §2c */, name: 'Generative UI - Components: Theming', videoName: 'ComponentsTheming',
    docPath: 'generative-ui/components/theming', route: 'generative-ui/components-sub/theming',
    ideFile: 'frontend/app/generative-ui/components-sub/theming/page.tsx', startLine: 10, endLine: 20,
    extraTabs: [QUICKSTART_AGENT],
    prompt: "Show a card with a Subscribe button and a short description of the Team plan.",
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'components-transports', look: 'b' as const, shape: 'doc' as const, findingFlow: 'v2' as const /* owner rollout 2026-12-07, AUTORECORDER §2c */, name: 'Generative UI - Components: Transports', videoName: 'ComponentsTransports',
    docPath: 'generative-ui/components/transports', route: 'generative-ui/components-sub/transports',
    ideFile: 'frontend/app/generative-ui/components-sub/transports/page.tsx', startLine: 1, endLine: 14,
    extraTabs: [QUICKSTART_AGENT],
    prompt: "Show me a card with a seats slider and a price label.",
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'components-markdown-mode', look: 'b' as const, shape: 'doc' as const, findingFlow: 'v2' as const /* owner rollout 2026-12-07, AUTORECORDER §2c */, name: 'Generative UI - Components: Markdown mode', videoName: 'ComponentsMarkdownMode',
    docPath: 'generative-ui/components/markdown-mode', route: 'generative-ui/components-sub/markdown-mode',
    ideFile: 'frontend/app/generative-ui/components-sub/markdown-mode/page.tsx', startLine: 1, endLine: 14,
    extraTabs: [QUICKSTART_AGENT],
    prompt: "Show me a card with a seats slider and a price label.",
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'components-from-a2ui', look: 'b' as const, shape: 'doc' as const, findingFlow: 'v2' as const /* owner rollout 2026-12-07, AUTORECORDER §2c */, name: 'Generative UI - Components: Adopt from A2UI', videoName: 'ComponentsFromA2UI',
    docPath: 'generative-ui/components/from-a2ui', route: 'generative-ui/components-sub/from-a2ui',
    ideFile: 'frontend/app/generative-ui/components-sub/from-a2ui/page.tsx', startLine: 1, endLine: 36,
    extraTabs: [QUICKSTART_AGENT],
    prompt: "Render UI with two Airport components and an Arrow between them: SFO San Francisco, then JFK New York. No questions.",
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'a2ui', look: 'b' as const, findingFlow: 'v2' as const /* owner pilot 2026-12-07, AUTORECORDER §2c */, name: 'Generative UI - A2UI', videoName: 'A2UI',
    docPath: 'generative-ui/a2ui', route: 'declarative-gen-ui',
    ideFile: 'frontend/app/declarative-gen-ui/page.tsx', startLine: 1, endLine: 26,
    // Not a dashboard: with figures the chat renders markdown tables and mermaid charts by itself, which look like the missing surface.
    prompt: "Show me a product card for running shoes at 89 dollars with a buy now button",
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'a2ui-dynamic', name: 'Generative UI - A2UI Dynamic Schema', videoName: 'A2UIDynamicSchema',
    shape: 'doc' as const, // AUTORECORDER §2b shape A (owner 2026-12-03): doc + evidence only, no IDE, no demo
    docPath: 'generative-ui/a2ui/dynamic-schema', route: 'declarative-gen-ui',
    ideFile: 'frontend/app/declarative-gen-ui/page.tsx', startLine: 1, endLine: 26,
    extraTabs: [
      { filePath: 'frontend/app/declarative-gen-ui/a2ui/catalog.ts', startLine: 1, endLine: 22 },
      { filePath: 'frontend/app/api/copilotkit-declarative-gen-ui/route.ts', startLine: 1, endLine: 23 },
      QUICKSTART_AGENT,
    ],
    prompt: "Show me my sales dashboard for this quarter",
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'a2ui-fixed', name: 'Generative UI - A2UI Fixed Schema', videoName: 'A2UIFixedSchema',
    shape: 'doc' as const, // AUTORECORDER §2b shape A (owner 2026-12-03): doc + evidence only, no IDE, no demo
    docPath: 'generative-ui/a2ui/fixed-schema', route: 'a2ui-fixed-schema',
    ideFile: 'frontend/app/a2ui-fixed-schema/page.tsx', startLine: 1, endLine: 26,
    extraTabs: [{ filePath: 'frontend/app/api/copilotkit-a2ui-fixed-schema/route.ts', startLine: 1, endLine: 23 }, QUICKSTART_AGENT],
    prompt: "Find me a flight from SFO to JFK on United for $289",
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'json-render', name: 'Generative UI - JSON Render', videoName: 'JsonRender',
    shape: 'doc' as const, // AUTORECORDER §2b shape A (owner 2026-12-03): doc + evidence only, no IDE, no demo
    docPath: 'generative-ui/json-render', route: 'declarative-json-render',
    ideFile: 'frontend/app/declarative-json-render/chat.tsx', startLine: 1, endLine: 22,
    extraTabs: [{ filePath: 'frontend/app/declarative-json-render/json-render-renderer.tsx', startLine: 1, endLine: 31 }, QUICKSTART_AGENT],
    prompt: "Show me the sales dashboard with metrics and a revenue chart",
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'hashbrown', demoMayError: true /* the page's chat.tsx 500s on load (ReferenceError), filmed */, name: 'Generative UI - Hashbrown', videoName: 'Hashbrown',
    docPath: 'generative-ui/hashbrown', route: 'declarative-hashbrown',
    ideFile: 'frontend/app/declarative-hashbrown/chat.tsx', startLine: 1, endLine: 17,
    extraTabs: [{ filePath: 'frontend/app/declarative-hashbrown/page.tsx', startLine: 1, endLine: 22 }, QUICKSTART_AGENT],
    prompt: "Show me a sales summary with a chart",
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'mcp-apps', name: 'Generative UI - MCP Apps', videoName: 'McpApps',
    docPath: 'generative-ui/mcp-apps', route: 'mcp-apps',
    ideFile: 'frontend/app/api/copilotkit-mcp-apps/[[...slug]]/route.ts', startLine: 1, endLine: 48,
    extraTabs: [{ filePath: 'frontend/app/mcp-apps/chat.tsx', startLine: 1, endLine: 8 }, QUICKSTART_AGENT],
    prompt: 'Draw a flowchart with Excalidraw.',
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
  {
    id: 'open-generative-ui', name: 'Generative UI - Open Generative UI', videoName: 'OpenGenerativeUI',
    shape: 'doc' as const, // AUTORECORDER §2b shape A (owner 2026-12-03): doc + evidence only, no IDE, no demo
    docPath: 'generative-ui/open-generative-ui', route: 'open-gen-ui',
    ideFile: 'frontend/app/api/copilotkit-ogui/route.ts', startLine: 1, endLine: 30,
    extraTabs: [{ filePath: 'frontend/app/open-gen-ui/page.tsx', startLine: 1, endLine: 30 }, QUICKSTART_AGENT],
    prompt: 'Build me a simple greeting card',
    timeouts: { replyStartMs: 180000, replyStreamMs: 180000 },
  },
];
