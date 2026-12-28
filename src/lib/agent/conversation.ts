import { fill, type AgentCopy } from './copy';
import { buildRoute, type AgentCatalog, type PlanWarning, type Route } from './planner';
import { readIntent, type Intent } from './understanding';

/**
 * The conversation.
 *
 * Two questions (how many days, which month), then the route the site already
 * plans for that length, said out loud. Everything the agent adds is a fact it
 * can support: what the catalogue cannot price yet, and the heat in Luxor in
 * summer. Editing the route is a matter of saying another number of days.
 */

export interface Chip {
  label: string;
  /** Sent as the visitor's next message. '#' marks a choice, not typed words. */
  value: string;
}

export interface AgentMessage {
  id: string;
  role: 'agent' | 'visitor';
  text: string;
  chips?: Chip[];
}

export type Stage = 'days' | 'month' | 'route';

export interface AgentState {
  stage: Stage;
  days: number | null;
  month: number | null;
  route: Route | null;
}

export interface TurnContext {
  catalog: AgentCatalog;
  copy: AgentCopy;
  money: (amount: number) => string;
  monthName: (month: number) => string;
}

export function initialState(): AgentState {
  return { stage: 'days', days: null, month: null, route: null };
}

let counter = 0;
const nextId = () => `m-${Date.now().toString(36)}-${++counter}`;

const say = (text: string, chips?: Chip[]): AgentMessage => ({ id: nextId(), role: 'agent', text, chips });

export function greeting(copy: AgentCopy): AgentMessage[] {
  return [say(copy.greet, copy.greetChips.map((label) => ({ label, value: label })))];
}

function askMonth(copy: AgentCopy): AgentMessage[] {
  return [say(copy.askMonth, copy.monthChips.map((label) => ({ label, value: label })))];
}

function routeChips(copy: AgentCopy): Chip[] {
  return [{ label: copy.chips.moreDays, value: '#more' }];
}

function warningLines(warnings: PlanWarning[], ctx: TurnContext): string[] {
  return warnings.map((warning) => {
    if (warning.code === 'short') return fill(ctx.copy.tooShort, { days: warning.days, stops: warning.stops });
    if (warning.code === 'luxorHeat') return fill(ctx.copy.luxorHeat, { month: ctx.monthName(warning.month) });
    return ctx.copy.sharmOnRequest;
  });
}

/** Builds the route and the agent's description of it. Agent messages only. */
function describeRoute(state: AgentState, ctx: TurnContext, lead?: string): { messages: AgentMessage[]; state: AgentState } {
  const { route, warnings } = buildRoute({ days: state.days ?? 7, month: state.month }, ctx.catalog);
  const next: AgentState = { ...state, stage: 'route', route };
  const names = route.stops.map((stop) => stop.name);
  const stopsText =
    names.length <= 1
      ? names.join('')
      : `${names.slice(0, -1).join(', ')}, ${ctx.copy.then} ${names[names.length - 1]}`;
  const intro = fill(ctx.copy.planIntro, { days: route.days, stops: stopsText });
  const messages: AgentMessage[] = [say(lead ? `${lead} ${intro}` : intro)];
  for (const line of warningLines(warnings, ctx)) messages.push(say(line));
  messages.push(say(ctx.copy.hint, routeChips(ctx.copy)));
  return { messages, state: next };
}

function priceLine(state: AgentState, ctx: TurnContext): AgentMessage {
  if (!state.route || state.route.tripsFrom === null) return say(ctx.copy.priceNone);
  return say(fill(ctx.copy.tripsFromLine, { amount: ctx.money(state.route.tripsFrom) }));
}

export function respond(raw: string, state: AgentState, ctx: TurnContext): { messages: AgentMessage[]; state: AgentState } {
  const text = raw.trim();
  if (!text) return { messages: [], state };
  const visitor: AgentMessage = { id: nextId(), role: 'visitor', text };
  const wrap = (agentMessages: AgentMessage[], next: AgentState) => ({ messages: [visitor, ...agentMessages], state: next });

  if (text === '#more') {
    const days = Math.min(21, (state.days ?? 7) + 2);
    const built = describeRoute({ ...state, days }, ctx, fill(ctx.copy.daysChanged, { days }));
    return wrap(built.messages, built.state);
  }

  const intent: Intent = readIntent(text);

  if (state.stage === 'days') {
    if (intent.kind === 'days') {
      const next: AgentState = { ...state, days: intent.days, stage: 'month' };
      return wrap(askMonth(ctx.copy), next);
    }
    return wrap(greeting(ctx.copy), state);
  }

  if (state.stage === 'month') {
    if (intent.kind === 'month') {
      const built = describeRoute({ ...state, month: intent.month }, ctx);
      return wrap(built.messages, built.state);
    }
    if (intent.kind === 'days') {
      const next: AgentState = { ...state, days: intent.days };
      return wrap(askMonth(ctx.copy), next);
    }
    return wrap(askMonth(ctx.copy), state);
  }

  // Route stage.
  switch (intent.kind) {
    case 'days': {
      const lead = fill(ctx.copy.daysChanged, { days: intent.days });
      const built = describeRoute({ ...state, days: intent.days }, ctx, lead);
      return wrap(built.messages, built.state);
    }
    case 'month': {
      const built = describeRoute({ ...state, month: intent.month }, ctx);
      return wrap(built.messages, built.state);
    }
    case 'price':
      return wrap([priceLine(state, ctx)], state);
    case 'why':
      return wrap([say(ctx.copy.why)], state);
    case 'book':
      return wrap([say(ctx.copy.book)], state);
    case 'reset':
      return wrap(greeting(ctx.copy), initialState());
    default:
      return wrap([say(ctx.copy.unknown, routeChips(ctx.copy))], state);
  }
}
