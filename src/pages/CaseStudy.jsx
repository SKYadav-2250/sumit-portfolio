import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Container from "../components/ui/Container";
import MetaSheet from "../components/ui/MetaSheet";
import ProjectVisual from "../components/ui/ProjectVisual";
import Button from "../components/ui/Button";
import useDocumentMeta from "../hooks/useDocumentMeta";
import { getNextProject, getProject } from "../data/projects";
import { site } from "../data/site";
import NotFound from "./NotFound";

const contents = [
  { id: "overview", label: "Overview" },
  { id: "problem", label: "The problem" },
  { id: "constraints", label: "Constraints" },
  { id: "build", label: "What I built" },
  { id: "decisions", label: "Decisions" },
  { id: "outcome", label: "Outcome" },
  { id: "reflection", label: "What I'd change" },
];

function Block({ id, index, title, children }) {
  return (
    <section id={id} className="scroll-mt-28 border-t border-line pt-6">
      <p className="label">
        {index} / {title}
      </p>
      <h2 className="mt-3 text-2xl tracking-[-0.03em]">{title}</h2>
      <div className="prose-case mt-5">{children}</div>
    </section>
  );
}

export default function CaseStudy() {
  const { slug } = useParams();
  const project = getProject(slug);
  const nextProject = project ? getNextProject(slug) : null;

  useDocumentMeta({
    title: project ? `${project.title} — ${site.name}` : `Not found — ${site.name}`,
    description: project?.summary ?? "The page you are looking for does not exist.",
  });

  if (!project || !nextProject) {
    return <NotFound />;
  }

  return (
    <>
      <article>
        <Container className="pb-16 pt-10 sm:pb-20 sm:pt-14">
          <Link
            to="/#work"
            className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            All work
          </Link>

          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-9">
              <p className="label">
                {project.number} / {project.shortTitle}
              </p>
              <h1 className="mt-4 text-[clamp(2.25rem,5vw,4.25rem)] leading-[1.02] tracking-[-0.05em]">
                {project.title}
              </h1>
              <p className="mt-5 max-w-2xl text-[17px] leading-[1.65] text-muted">
                {project.summary}
              </p>
              <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                {project.stack.join(" · ")}
              </p>
            </div>
          </div>

          <div className="mt-10">
            <MetaSheet
              items={[
                { label: "Role", value: project.role },
                { label: "Timeline", value: project.timeline },
                { label: "Surface", value: project.surface },
                { label: "Status", value: project.status },
              ]}
            />
          </div>

          <figure className="mt-8">
            <ProjectVisual
              project={project}
              priority
              className="aspect-[16/9]"
            />
            <figcaption className="mt-3 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
              {project.visualNote}
            </figcaption>
          </figure>

          <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-10">
            <aside className="hidden lg:col-span-3 lg:block">
              <div className="sticky top-24">
                <p className="label">Contents</p>
                <nav
                  className="mt-4 space-y-2.5 border-l border-line pl-4"
                  aria-label="Case study sections"
                >
                  {contents.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className="block text-sm text-muted transition-colors hover:text-ink"
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>
              </div>
            </aside>

            <div className="space-y-14 lg:col-span-8 lg:col-start-5">
              <Block id="overview" index="01" title="Overview">
                {project.sections.overview.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </Block>

              <Block id="problem" index="02" title="The problem">
                {project.sections.problem.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </Block>

              <Block id="constraints" index="03" title="Constraints">
                {project.sections.constraints.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </Block>

              <Block id="build" index="04" title="What I built">
                <ul>
                  {project.sections.build.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Block>

              <Block id="decisions" index="05" title="Decisions">
                <div className="border-t border-line">
                  {project.sections.decisions.map((decision) => (
                    <div
                      key={decision.title}
                      className="border-b border-line py-5"
                    >
                      <h3 className="text-base font-semibold text-ink">
                        {decision.title}
                      </h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-muted">
                        {decision.body}
                      </p>
                    </div>
                  ))}
                </div>
              </Block>

              <Block id="outcome" index="06" title="Outcome">
                {project.sections.outcome.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </Block>

              <Block id="reflection" index="07" title="What I'd change">
                {project.sections.reflection.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </Block>

              {project.gallery.length > 0 ? (
                <div className="border-t border-line pt-6">
                  <p className="label">Gallery</p>
                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    {project.gallery.map((image) => (
                      <figure key={image.src}>
                        <img
                          src={image.src}
                          alt={image.alt}
                          loading="lazy"
                          className="w-full rounded-lg border border-line"
                        />
                        {image.caption ? (
                          <figcaption className="mt-2 text-xs text-muted">
                            {image.caption}
                          </figcaption>
                        ) : null}
                      </figure>
                    ))}
                  </div>
                </div>
              ) : null}

              {project.links.length > 0 ? (
                <div id="links" className="scroll-mt-28 border-t border-line pt-6">
                  <p className="label">Links</p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    {project.links.map((link) => (
                      <Button
                        key={link.href}
                        href={link.href}
                        variant="secondary"
                        {...(link.external
                          ? { target: "_blank", rel: "noreferrer" }
                          : {})}
                      >
                        {link.label}
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </Button>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </Container>

        <div className="border-t border-line">
          <Container className="py-10">
            <Link
              to={`/work/${nextProject.slug}`}
              className="group flex items-center justify-between gap-6"
            >
              <div>
                <p className="label">Next project</p>
                <h2 className="mt-3 text-2xl transition-colors group-hover:text-accent sm:text-3xl">
                  {nextProject.cardTitle}
                </h2>
              </div>
              <ArrowUpRight
                size={22}
                aria-hidden="true"
                className="shrink-0 text-muted transition-colors group-hover:text-accent"
              />
            </Link>
          </Container>
        </div>
      </article>
    </>
  );
}
