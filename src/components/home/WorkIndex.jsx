import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import Container from "../ui/Container";
import Section from "../ui/Section";
import SectionHead from "../ui/SectionHead";
import Reveal from "../ui/Reveal";
import ProjectVisual from "../ui/ProjectVisual";
import { projects } from "../../data/projects";

function ProjectMeta({ project }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-line pb-3">
      <p className="label">
        {project.number} / {project.shortTitle}
      </p>
      <p className="label">{project.year}</p>
    </div>
  );
}

export default function WorkIndex() {
  const featured = projects.filter((project) => project.featured);
  const [lead, ...secondary] = featured;
  const compact = projects.filter((project) => !project.featured);

  return (
    <Section id="work">
      <Container>
        <SectionHead
          index="01"
          eyebrow="Selected work"
          title="Four products, shipped and used."
          intro="A commercial Play Store app, a real-time messenger, and telemetry software running on factory floors."
        />

        <Reveal className="mt-12 sm:mt-16">
          <Link to={`/work/${lead.slug}`} className="group block">
            <ProjectMeta project={lead} />
            <h3 className="mt-5 max-w-3xl text-[clamp(1.6rem,3vw,2.4rem)] leading-[1.1] transition-colors group-hover:text-accent">
              {lead.cardTitle}
            </h3>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted">
              {lead.summary}
            </p>
            <div className="mt-7 overflow-hidden rounded-lg">
              <ProjectVisual
                project={lead}
                priority
                className="aspect-[16/9] transition-transform duration-500 ease-out group-hover:scale-[1.01]"
              />
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                {lead.stack.join(" · ")}
              </p>
              <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted transition-colors group-hover:text-accent">
                Read case study
                <ArrowUpRight size={13} aria-hidden="true" />
              </p>
            </div>
          </Link>
        </Reveal>

        <div className="mt-16 grid gap-12 md:grid-cols-2">
          {secondary.map((project, index) => (
            <Reveal key={project.slug} delay={index * 70}>
              <Link to={`/work/${project.slug}`} className="group block">
                <ProjectMeta project={project} />
                <h3 className="mt-5 text-xl leading-snug transition-colors group-hover:text-accent sm:text-2xl">
                  {project.cardTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {project.summary}
                </p>
                <div className="mt-6 overflow-hidden rounded-lg">
                  <ProjectVisual
                    project={project}
                    className="aspect-[16/9] transition-transform duration-500 ease-out group-hover:scale-[1.01]"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between gap-3">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                    {project.stack.slice(0, 3).join(" · ")}
                  </p>
                  <ArrowUpRight
                    size={14}
                    aria-hidden="true"
                    className="text-muted transition-colors group-hover:text-accent"
                  />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        {compact.map((project) => (
          <Reveal key={project.slug}>
            <Link
              to={`/work/${project.slug}`}
              className="group mt-16 flex items-start justify-between gap-6 border-y border-line py-6 sm:items-center"
            >
              <div className="flex items-baseline gap-5">
                <span className="label">{project.number}</span>
                <div>
                  <h3 className="text-lg font-semibold transition-colors group-hover:text-accent">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted">{project.tagline}</p>
                </div>
              </div>
              <div className="flex items-center gap-5 sm:gap-8">
                <span className="hidden font-mono text-[10px] uppercase tracking-[0.14em] text-muted sm:block">
                  {project.stack.slice(0, 2).join(" · ")}
                </span>
                <span className="label">{project.year}</span>
                <ArrowUpRight
                  size={16}
                  aria-hidden="true"
                  className="shrink-0 text-muted transition-colors group-hover:text-accent"
                />
              </div>
            </Link>
          </Reveal>
        ))}
      </Container>
    </Section>
  );
}
