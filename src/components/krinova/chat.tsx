"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type SubmitEvent } from "react";
import Image, { type StaticImageData } from "next/image";
import { ArrowUpRight, RotateCcw, SendHorizontal, X } from "lucide-react";
import call from "@/assets/avatar/call.webp";
import cool from "@/assets/avatar/cool.webp";
import face from "@/assets/avatar/face.webp";
import giggle from "@/assets/avatar/giggle.webp";
import happy from "@/assets/avatar/happy.webp";
import hello from "@/assets/avatar/hello.webp";
import laptop from "@/assets/avatar/laptop.webp";
import night from "@/assets/avatar/night.webp";
import studying from "@/assets/avatar/studying.webp";
import teaching from "@/assets/avatar/teaching.webp";
import thinking from "@/assets/avatar/thinking.webp";
import unsure from "@/assets/avatar/unsure.webp";
import what from "@/assets/avatar/what.webp";
import writing from "@/assets/avatar/writing.webp";
import { answer, fromTopic, greeting, questionFor, type Mood, type Reply } from "@/content/chat";

const avatars: Record<Mood, StaticImageData> = { call, cool, giggle, happy, hello, laptop, night, studying, teaching, thinking, unsure, what, writing };

type Message = { id: number; question: string } | { id: number; reply: Reply };

/** Letters that appear at once, and the pause after them. */
const chunk = 3;
const pause = 32;

function Avatar({ mood }: { mood: Mood }) {
  return (
    <span className="grid h-[4.75rem] w-16 shrink-0 place-items-end">
      <Image key={mood} src={avatars[mood]} alt="" className="chat-avatar max-h-full w-full object-contain object-bottom" />
    </span>
  );
}

