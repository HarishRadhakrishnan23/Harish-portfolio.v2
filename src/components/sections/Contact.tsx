import { useState, type FormEvent } from "react";
import { Github, Linkedin, Mail, Send, Check, Loader2 } from "lucide-react";
import Section from "@/components/Section";
import { Reveal } from "@/lib/motion";
import { CONTACT } from "@/content/profile";

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setError("");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error((await res.json()).error || "Something went wrong");
      setStatus("sent");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Couldn't send. Try email instead.");
    }
  }

  return (
    <Section id="contact" eyebrow="Let's talk" title="Get in touch">
      <div className="grid gap-10 md:grid-cols-2">
        <Reveal>
          <p className="mb-7 max-w-md text-ink-dim">
            Hiring, collaborating, or just curious about something I&apos;ve built?
            Send a note — or reach me directly.
          </p>
          <div className="space-y-3.5 text-sm">
            <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-3 text-ink-dim hover:text-accent">
              <Mail size={18} /> {CONTACT.email}
            </a>
            <a href={CONTACT.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-ink-dim hover:text-accent">
              <Github size={18} /> github.com/HarishRadhakrishnan23
            </a>
            <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-ink-dim hover:text-accent">
              <Linkedin size={18} /> linkedin.com/in/harish-radhakrishnan
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <form onSubmit={handleSubmit} className="card space-y-4">
            <input name="name" required placeholder="Your name" className="field" />
            <input name="email" type="email" required placeholder="Your email" className="field" />
            <textarea name="message" required rows={5} placeholder="Your message" className="field resize-none" />
            <button type="submit" disabled={status === "sending" || status === "sent"} className="btn btn-primary w-full justify-center disabled:opacity-70">
              {status === "sending" && <Loader2 size={16} className="animate-spin" />}
              {status === "sent" && <Check size={16} />}
              {(status === "idle" || status === "error") && <Send size={16} />}
              {status === "sent" ? "Sent — talk soon" : status === "sending" ? "Sending" : "Send message"}
            </button>
            {status === "error" && <p className="text-sm text-[#E24B4A]">{error}</p>}
          </form>
        </Reveal>
      </div>

      <style>{`
        .field {
          width: 100%;
          border-radius: 8px;
          border: 1px solid #1E2530;
          background: #0A0E14;
          padding: 11px 14px;
          font-size: 14px;
          color: #E7EAEE;
          outline: none;
          transition: border-color .15s;
        }
        .field::placeholder { color: #5A6573; }
        .field:focus { border-color: #14B8B0; }
      `}</style>
    </Section>
  );
}
