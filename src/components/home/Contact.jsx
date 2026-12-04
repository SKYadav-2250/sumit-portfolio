import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import Container from "../ui/Container";
import { site } from "../../data/site";

const externalLinks = [
  { label: "GitHub", href: site.github },
  { label: "LinkedIn", href: site.linkedin },
];

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to the textarea fallback.
    }
  }

  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.top = "-9999px";
  document.body.appendChild(area);
  area.select();

  try {
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    document.body.removeChild(area);
  }
}

export default function Contact() {
  const [copyState, setCopyState] = useState("idle");
  const timeoutRef = useRef(null);

  useEffect(() => {
    return () => window.clearTimeout(timeoutRef.current);
  }, []);

  const handleCopy = async () => {
    const copied = await copyText(site.email);
    setCopyState(copied ? "copied" : "error");

    if (copied) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = window.setTimeout(() => setCopyState("idle"), 2000);
    }
  };

  return (
    <section id="contact" className="scroll-mt-24 bg-dark text-canvas">
      <Container className="py-24 sm:py-32">
        <p className="label label-invert">04 / Contact</p>

        <div className="mt-10 grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <h2 className="text-[clamp(3rem,7vw,6rem)] leading-[0.95] tracking-[-0.055em]">
              Let's talk.
            </h2>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-dark-muted">
              I'm open to full-time roles and select freelance work. The fastest way
              to reach me is email — I usually reply within a day.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-4">
              <a
                href={`mailto:${site.email}`}
                className="break-all text-lg text-canvas underline decoration-white/25 underline-offset-[6px] transition-colors hover:decoration-accent sm:text-2xl"
              >
                {site.email}
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 rounded border border-white/15 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-dark-muted transition-colors hover:border-white/40 hover:text-canvas"
              >
                {copyState === "copied" ? (
                  <Check size={13} aria-hidden="true" />
                ) : (
                  <Copy size={13} aria-hidden="true" />
                )}
                {copyState === "copied"
                  ? "Copied"
                  : copyState === "error"
                    ? "Copy failed"
                    : "Copy"}
              </button>
              <span className="sr-only" role="status" aria-live="polite">
                {copyState === "copied"
                  ? "Email address copied to clipboard."
                  : copyState === "error"
                    ? "Could not copy the email address."
                    : ""}
              </span>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/10 pt-5">
              <p className="flex items-center gap-2 text-sm text-dark-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                {site.availability}
              </p>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-dark-muted">
                {site.location} · {site.timezone}
              </p>
            </div>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <p className="label label-invert">Elsewhere</p>
            <nav className="mt-4 border-t border-white/10" aria-label="Social links">
              {externalLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between border-b border-white/10 py-4 text-sm text-canvas/90 transition-colors hover:text-white"
                >
                  {link.label}
                  <ArrowUpRight
                    size={16}
                    aria-hidden="true"
                    className="text-dark-muted transition-colors group-hover:text-white"
                  />
                </a>
              ))}
              <a
                href={site.resume}
                download="Sumit_Resume.pdf"
                className="group flex items-center justify-between border-b border-white/10 py-4 text-sm text-canvas/90 transition-colors hover:text-white"
              >
                Résumé (PDF)
                <ArrowUpRight
                  size={16}
                  aria-hidden="true"
                  className="text-dark-muted transition-colors group-hover:text-white"
                />
              </a>
            </nav>
            <p className="mt-6 font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-dark-muted">
              No forms. No calendars. Just a direct message.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
