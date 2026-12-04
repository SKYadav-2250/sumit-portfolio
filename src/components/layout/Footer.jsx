import Container from "../ui/Container";
import { site } from "../../data/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-dark text-canvas">
      <Container className="py-10">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold tracking-tight">{site.name}</p>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-dark-muted">
              {site.role} · {site.location}
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-dark-muted" aria-label="Footer">
            <a href={site.github} target="_blank" rel="noreferrer" className="transition-colors hover:text-canvas">
              GitHub
            </a>
            <a href={site.linkedin} target="_blank" rel="noreferrer" className="transition-colors hover:text-canvas">
              LinkedIn
            </a>
            <a href={`mailto:${site.email}`} className="transition-colors hover:text-canvas">
              Email
            </a>
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-white/10 pt-5 font-mono text-[10px] uppercase tracking-[0.14em] text-dark-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {site.name}</p>
          <div className="flex items-center gap-5">
            <p>Built with React</p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="transition-colors hover:text-canvas"
            >
              Back to top ↑
            </button>
          </div>
        </div>
      </Container>
    </footer>
  );
}
