import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDownToLine, Menu, X } from "lucide-react";
import Container from "../ui/Container";
import { site } from "../../data/site";

const navItems = [
  { label: "Work", to: "/#work" },
  { label: "About", to: "/#about" },
  { label: "Contact", to: "/#contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-canvas/90 backdrop-blur-sm">
      <Container>
        <div className="flex h-16 items-center justify-between gap-6">
          <Link
            to="/"
            className="flex items-center gap-2.5 text-sm font-semibold tracking-tight"
            aria-label={`${site.shortName} — home`}
            onClick={() => setOpen(false)}
          >
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            {site.shortName}
          </Link>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className="text-sm text-muted transition-colors hover:text-ink"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={site.resume}
              download="Sumit_Resume.pdf"
              className="hidden items-center gap-2 rounded border border-line bg-surface px-3.5 py-2 text-xs font-medium transition-colors hover:border-ink sm:inline-flex"
            >
              <ArrowDownToLine size={14} aria-hidden="true" />
              Résumé
            </a>

            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              className="inline-flex h-11 w-11 items-center justify-center rounded border border-line text-ink md:hidden"
              aria-expanded={open}
              aria-controls="mobile-navigation"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </Container>

      {open ? (
        <div id="mobile-navigation" className="border-t border-line bg-canvas md:hidden">
          <Container>
            <nav className="py-2" aria-label="Mobile navigation">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  className="flex items-center justify-between border-b border-line py-4 text-base"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                  <span aria-hidden="true" className="text-muted">
                    ↗
                  </span>
                </Link>
              ))}
              <a
                href={site.resume}
                download="Sumit_Resume.pdf"
                className="flex items-center justify-between py-4 text-base"
                onClick={() => setOpen(false)}
              >
                Résumé
                <ArrowDownToLine size={16} aria-hidden="true" className="text-muted" />
              </a>
            </nav>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
