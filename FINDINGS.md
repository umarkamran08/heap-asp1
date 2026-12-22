# FINDINGS: Agent Spec, React

Open doc defects on the React section of the Agent Spec docs. Built 2026-12-02 without a local probe (owner): statuses are anchored on the QA team's testing doc, the rest come from the doc and the published adapter source (`ag-ui-agent-spec` 0.2.0) plus direct AG-UI calls to the page agents; every entry is to be confirmed by the first CI run.

Stack: @copilotkit/react-core 1.93.1, @copilotkit/react-ui 1.93.1, @copilotkit/runtime 1.93.1, @ag-ui/client 1.0.6 (npm latest; the quickstart pins 1.0.5), next 16.4.6, react 19.3.0 · ag-ui-agent-spec 0.2.0, pyagentspec 26.3.1, langgraph 1.2.25, wayflowcore 26.1.2 (backend/uv.lock) (CI run 2026-12-21) · Python 3.14 local / 3.13 CI, Node 26.7.0, npm 11 · Windows 11 Pro · docs https://docs.copilotkit.ai/agent-spec, snapshot 2026-12-02

Adapter facts used below (`ag_ui_agentspec` 0.2.0): `AgentSpecAgent.run` hands the runtime only `input_data.messages` and `thread_id` (`runtimes/langgraph_runner.py` `prepare_langgraph_agent_inputs`, `runtimes/wayflow_runner.py` `prepare_wayflow_agent_input`); `RunAgentInput.tools`, `context` and `state` are never read. The event exporter emits only RUN_STARTED/FINISHED, STEP_*, TEXT_MESSAGE_CHUNK, TOOL_CALL_CHUNK and TOOL_CALL_RESULT (no STATE_*, no REASONING_*). `message_content.py` `content_to_text` drops every non-text part "because neither runtime can take it". There is no interrupt support.

### [Quickstart](https://docs.copilotkit.ai/agent-spec/quickstart)

**Minor notes**
- #1 Start from scratch (the with-agent-spec starter): `git clone`, `pnpm install`, `pnpm dev` work as written on Linux/macOS (CI 47335931399: install finishes with an ERR_PNPM_IGNORED_BUILDS warning for @scarf/scarf and sharp, both servers start, the agent replies). On Windows `pnpm install` fails: the postinstall `./scripts/setup-agent.sh` is bash-only (`'.' is not recognized as an internal or external command`), and after working around it the page 500s (`Module not found: Can't resolve '@radix-ui/react-dismissable-layer'`). The starter pins old preview packages (`@copilotkit/*` `0.0.0-mme-ag-ui-0-0-46-20260227141603`, `@ag-ui/*` `^0.0.46`, `next` `16.0.10`), and the UI and agent read one `PORT` variable (harness adds `--port`).
- #2 Prerequisites say "Python 3.10 to 3.13"; the LangGraph and WayFlow pages say "Python 3.10 to 3.14". The "Use an existing agent" path itself works as written (main.py in the cloned adapter, `uv run main.py`, checked 2026-12-02 on a spare port).

### [Frontend Tools](https://docs.copilotkit.ai/agent-spec/frontend-tools) · [Components as Tools](https://docs.copilotkit.ai/agent-spec/generative-ui/tool-based) · [A2UI](https://docs.copilotkit.ai/agent-spec/generative-ui/a2ui) · [Dynamic Schema A2UI](https://docs.copilotkit.ai/agent-spec/generative-ui/a2ui/dynamic-schema) · [Components and surfaces](https://docs.copilotkit.ai/agent-spec/generative-ui/components) (and its 8 sub-pages) · [MCP Apps](https://docs.copilotkit.ai/agent-spec/generative-ui/mcp-apps) · [Open Generative UI](https://docs.copilotkit.ai/agent-spec/generative-ui/open-generative-ui)

**Dev blockers**

**#4 Tools registered in the browser or injected by the runtime never reach the Agent Spec agent.**
- **Doc:** Frontend Tools: "The agent can then call it like any other tool and your frontend runs it in the browser." A2UI: "it enables A2UI and it injects the A2UI tool into your agent." Components and surfaces: "Your agent must pass the run's tools and context to its model". Frontend Tools and Components as Tools never say to declare the tool as an Agent Spec `ClientTool` (only HITL Overview and the LangGraph / WayFlow pages mention `ClientTool`; that path is untested here). Most pages carry "Not available for agent-spec yet" with the main snippet empty (Components as Tools "Pass the schema and your component to useComponent:", Dynamic Schema definitions / renderers / catalog / provider, MCP Apps "Add your MCP server to mcpApps.servers on CopilotRuntime:", Open Generative UI runtime and page); the frontend code for those steps is only on the linked Built-in Agent page, so the failure is the backend. Components and surfaces' Markdown mode adds no `render_ui` tool: it needs the run's context entries in the agent's prompt, and those never reach the Agent Spec agent either (#9).
- **Result:** the agent replies in text; no tool is called, nothing renders. Observed 2026-12-02: a run to the quickstart agent with a `change_background` entry in `tools`, asked to use it or "say exactly NO TOOL", answered "NO TOOL" (the adapter never reads `RunAgentInput.tools`); with a `ClientTool` on the docs' model, the 400 of #3 applies. Already reported by the QA team on every page here except A2UI (no team row).

