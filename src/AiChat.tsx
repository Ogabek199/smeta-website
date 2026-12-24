import { useEffect, useRef, useState, type FormEvent } from "react";

export type ChatCopy = {
  title: string;
  lead: string;
  placeholder: string;
  send: string;
  sending: string;
  loading: string;
  missing: string;
  error: string;
  you: string;
  assistant: string;
  close: string;
};

type ChatMessage = {
  role: "user" | "assistant" | "notice";
  content: string;
};

type Props = {
  lang: "uz" | "ru";
  t: ChatCopy;
  raised: boolean;
};

export default function AiChat({ lang, t, raised }: Props) {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [pending, setPending] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const log = logRef.current;
    if (!log) return;
    log.scrollTop = log.scrollHeight;
  }, [messages, pending, open]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const content = text.trim();
    if (!content || pending) return;

    const next = [...messages, { role: "user" as const, content }];
    setMessages(next);
    setText("");
    setPending(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lang,
          messages: next
            .filter((item) => item.role === "user" || item.role === "assistant")
            .map((item) => ({ role: item.role, content: item.content })),
        }),
      });
      const data = (await response.json()) as { reply?: string; error?: string };
      if (!response.ok || !data.reply) {
        setMessages((current) => [
          ...current,
          { role: "notice", content: data.error || t.error },
        ]);
        return;
      }
      setMessages((current) => [...current, { role: "assistant", content: data.reply as string }]);
    } catch {
      setMessages((current) => [...current, { role: "notice", content: t.error }]);
    } finally {
      setPending(false);
    }
  }

  return (
    <div className={`ai-float ${raised ? "is-raised" : ""} ${open ? "is-open" : ""}`}>
      <section className="ai-chat" aria-label={t.title} aria-hidden={!open} inert={!open}>
        <div className="ai-chat-head">
          <div>
            <strong>{t.title}</strong>
            <span>{t.lead}</span>
          </div>
          <button className="ai-chat-close" type="button" aria-label={t.close} onClick={() => setOpen(false)}>
            ×
          </button>
        </div>
        <div className="ai-chat-log" aria-live="polite" ref={logRef}>
          {messages.length ? (
            messages.map((item, index) => (
              <p className={`ai-chat-msg is-${item.role}`} key={`${item.role}-${index}`}>
                <span>{item.role === "user" ? t.you : item.role === "assistant" ? t.assistant : t.title}</span>
                {item.content}
              </p>
            ))
          ) : (
            <p className="ai-chat-empty">{t.lead}</p>
          )}
          {pending ? (
            <p className="ai-chat-msg is-assistant is-loading" aria-label={t.loading}>
              <span>{t.assistant}</span>
              <span className="ai-chat-loading" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className="ai-chat-loading-text">{t.loading}</span>
            </p>
          ) : null}
        </div>
        <form className="ai-chat-form" onSubmit={onSubmit}>
          <input
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder={t.placeholder}
            aria-label={t.placeholder}
            maxLength={2000}
            disabled={pending}
          />
          <button className="btn btn-small" type="submit" disabled={pending}>
            {pending ? t.sending : t.send}
          </button>
        </form>
      </section>
      <button
        className="ai-chat-toggle"
        type="button"
        aria-expanded={open}
        aria-label={t.title}
        onClick={() => setOpen((value) => !value)}
      >
        AI
      </button>
    </div>
  );
}