/** Chat about Jyotsna. The answers are written in `content/chat.ts`, so nothing leaves the browser. */
export function Chat({ className }: { className: string }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [phase, setPhase] = useState<"idle" | "thinking" | "typing">("idle");
  const [letters, setLetters] = useState(0);
  const [draft, setDraft] = useState("");

  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const count = useRef(0);
  const button = useRef<HTMLButtonElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLDivElement>(null);
  /** Whether the newest message should stay in view: not while someone reads back. */
  const stick = useRef(true);
  const lastTop = useRef(0);

  const close = useCallback(() => {
    setOpen(false);
    button.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    if (!open) return;
    // On phones the keyboard would cover the questions.
    if (matchMedia("(hover: hover)").matches) field.current?.focus({ preventScroll: true });
    const key = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  }, [open, close]);

  useLayoutEffect(() => {
    if (stick.current && log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [messages, phase, letters, open]);

  function type(text: string, shown: number) {
    setLetters(shown);
    if (shown >= text.length) return setPhase("idle");
    timer.current = setTimeout(type, pause, text, shown + chunk);
  }

  function deliver(reply: Reply) {
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    clearTimeout(timer.current);
    stick.current = true;
    setPhase("thinking");
    timer.current = setTimeout(
      () => {
        setMessages((all) => [...all, { id: count.current++, reply }]);
        setPhase("typing");
        type(reply.text, calm ? reply.text.length : 0);
      },
      // A longer answer takes a little more thought.
      Math.min(1200, 650 + reply.text.length * 1.5),
    );
  }

  const replies = messages.flatMap((message) => ("reply" in message ? [message.reply] : []));
  const last = replies.at(-1);

  function ask(question: string, topic?: string) {
    if (phase === "thinking" || !question) return;
    const id = count.current++;
    setMessages((all) => [...all, { id, question }]);
    deliver(topic ? fromTopic(topic) : answer(question, last));
  }

  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (phase === "thinking" || !draft.trim()) return;
    ask(draft.trim());
    setDraft("");
  }

  function restart() {
    setMessages([]);
    deliver(greeting);
  }

  function toggle() {
    if (open) return close();
    setOpen(true);
    if (!messages.length && phase === "idle") deliver(greeting);
  }

  const answered = new Set(replies.map(({ topic }) => topic));
  const fresh = last?.next.filter((topic) => !answered.has(topic)) ?? [];
  const suggestions = fresh.length ? fresh : ["projects", "skills", "contact"];

  return (
    <>
      <button
        ref={button}
        type="button"
        onClick={toggle}
        aria-expanded={open}
        aria-label={open ? "Close the chat" : "Chat with Jyotsna’s avatar"}
        title={open ? "Close the chat" : "Ask me anything"}
        className={`overflow-hidden bg-primary ${className}`}
      >
        {open ? <X aria-hidden strokeWidth={2} className="size-5.5 lg:size-7" /> : <Image src={face} alt="" loading="eager" className="size-full object-cover object-top" />}
      </button>

      {open && (
        <section
          role="dialog"
          aria-label="Chat with Jyotsna’s avatar"
          className="chat-panel hard-shadow fixed inset-x-3 bottom-3 z-10 flex h-[min(38rem,100dvh-1.5rem)] flex-col border-[2.5px] bg-cream lg:right-[6.4rem] lg:bottom-6 lg:left-auto lg:h-[min(40rem,100dvh-3rem)] lg:w-[28rem]"
        >
          <header className="flex shrink-0 items-center gap-3 border-b-[2.5px] bg-primary px-3 py-2">
            <Image src={face} alt="" className="size-11 rounded-full border-2 bg-highlight object-cover object-top" />
            <div className="mr-auto">
              <h2 className="text-lg leading-tight">Ask Jyotsna</h2>
              <p className="flex items-center gap-1.5 text-xs font-medium">
                <span className="size-2 rounded-full border bg-extra" />
                {phase === "idle" ? "Quick answers" : phase === "thinking" ? "Thinking…" : "Typing…"}
              </p>
            </div>
            <button type="button" onClick={restart} aria-label="Start again" title="Start again" className="grid size-9 cursor-pointer place-items-center border-2 bg-white transition-colors hover:bg-highlight">
              <RotateCcw aria-hidden size={17} />
            </button>
            <button type="button" onClick={close} aria-label="Close" title="Close (Esc)" className="grid size-9 cursor-pointer place-items-center border-2 bg-white transition-colors hover:bg-highlight">
              <X aria-hidden size={19} />
            </button>
          </header>

          <div
            ref={log}
            role="log"
            aria-live="off"
            tabIndex={0}
            // Let go at once, before the next letters pull the text down again.
            onWheel={({ deltaY }) => {
              if (deltaY < 0) stick.current = false;
            }}
            onTouchMove={() => {
              stick.current = false;
            }}
            onScroll={({ currentTarget: { scrollHeight, scrollTop, clientHeight } }) => {
              if (scrollHeight - scrollTop - clientHeight < 40) stick.current = true;
              else if (scrollTop < lastTop.current) stick.current = false;
              lastTop.current = scrollTop;
            }}
            className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto overscroll-contain bg-[radial-gradient(rgb(0_0_0/0.13)_1px,transparent_1.5px)] bg-size-[1.4rem_1.4rem] px-3 py-4 focus-visible:-outline-offset-3"
          >
            {messages.map((message, index) => {
              if ("question" in message) {
                return (
                  <p key={message.id} className="chat-mine max-w-[80%] self-end border-2 bg-primary px-3 py-2 text-sm leading-normal font-medium break-words">
                    <span className="sr-only">You: </span>
                    {message.question}
                  </p>
                );
              }
              const { text, mood, links } = message.reply;
              const typing = phase === "typing" && index === messages.length - 1;
              return (
                <div key={message.id} className="flex items-end gap-2">
                  <Avatar mood={mood} />
                  <div className="chat-bubble max-w-[calc(100%-4.5rem)] border-2 bg-white px-3 py-2 text-sm leading-normal">
                    <p className="break-words whitespace-pre-line">
                      <span className="sr-only">Jyotsna: </span>
                      {typing ? text.slice(0, letters) : text}
                      {typing && <span aria-hidden className="chat-caret ml-0.5 inline-block h-[1em] w-0.5 translate-y-[0.15em] bg-ink" />}
                    </p>
                    {links && !typing && (
                      <p className="chat-late mt-2.5 mb-1 flex flex-wrap gap-2">
                        {links.map(({ label, href }) => (
                          <a
                            key={label}
                            href={href}
                            {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                            {...(href.endsWith(".pdf") && { download: true })}
                            // On phones the chat covers the page it points to.
                            onClick={() => href.startsWith("#") && !matchMedia("(min-width: 64rem)").matches && close()}
                            className="inline-flex items-center gap-1 border-2 bg-extra px-2 py-1 text-xs font-bold transition-colors hover:bg-highlight"
                          >
                            {label}
                            {href.startsWith("http") && <span className="sr-only"> (opens in a new tab)</span>}
                            <ArrowUpRight aria-hidden size="1.1em" />
                          </a>
                        ))}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}

            {phase === "thinking" && (
              <div className="flex items-end gap-2">
                <Avatar mood="thinking" />
                <p className="chat-bubble flex h-10 items-center gap-1.5 border-2 bg-white px-4">
                  <span className="sr-only">Thinking</span>
                  {[0, 1, 2].map((dot) => (
                    <span key={dot} aria-hidden style={{ animationDelay: `${dot * 140}ms` }} className="chat-dot size-2 rounded-full bg-ink" />
                  ))}
                </p>
              </div>
            )}

            {phase === "idle" && last && (
              <ul aria-label="Suggested questions" className="chat-late flex flex-wrap justify-end gap-2">
                {suggestions.map((topic) => {
                  const question = questionFor(topic);
                  return (
                    question && (
                      <li key={topic}>
                        <button type="button" onClick={() => ask(question, topic)} className="cursor-pointer border-2 bg-highlight px-2.5 py-1.5 text-left text-[0.8rem] leading-tight font-medium transition-colors hover:bg-primary">
                          {question}
                        </button>
                      </li>
                    )
                  );
                })}
              </ul>
            )}
          </div>

          <p aria-live="polite" className="sr-only">
            {last?.text}
          </p>

          <form onSubmit={submit} className="flex shrink-0 border-t-[2.5px] bg-white">
            <input
              ref={field}
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              maxLength={200}
              autoComplete="off"
              enterKeyHint="send"
              aria-label="Your question"
              placeholder="Ask me anything…"
              className="min-w-0 flex-1 bg-transparent px-4 py-3 text-base outline-none placeholder:text-ink/60 focus:bg-cream"
            />
            <button type="submit" aria-label="Send" title="Send" disabled={!draft.trim() || phase === "thinking"} className="grid w-14 cursor-pointer place-items-center border-l-[2.5px] bg-highlight transition-colors hover:bg-extra disabled:cursor-default disabled:bg-cream disabled:text-ink/40">
              <SendHorizontal aria-hidden size={20} />
            </button>
          </form>
        </section>
      )}
    </>
  );
}
