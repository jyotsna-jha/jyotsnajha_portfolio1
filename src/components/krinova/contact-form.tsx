"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Check, Copy, Send } from "lucide-react";
import { profile } from "@/content/profile";
import { reveal } from "./reveal";

const topics = ["A job opportunity", "A project", "Something else"] as const;

export function CopyButton({ text, label, what }: { text: string; label: string; what: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), 2500);
    return () => clearTimeout(timer);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  const Icon = status === "copied" ? Check : Copy;
  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex cursor-pointer items-center gap-2 border-2 bg-white px-3 py-1.5 text-sm font-bold text-ink transition-colors hover:bg-highlight"
    >
      <Icon aria-hidden size="1.1em" />
      <span aria-live="polite">{status === "idle" ? label : status === "copied" ? "Copied" : "Couldn’t copy"}</span>
      <span className="sr-only"> {what}</span>
    </button>
  );
}

/** Writes the visitor's message as an email and opens it in their own email app. */
export function ContactForm() {
  const [draft, setDraft] = useState<string | null>(null);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (name: string) => String(data.get(name) ?? "").trim();
    const subject = `${value("topic")}, from ${value("name")}`;
    const body = `Hi Jyotsna,\n\n${value("message")}\n\n${value("name")}\n${value("email")}`;
    setDraft(`To: ${profile.email}\nSubject: ${subject}\n\n${body}`);
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.replace(/\n/g, "\r\n"))}`;
  }

  return (
    <form
      onSubmit={submit}
      {...reveal("right", 1)}
      aria-label="Send me a message"
      className="self-start border-2 bg-white text-ink shadow-[0.4rem_0.4rem_0_var(--color-ink)]"
    >
      <div className="flex h-11 items-center gap-2 border-b-2 bg-cream px-4">
        {["bg-primary", "bg-highlight", "bg-extra"].map((tint) => (
          <span key={tint} aria-hidden className={`size-3 rounded-full border-[1.5px] ${tint}`} />
        ))}
        <p className="ml-2 font-display font-medium">New message</p>
      </div>

      <div className="grid gap-6 p-5 sm:grid-cols-2 lg:p-8">
        <fieldset className="sm:col-span-2">
          <legend className="text-sm font-bold">What is it about?</legend>
          <div className="mt-2.5 flex flex-wrap gap-2.5">
            {topics.map((topic, index) => (
              <label
                key={topic}
                className="cursor-pointer border-2 px-3.5 py-2 text-sm font-semibold transition-colors hover:bg-highlight has-checked:bg-primary has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-ink"
              >
                <input type="radio" name="topic" value={topic} defaultChecked={index === 0} className="sr-only" />
                {topic}
              </label>
            ))}
          </div>
        </fieldset>
        <label className="text-sm font-bold">
          Your name
          <input name="name" autoComplete="name" required maxLength={80} className="field mt-2 font-normal" />
        </label>
        <label className="text-sm font-bold">
          Your email
          <input name="email" type="email" autoComplete="email" required maxLength={120} className="field mt-2 font-normal" />
        </label>
        <label className="text-sm font-bold sm:col-span-2">
          Your message
          <textarea name="message" rows={6} required maxLength={1500} className="field mt-2 resize-y font-normal" />
        </label>
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4 sm:col-span-2">
          <p className="max-w-[16rem] text-sm text-[#6f7378]">This opens in your email app, ready for you to send.</p>
          <button
            type="submit"
            className="pressable inline-flex h-[3.25rem] cursor-pointer items-center gap-2.5 border-2 border-ink bg-primary px-6 font-display text-lg font-medium"
          >
            Write email
            <Send aria-hidden size="1.05em" strokeWidth={1.9} />
          </button>
        </div>
        <div role="status" className="empty:hidden sm:col-span-2">
          {draft && (
            <div className="flex flex-wrap items-center justify-between gap-3 border-2 bg-highlight p-4 text-sm">
              <p className="max-w-[21rem]">
                <strong>Your email is ready to send.</strong> If no email app opened, copy the message and paste it into an email.
              </p>
              <CopyButton text={draft} label="Copy message" what="" />
            </div>
          )}
        </div>
      </div>
    </form>
  );
}
