import Container from "../ui/Container";
import Section from "../ui/Section";
import SectionHead from "../ui/SectionHead";
import Reveal from "../ui/Reveal";
import { toolkit } from "../../data/site";

export default function About() {
  return (
    <Section id="about">
      <Container>
        <SectionHead index="02" eyebrow="About" title="A little context." />

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-7">
            <div className="space-y-5 text-[17px] leading-[1.7] text-muted">
              <p>
                I'm Sumit, a full-stack engineer based in Ludhiana, India. At PCS I
                build the software layer between industrial PLCs and the people who
                run them: Flutter dashboards, Node services, Modbus TCP polling, and
                the VPN plumbing in between.
              </p>
              <p>
                Before that I shipped{" "}
                <span className="text-ink">Ophiz</span> to Google Play as a Flutter
                intern at TerraBiz, built{" "}
                <span className="text-ink">TellMe</span>, a real-time messenger
                across mobile and web, and studied computer science at PCTE.
              </p>
              <p>
                I like systems that stay understandable when something goes wrong:
                clear boundaries, honest error states, and interfaces that show
                what the machine is actually doing.
              </p>
            </div>
          </Reveal>

          <Reveal delay={80} className="lg:col-span-4 lg:col-start-9">
            <p className="label">Toolkit</p>
            <dl className="mt-4 border-t border-line">
              {toolkit.map((group) => (
                <div
                  key={group.label}
                  className="grid grid-cols-3 gap-3 border-b border-line py-3"
                >
                  <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                    {group.label}
                  </dt>
                  <dd className="col-span-2 text-sm leading-relaxed text-ink">
                    {group.items.join(", ")}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