### [Reasoning](https://docs.copilotkit.ai/agent-spec/generative-ui/reasoning) · [Reasoning Messages](https://docs.copilotkit.ai/agent-spec/custom-look-and-feel/reasoning-messages)

**Dev blockers**

**#6 No reasoning card: the Agent Spec adapter emits no reasoning events.**
- **Doc:** "when a `REASONING_MESSAGE_*` event arrives from the agent, the chat renders it inline". Reasoning: "Not available for agent-spec yet", its `page.tsx` / `reasoning-block.tsx` tabs are empty (that code is only on the linked Built-in Agent page; the failure is the adapter).
- **Result (expected):** only the final answer, no "Thinking…" card. Already reported by the QA team.

### [Multimodal Attachments](https://docs.copilotkit.ai/agent-spec/multimodal-attachments)

**Dev blockers**

**#7 Attached files never reach the Agent Spec agent.**
- **Doc:** "attach files (images, PDFs, audio, video) that the AI can see and respond to". No Agent Spec note.
- **Result (expected):** the file uploads; the agent answers as if there were no attachment (`content_to_text`: "Every other part ... is skipped with a warning"). Already reported by the QA team.

### [Shared State](https://docs.copilotkit.ai/agent-spec/shared-state) · [State Rendering](https://docs.copilotkit.ai/agent-spec/generative-ui/state-rendering) · [State Streaming](https://docs.copilotkit.ai/agent-spec/shared-state/streaming)

**Dev blockers**

**#8 Shared-state pages with no Agent Spec code; Agent Spec has no shared state.**
- **Doc:** State Rendering and Shared State: "It has no shared-state sync, so the `useAgent` state patterns on this page are not available for Agent Spec." State Streaming prints no code ("Not available for agent-spec yet"); State Rendering step 3 ("Subscribe to the agent state ...") prints no code.
- **Result (expected):** the state UI stays empty. Already reported by the QA team ("Missing Code").

### [Render agent state in your app](https://docs.copilotkit.ai/agent-spec/shared-state/rendering-in-app)

**Dev blockers**

