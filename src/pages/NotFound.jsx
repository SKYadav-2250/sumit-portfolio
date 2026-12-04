import Container from "../components/ui/Container";
import Button from "../components/ui/Button";
import useDocumentMeta from "../hooks/useDocumentMeta";
import { site } from "../data/site";

export default function NotFound() {
  useDocumentMeta({
    title: `Not found — ${site.name}`,
    description: "The page you are looking for does not exist.",
  });

  return (
    <section className="py-28 sm:py-36">
      <Container>
        <p className="label">404</p>
        <h1 className="mt-5 max-w-2xl text-[clamp(2.25rem,5vw,4rem)] leading-[1.02]">
          This page doesn't exist.
        </h1>
        <p className="mt-5 max-w-md text-[15px] leading-relaxed text-muted">
          The link may be old, or the project may have moved. The work is still on
          the home page.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button to="/">Back to home</Button>
          <Button to="/#work" variant="secondary">
            View selected work
          </Button>
        </div>
      </Container>
    </section>
  );
}
