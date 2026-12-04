import Hero from "../components/home/Hero";
import WorkIndex from "../components/home/WorkIndex";
import About from "../components/home/About";
import Experience from "../components/home/Experience";
import Contact from "../components/home/Contact";
import useDocumentMeta from "../hooks/useDocumentMeta";
import { site } from "../data/site";

export default function Home() {
  useDocumentMeta({
    title: `${site.name} — ${site.role}`,
    description:
      "Sumit Kumar Yadav is a full-stack engineer building Flutter and Node.js software for mobile products and industrial systems. Selected work and case studies.",
  });

  return (
    <>
      <Hero />
      <WorkIndex />
      <About />
      <Experience />
      <Contact />
    </>
  );
}