**#25 The agent never changes the canvas: the page has no Agent Spec code for writing state.**
- **Doc:** "Every time the agent mutates its state, whether from a tool call, node transition, or streamed update, `useAgent` re-renders this component with the new values." Try it: "Ask the agent to add a task called "Write the launch post". A new item appears in the canvas list." The page has only the frontend code and never says that Agent Spec has no shared state; only the Shared State page does (#8).
- **Result:** the canvas shows its two starting items; after the prompt it still shows the same two, no new item (CI runs 50748721112, 51010932518 and 51028490907, 2026-12-21 and 2026-12-22). The agent's reply differs per run: once it said the task was added, once that it can't add tasks from here. The quickstart agent has no tool or state to change the list with. Recorded with `agent="my_agent"` on the provider (#23).

### [Agent Read-Only Context](https://docs.copilotkit.ai/agent-spec/shared-state/agent-readonly)

**Dev blockers**

**#9 No code for Agent Spec, and `useAgentContext` values never reach the agent.**
- **Doc:** "Not available for agent-spec yet"; the page prints no code.
- **Result:** the agent knows nothing from the context. Observed 2026-12-02: a run with `context` = the user's name, asked "What is my name? If you do not know, say exactly UNKNOWN.", answered "UNKNOWN" (the adapter never reads `RunAgentInput.context`). Already reported by the QA team.

### [Pausing the Agent for Input](https://docs.copilotkit.ai/agent-spec/human-in-the-loop/useInterrupt)

**Dev blockers**

**#10 `useInterrupt` documented for a framework with no interrupts.**
- **Doc:** "Not available for agent-spec yet"; HITL Overview: "Agent Spec agents have no interrupts, so `useInterrupt` does not apply."
- **Result (expected):** no approval card ever shows. Already reported by the QA team ("Missing Code").

### [Tool Call Rendering](https://docs.copilotkit.ai/agent-spec/generative-ui/tool-rendering)

**Dev blockers**

**#11 `get_weather` returns a plain string; the renderer parses JSON.**
- **Doc:** the page opens with "Not available for agent-spec yet", but it also has an Agent Spec section, "Give your Agent Spec agent a tool to call", with a full `agent.py`. That code and the page's renderer don't fit together: `return f"The weather in {location} is sunny."` (agent.py) vs `parseJsonResult<WeatherResult>(result)` and `temperature={parsed.temperature}` (tool-renderers.tsx); "The `WeatherCard` renders with the temperature from `result`."
- **Result:** with the agent on gpt-4o-mini (#3), `get_weather` runs and the card renders, but Conditions, Temperature, Humidity and Wind all show "--" (CI run 47102806690, 2026-12-03; live page and harness code re-checked 2026-12-22, unchanged). `JSON.parse` fails on the sentence, `parseJsonResult` returns `{}`, and the card falls back to "--"; only the heading (the city, from `parameters`) is filled. From 2026-12-10 to 2026-12-21 the page was reported only as "not available", without a clip; since 2026-12-22 this finding is reported and filmed again (owner). The default and custom catch-all samples are "Not available for agent-spec yet". Already reported by the QA team (with the 400).

### [Hashbrown](https://docs.copilotkit.ai/agent-spec/generative-ui/hashbrown)

**Dev blockers**

**#12 `HashBrownRenderMessage` is never defined or imported.**
- **Doc:** "Register `HashBrownRenderMessage` in the `assistantMessage` slot of `CopilotChat`:"; step 1 ("Wrap the chat in HashBrownDashboard") prints no code.
- **Error:** `ReferenceError: HashBrownRenderMessage is not defined` (QA team). Already reported.

### [JSON Render](https://docs.copilotkit.ai/agent-spec/generative-ui/json-render) · [Hashbrown](https://docs.copilotkit.ai/agent-spec/generative-ui/hashbrown)

**Dev blockers**

**#13 The catalog / renderer files are never printed and no Agent Spec agent emits the spec.**
- **Doc:** JSON Render: "Copy catalog.ts and registry.tsx" (neither is printed); both pages: "Not available for agent-spec yet"; the Backend section shows only an example output.
- **Result (expected):** a plain text reply, no dashboard. Already reported by the QA team ("Missing Code").

### [Governed Action Approval UI](https://docs.copilotkit.ai/agent-spec/human-in-the-loop/governed-actions)

**Dev blockers**

**#14 The interrupt code is a LangChain Python agent; no Agent Spec agent code is given.**
- **Doc:** "In a LangChain Python agent, the tool calls interrupt() with the action and checks the resume value:" (said "LangGraph" until the 2026-12-04 doc rename) followed by a `langgraph.types.interrupt` agent. The page's other path (`useHumanInTheLoop`, `approve_governed_action`) gives the frontend only: no Agent Spec agent and no word on declaring the tool as a `ClientTool`. HITL Overview: "Agent Spec agents have no interrupts".
- **Result:** the interrupt path can't be followed on Agent Spec. Doc-only clip: neither path was run, so no demo result is claimed. Already reported by the QA team.

### [WebMCP](https://docs.copilotkit.ai/agent-spec/webmcp)

**Dev blockers**

**#15 The Agent Spec agent never gets the `searchOrders` tool; `searchOrders` is also never defined.**
- **Doc:** "Your agent calls the tool as before." The tool goes out in `RunAgentInput.tools`, which the Agent Spec adapter never reads (#4); the page doesn't say so. Secondary: `const orders = await searchOrders(status);` with no definition or import on the page (harness stub). The `DeleteOrder.tsx` snippet added on 2026-12-04 ("Keep one tool private") calls an undefined `deleteOrder` the same way (harness stub).
- **Result:** asked "which of my orders are shipped", our own Agent Spec agent answers that it can't see the orders and never calls `searchOrders` (CI run 50748721112, 2026-12-21). Only this own-agent path was shown; the page's browser-agent path (`document.modelContext`, Chrome's Model Context Tool Inspector) was not tested. Already reported by the QA team ("Search Orders Missing").

### [Components and surfaces](https://docs.copilotkit.ai/agent-spec/generative-ui/components)

**Dev blockers**

**#16 The runtime step is BuiltInAgent code (wrong framework).**
- **Doc:** `app/api/copilotkit/[[...slug]]/route.ts` with `new BuiltInAgent({ ... })` and `agents: { default: agent }`; its `@tanstack/*` imports are never installed. On the Agent Spec agent (harness), #4 applies. Already reported by the QA team (also "Module not found: Can't resolve 'maplibre-gl'").

### [Fixed Schema A2UI](https://docs.copilotkit.ai/agent-spec/generative-ui/a2ui/fixed-schema)

**Dev blockers**

**#22 Renderers and catalog steps empty; no Agent Spec agent owns `display_flight`.**
- **Doc:** "Not available for agent-spec yet"; the renderers and catalog code is only on the linked Built-in Agent page; "Your agent owns the tool" with no Agent Spec agent.
- **Result (expected):** no flight card. Already reported by the QA team ("Missing Code").

### Minor notes (other pages)
- [LangGraph](https://docs.copilotkit.ai/agent-spec/langgraph) / [WayFlow](https://docs.copilotkit.ai/agent-spec/wayflow): "Create the UI with `npx copilotkit@latest create`", but the command's framework list has no Agent Spec (CLI 5.1.0, 2026-12-21). The same step also offers the Agent Spec starter, so nobody is stuck.
- #3 [HITL Overview](https://docs.copilotkit.ai/agent-spec/human-in-the-loop) / [Tool Call Rendering](https://docs.copilotkit.ai/agent-spec/generative-ui/tool-rendering): the docs' model `gpt-6-luna` (quickstart `OPENAI_MODEL`, Tool Call Rendering `agent.py`) rejects every run with a tool: OpenAI 400 "Function tools with reasoning_effort are not supported for gpt-6-luna in /v1/chat/completions" (both runtimes; the adapter never sets `reasoning_effort`). Owner decision 2026-12-03 (QA-RULES §7 style): both agents run on `gpt-4o-mini` (`FIX:` line); HITL Overview then works (the option buttons render and the choice reaches the agent, CI run 47104767628).
- #3 HITL Overview never shows the `Agent` its `ClientTool` goes into ("Add `offer_options_tool` to the `tools` list of your `Agent`"); harness: `backend/page_hitl/agent.py` (`ADDED:`, the quickstart's agent plus the tool). The doc's option buttons are unstyled `<button>`s, so the two names render run together as plain text.
- #18 [LangGraph](https://docs.copilotkit.ai/agent-spec/langgraph) / [WayFlow](https://docs.copilotkit.ai/agent-spec/wayflow): `backend/app.py` reads your own `agent.json` (listed as a prerequisite, the page links the quickstart to create one; harness: `backend/make_agent_json.py`, `ADDED:`); the UI step only says "make sure your agent runs on port 8000".
- #19 [Headless Threads](https://docs.copilotkit.ai/agent-spec/headless-threads): `agent` and `verifyAppSession` are used but never defined.
- #20 [CopilotChat](https://docs.copilotkit.ai/agent-spec/prebuilt-components/chat), [CopilotSidebar](https://docs.copilotkit.ai/agent-spec/prebuilt-components/sidebar), [CopilotPopup](https://docs.copilotkit.ai/agent-spec/prebuilt-components/popup), [CSS](https://docs.copilotkit.ai/agent-spec/custom-look-and-feel/css), [Voice](https://docs.copilotkit.ai/agent-spec/voice), [Programmatic Control](https://docs.copilotkit.ai/agent-spec/programmatic-control): "Not available for agent-spec yet" and the code-example tabs are empty; the code is on the Built-in Agent page the banner links to and runs on the Agent Spec agent (Voice: that page's runtime uses `createBuiltInAgent`, swapped for the Agent Spec agent). CopilotChat, CopilotSidebar, CopilotPopup and Voice stay ❌ as the QA team reported them and get no clip: the report shows "❌ N/A" with the banner note (owner 2026-12-10). Programmatic Control is ✅ (owner 2026-12-22): "Run agent" sends "Summarize the latest sales data" from code and the agent replies (CI run 51010932518); only that button was tested, not Stop or the event subscription.
- #21 [Open, close, and feedback](https://docs.copilotkit.ai/agent-spec/prebuilt-components/chat-controls): `analytics` is used in the feedback handlers but never defined (harness stub). With the sidebar open, the dev Inspector button covers its close (x) button until you drag it away.
- #23 [Render agent state in your app](https://docs.copilotkit.ai/agent-spec/shared-state/rendering-in-app): `<CopilotKit runtimeUrl="/api/copilotkit">` names no agent, so `useAgent()` looks for `default`; the harness copy adds `agent="my_agent"` (the quickstart's name).

### Build-only
- #24 [Voice](https://docs.copilotkit.ai/agent-spec/voice) (Built-in Agent page code): `SampleAudioButtonProps` is never defined (tsc only).
