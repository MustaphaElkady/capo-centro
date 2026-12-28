'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Keyboard, Mic, MicOff, RotateCcw, Send, Video } from 'lucide-react';
import { agentCopy, fill } from '@/lib/agent/copy';
import { greeting, initialState, respond, type AgentMessage, type AgentState } from '@/lib/agent/conversation';
import type { AgentCatalog } from '@/lib/agent/planner';
import { money as formatMoney, whatsappLink } from '@/lib/utils';
import { inquiryMessage, whatsappNumber } from '@/lib/site';
import type { Locale } from '@/i18n/routing';
import { PlanCard } from './plan-card';
import { useVoice } from './use-voice';

type Mode = 'voice' | 'video' | 'type';

/**
 * The call.
 *
 * Voice and video are the same conversation; video adds the camera and a full
 * stage, voice keeps it compact. Typing is always available, because a browser
 * without the Web Speech API must not be a dead end.
 */
export function AgentCall({ locale, catalog }: { locale: Locale; catalog: AgentCatalog }) {
  const copy = agentCopy[locale];
  const voice = useVoice(locale);
  const [messages, setMessages] = useState<AgentMessage[]>(() => greeting(copy));
  const [state, setState] = useState<AgentState>(initialState);
  const [input, setInput] = useState('');
  const [mode, setMode] = useState<Mode>('voice');
  const [micNote, setMicNote] = useState<string | null>(null);
  const [cameraBlocked, setCameraBlocked] = useState(false);

  const transcript = useRef<HTMLDivElement | null>(null);
  const selfView = useRef<HTMLVideoElement | null>(null);
  const stream = useRef<MediaStream | null>(null);

  const ctx = useMemo(
    () => ({
      catalog,
      copy,
      money: (amount: number) => formatMoney(amount, locale),
      monthName: (month: number) => new Intl.DateTimeFormat(locale, { month: 'long' }).format(new Date(2026, month - 1, 1)),
    }),
    [catalog, copy, locale]
  );

  useEffect(() => {
    const node = transcript.current;
    if (node) node.scrollTop = node.scrollHeight;
  }, [messages]);

  useEffect(() => {
    if (mode !== 'video') {
      stream.current?.getTracks().forEach((track) => track.stop());
      stream.current = null;
      return;
    }
    let cancelled = false;
    const media = typeof navigator !== 'undefined' ? navigator.mediaDevices : undefined;
    if (!media?.getUserMedia) {
      setCameraBlocked(true);
      return;
    }
    media
      .getUserMedia({ video: { facingMode: 'user' }, audio: false })
      .then((next) => {
        if (cancelled) {
          next.getTracks().forEach((track) => track.stop());
          return;
        }
        stream.current = next;
        if (selfView.current) selfView.current.srcObject = next;
        setCameraBlocked(false);
      })
      .catch(() => setCameraBlocked(true));
    return () => {
      cancelled = true;
      stream.current?.getTracks().forEach((track) => track.stop());
      stream.current = null;
    };
  }, [mode]);

  const send = (raw: string) => {
    const text = raw.trim();
    if (!text) return;
    const result = respond(text, state, ctx);
    if (result.messages.length === 0) return;
    setMessages((previous) => [...previous, ...result.messages]);
    setState(result.state);
    setInput('');
    if (mode !== 'type') {
      voice.silence();
      result.messages
        .filter((message) => message.role === 'agent')
        .forEach((message) => voice.speak(message.text));
    }
  };

  const toggleMic = () => {
    if (voice.listening) {
      voice.stop();
      return;
    }
    voice.silence();
    setMicNote(null);
    voice.start(
      (text) => send(text),
      (reason) => setMicNote(reason === 'unsupported' ? copy.micUnsupported : copy.micDenied)
    );
  };

  const restart = () => {
    voice.stop();
    voice.silence();
    setMessages(greeting(copy));
    setState(initialState());
    setMicNote(null);
  };

  const status = voice.listening ? copy.listening : voice.speaking ? copy.speaking : copy.idle;
  const lastAgent = [...messages].reverse().find((message) => message.role === 'agent');
  const caption = voice.interim || lastAgent?.text || copy.greet;

  const modeButton = (value: Mode, label: string, Icon: typeof Mic) => (
    <button
      key={value}
      type="button"
      onClick={() => setMode(value)}
      aria-pressed={mode === value}
      className={
        mode === value
          ? 'inline-flex items-center gap-1.5 rounded-chip bg-sunset-500 px-2.5 py-1.5 text-label font-medium text-brand-900'
          : 'inline-flex items-center gap-1.5 rounded-chip px-2.5 py-1.5 text-label text-cream/80 hover:bg-brand-800 hover:text-cream'
      }
    >
      <Icon className="h-3.5 w-3.5" aria-hidden />
      {label}
    </button>
  );

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.92fr)] lg:items-start">
      <div className="min-w-0">
        <div className="overflow-hidden rounded-card border border-brand-800 bg-brand-700 text-cream shadow-card">
          <div className="flex flex-wrap items-center gap-3 px-4 py-3">
            <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-sunset-500 font-serif text-body font-medium text-brand-900">
              N
            </span>
            <div className="min-w-0">
              <p className="text-small font-medium leading-tight">Nour</p>
              <p className="text-label leading-tight text-cream/70">{copy.role}</p>
            </div>
            <div className="ms-auto flex items-center gap-1">
              {modeButton('voice', copy.modeVoice, Mic)}
              {modeButton('video', copy.modeVideo, Video)}
              {modeButton('type', copy.modeText, Keyboard)}
            </div>
          </div>

          {mode === 'video' ? (
            <div className="relative aspect-[16/10] bg-brand-950">
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                <span className="relative flex h-28 w-28 items-center justify-center">
                  {voice.speaking || voice.listening ? (
                    <>
                      <span className="absolute h-28 w-28 animate-ping rounded-full bg-sunset-500/25" aria-hidden />
                      <span className="absolute h-20 w-20 rounded-full bg-sunset-500/20" aria-hidden />
                    </>
                  ) : null}
                  <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-sunset-500 font-serif text-heading font-medium text-brand-900">
                    N
                  </span>
                </span>
                <p className="max-w-md px-6 text-center text-small text-cream/80">{status}</p>
              </div>
              <div className="absolute bottom-3 start-3 end-3 rounded-chip bg-brand-950/80 px-3 py-2 text-small text-cream">
                {caption}
              </div>
              {cameraBlocked ? (
                <div className="absolute end-3 top-3 max-w-[190px] rounded-chip bg-brand-900/90 px-2.5 py-2 text-label text-cream/80">
                  {copy.cameraDenied}
                </div>
              ) : (
                <video
                  ref={selfView}
                  muted
                  playsInline
                  autoPlay
                  className="absolute end-3 top-3 h-20 w-28 rounded-chip border border-cream/20 object-cover"
                />
              )}
            </div>
          ) : (
            <div className="px-4 pb-5 pt-4">
              <div className="flex items-center gap-3">
                <span className="relative flex h-12 w-12 shrink-0 items-center justify-center">
                  {voice.speaking || voice.listening ? (
                    <span className="absolute h-12 w-12 animate-ping rounded-full bg-sunset-500/25" aria-hidden />
                  ) : null}
                  <span className="relative flex h-11 w-11 items-center justify-center rounded-full bg-sunset-500 font-serif text-subheading font-medium text-brand-900">
                    N
                  </span>
                </span>
                <p className="min-w-0 text-small text-cream/85" aria-live="polite">
                  {voice.interim || status}
                </p>
              </div>
            </div>
          )}

          <div className="flex items-center gap-3 border-t border-brand-800 px-4 py-3">
            <button
              type="button"
              onClick={toggleMic}
              className={
                voice.listening
                  ? 'inline-flex h-11 items-center gap-2 rounded-pill bg-sunset-500 px-4 text-label font-medium text-brand-900'
                  : 'inline-flex h-11 items-center gap-2 rounded-pill border border-cream/25 px-4 text-label font-medium text-cream hover:bg-brand-800'
              }
              aria-label={voice.listening ? copy.listening : copy.idle}
            >
              {voice.listening ? <MicOff className="h-4 w-4" aria-hidden /> : <Mic className="h-4 w-4" aria-hidden />}
              {voice.listening ? copy.listening : copy.idle}
            </button>
            <button
              type="button"
              onClick={restart}
              className="inline-flex h-11 items-center gap-2 rounded-pill px-3 text-label text-cream/70 hover:bg-brand-800 hover:text-cream"
            >
              <RotateCcw className="h-4 w-4" aria-hidden />
              {copy.reset}
            </button>
            <span className="ms-auto text-label text-cream/50">{copy.role}</span>
          </div>
        </div>

        <div
          ref={transcript}
          role="log"
          aria-live="polite"
          className="mt-4 max-h-[300px] space-y-3 overflow-y-auto rounded-card border border-line bg-paper p-4"
        >
          {messages.map((message) => (
            <div key={message.id} className={message.role === 'agent' ? '' : 'text-end'}>
              <p
                className={
                  message.role === 'agent'
                    ? 'inline-block max-w-[92%] rounded-card rounded-ss-none bg-sand-100 px-3 py-2 text-small text-brand-900'
                    : 'inline-block max-w-[92%] rounded-card rounded-se-none bg-brand-700 px-3 py-2 text-small text-cream'
                }
              >
                {message.text}
              </p>
              {message.chips && message.chips.length > 0 ? (
                <div className="mt-2 flex flex-wrap gap-2">
                  {message.chips.map((chip) => (
                    <button
                      key={chip.value}
                      type="button"
                      onClick={() => send(chip.value)}
                      className="rounded-pill border border-brand-200 px-3 py-1.5 text-label font-medium text-brand-700 transition hover:border-brand-700 hover:bg-sand-50"
                    >
                      {chip.label}
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
          ))}
        </div>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            send(input);
          }}
          className="mt-3 flex items-center gap-2"
        >
          <label className="sr-only" htmlFor="agent-input">
            {copy.modeText}
          </label>
          <input
            id="agent-input"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder={copy.idle}
            className="h-12 w-full rounded-control border border-line bg-paper px-4 text-small text-brand-900 placeholder:text-stone/70"
          />
          <button
            type="submit"
            className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-control bg-brand-700 text-cream transition hover:bg-brand-500"
            aria-label={copy.modeText}
          >
            <Send className="h-4 w-4" aria-hidden />
          </button>
        </form>
        {micNote ? <p className="mt-2 text-label text-stone">{micNote}</p> : null}
        {!voice.supported ? <p className="mt-2 text-label text-stone">{copy.micUnsupported}</p> : null}
      </div>

      <div className="min-w-0 space-y-4">
        {state.route ? (
          <>
            <PlanCard
              route={state.route}
              copy={copy}
              locale={locale}
              money={(amount) => formatMoney(amount, locale)}
              routeHref={`/${locale}/plan?days=${state.route.days}`}
            />
            <a
              href={whatsappLink(
                whatsappNumber,
                `${inquiryMessage()} ${fill(copy.chips.days, { n: state.route.days })}: ${state.route.stops
                  .map((stop) => `${stop.name} (${stop.nights})`)
                  .join(', ')}`
              )}
              target="_blank"
              rel="noreferrer noopener"
              className="flex h-12 items-center justify-center rounded-control bg-whatsapp px-6 text-label font-medium text-white"
            >
              {copy.whatsappCta}
            </a>
          </>
        ) : (
          <div className="rounded-card border border-line bg-sand-50 p-6">
            <p className="text-overline uppercase tracking-[0.18em] text-brand-600">{copy.role}</p>
            <p className="mt-2 font-serif text-subheading font-medium text-brand-900">{copy.greet}</p>
            <p className="mt-3 text-small text-stone">{copy.hint}</p>
            <div className="mt-4 flex flex-wrap gap-2 text-label text-brand-700">
              {copy.greetChips.map((label) => (
                <span key={label} className="rounded-pill border border-line bg-paper px-3 py-1.5">
                  {label}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
