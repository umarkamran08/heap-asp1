/**
 * Page id -> action. Pages not listed run the standard prompt-and-reply take.
 * Agent Spec + React. Level-1 finding pages end with doc evidence + Notepad (AUTORECORDER §2).
 */
import { type ActionContext, type PageActionHandler, type PageRecordConfig } from '../core/types';
import { runStandardAction } from '../core/actions';
import { type Page } from 'playwright';

import { waitForPageReady } from '../core/page-ready';
import {
  runA2uiDynamicFindingAction,
  runAgentTriggerAction,
  runChatControlsAction,
  runDocOnlyFindingAction,
  runStandardWithFinding,
  runStarterAction,
  runDocumentStreamAction,
  runGenuiAction,
  runGenuiFindingAction,
  runHeadlessThreadsAction,
  runKeyboardSendAction,
  runHashbrownErrorAction,
  runOfferOptionsAction,
  runOpenGenUiAction,
  runPromptOrError,
  runRenderingInAppAction,
  runThreadsDrawerAction,
  runVoiceMicAction,
  runWeatherCardAction,
  SCRIPTED,
} from './agent-spec.actions';

/** Keys are page ids from `config/pages.config.ts`. Doctor flags any orphans. */
export const ACTION_MAP: Record<string, PageActionHandler> = {
  voice: runVoiceMicAction, // spoken through the fake mic (fakeMicWav)
  // Level-1 finding pages (full clip: doc evidence + Notepad)
  'human-in-the-loop': runOfferOptionsAction, // sends, clicks the first offerOptions button (agent on gpt-4o-mini, FINDINGS #3)
  a2ui: runA2uiDynamicFindingAction, // no team row; render_a2ui never reaches the agent (#5)
  'quickstart-starter': runStarterAction, // the starter's preview chat marks replies by data-testid only
  // Level-2 (team ❌) pages: the clip ends after the demo; a finding wrapper is harmless there.
  'components-state-actions': runGenuiFindingAction,
  components: runGenuiAction,
  'a2ui-dynamic': runA2uiDynamicFindingAction,
  'a2ui-fixed': runPromptOrError,
  'tool-rendering': runWeatherCardAction, // agent on gpt-4o-mini (FINDINGS #3); logs the WeatherCard's text (#11)
  'rendering-in-app': runRenderingInAppAction, // harness route with agent="my_agent"
  'headless-threads': runHeadlessThreadsAction,
  hashbrown: runHashbrownErrorAction, // the route 500s on load (ReferenceError), filmed as is
  'prebuilt-components-copilot-threads-drawer': runThreadsDrawerAction,
  'chat-controls': runChatControlsAction, // opens and closes the sidebar with the page's button, then feedback
  'headless-ui': runKeyboardSendAction,
  slots: runKeyboardSendAction,
  'json-render': runKeyboardSendAction,
  'components-catalogs': runKeyboardSendAction,
  'components-surfaces': runKeyboardSendAction,
  'components-theming': runKeyboardSendAction,
  'components-standard-catalog': runKeyboardSendAction,
  'components-from-a2ui': runKeyboardSendAction,
  'components-markdown-mode': runKeyboardSendAction,
  'components-transports': runKeyboardSendAction,
  'open-generative-ui': runOpenGenUiAction,
  'programmatic-control': runAgentTriggerAction,
  'state-streaming': runDocumentStreamAction,
  'state-rendering': runDocumentStreamAction,
  'mcp-apps': runPromptOrError,
  'tool-based': runPromptOrError,
  'frontend-tools': runPromptOrError,
  'governed-actions': runPromptOrError,
  webmcp: runPromptOrError,
  // Scripted takes (multimodal attach) override the entries above.
  ...SCRIPTED,
};

export async function executePageAction(
  page: Page,
  config: PageRecordConfig,
  rootPath: string,
  ctx: ActionContext,
): Promise<void> {
  // A page with its own dev server (the Quickstart starter on :3353) is another app: waitForPageReady
  // warms PROJECT.frontendUrl's /api/copilotkit from the page, a cross-origin request to :3350 that
  // only fails (CORS) and fails the take. Its own action waits for the chat instead.
  if (!config.docOnly && !config.devServer) await waitForPageReady(page, { label: config.id });

  const handler = ACTION_MAP[config.id] ?? runStandardAction;
  await handler(page, config, rootPath, ctx);
}
