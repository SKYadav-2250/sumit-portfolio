import Container from "../ui/Container";
import Section from "../ui/Section";
import SectionHead from "../ui/SectionHead";
import Reveal from "../ui/Reveal";
import { experience, education, site } from "../../data/site";

export default function Experience() {
  return (
    <Section id="experience">
      <Container>
        <SectionHead
          index="03"
          eyebrow="Experience"
          title="Where I've worked."
          intro="Production work, internships, and client projects. The through line is building software that has to hold up outside a demo."
        />

        <div className="mt-12">
          {experience.map((job, index) => (
            <Reveal key={`${job.company}-${job.period}`} delay={index * 50}>
              <div className="grid gap-3 border-t border-line py-6 md:grid-cols-12 md:gap-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted md:col-span-2 md:pt-1">
                  {job.period}
                </p>
                <div className="md:col-span-4">
                  <h3 className="text-base font-semibold">{job.role}</h3>
                  <p className="mt-0.5 text-sm text-muted">
                    {job.company} · {job.location}
                  </p>
                </div>
                <p className="text-sm leading-relaxed text-muted md:col-span-4">
                  {job.note}
                </p>
                <p className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.12em] text-muted md:col-span-2 md:pt-1">
                  {job.stack.slice(0, 3).join(" · ")}
                </p>
              </div>
            </Reveal>
          ))}

          <Reveal>
            <div className="grid gap-3 border-y border-line py-6 md:grid-cols-12 md:gap-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted md:col-span-2 md:pt-1">
                {education.period}
              </p>
              <div className="md:col-span-4">
                <h3 className="text-base font-semibold">{education.degree}</h3>
                <p className="mt-0.5 text-sm text-muted">{education.institution}</p>
              </div>
              <p className="text-sm leading-relaxed text-muted md:col-span-4">
                Data structures, algorithms, operating systems, databases, computer
                networks, and software engineering.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-6">
          <a
            href={site.resume}
            download="Sumit_Resume.pdf"
            className="text-sm text-ink underline decoration-line underline-offset-4 transition-colors hover:decoration-accent"
          >
            Download the full résumé (PDF)
          </a>
        </div>
      </Container>
    </Section>
  );
}
