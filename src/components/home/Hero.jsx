import { ArrowRight } from "lucide-react";
import Container from "../ui/Container";
import Button from "../ui/Button";
import { site } from "../../data/site";

const spec = [
  { label: "Currently", value: site.current },
  { label: "Focus", value: site.focus },
  { label: "Based in", value: `${site.location} · ${site.timezone}` },
];

export default function Hero() {
  return (
    <section className="pb-20 pt-14 sm:pb-28 sm:pt-20">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8">
            <p className="label">
              {site.name} — {site.role}
            </p>

            <h1 className="mt-6 max-w-[14ch] text-[clamp(2.75rem,6vw,5.25rem)] leading-[0.98] tracking-[-0.055em]">
              Software for the factory floor,{" "}
              <span className="block text-muted">and the phone in your hand.</span>
            </h1>

            <p className="mt-8 max-w-lg text-[17px] leading-[1.65] text-muted">
              I'm Sumit, a full-stack engineer working across Flutter, Node.js, and
              industrial telemetry. I like software that has to work when the
              network, the hardware, or the day does not.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Button to="/#work">
                View selected work
                <ArrowRight size={16} aria-hidden="true" />
              </Button>
              <a
                href={`mailto:${site.email}`}
                className="text-sm text-ink underline decoration-line underline-offset-4 transition-colors hover:decoration-accent"
              >
                {site.email}
              </a>
            </div>

            <div className="mt-14 flex flex-wrap items-baseline gap-x-6 gap-y-2 border-t border-line pt-5">
              <p className="label">Worked with</p>
              <p className="text-sm text-muted">
                {site.companies.join(" / ")}
              </p>
            </div>
          </div>

          <aside className="lg:col-span-4 lg:pt-10">
            <dl className="border-t border-line">
              {spec.map((item) => (
                <div
                  key={item.label}
                  className="border-b border-line py-4"
                >
                  <dt className="label">{item.label}</dt>
                  <dd className="mt-1.5 text-sm leading-snug text-ink">
                    {item.value}
                  </dd>
                </div>
              ))}
              <div className="border-b border-line py-4">
                <dt className="label">Status</dt>
                <dd className="mt-1.5 flex items-center gap-2 text-sm text-ink">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                  {site.availability}
                </dd>
              </div>
            </dl>
            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
              Reply time: usually within a day
            </p>
          </aside>
        </div>
      </Container>
    </section>
  );
}
