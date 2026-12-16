import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";

const PDF = "/Wilfred_Ayine_Asumboya_CV.pdf";

export const Route = createFileRoute("/cv")({
  head: () => ({
    meta: [
      { title: "CV — Wilfred Ayine Asumboya" },
      { name: "description", content: "Academic CV of Wilfred Ayine Asumboya (PDF)." },
    ],
    links: [{ rel: "canonical", href: "/cv" }],
  }),
  component: CV,
});

function CV() {
  return (
    <>
      <Nav />
      <main className="page">
        <h1>CV</h1>
        <p className="lede">
          <a href={PDF}>Download the PDF</a> (3 pages, updated December 2026).
        </p>
      </main>
      <div className="cv-frame">
        <object data={PDF} type="application/pdf" aria-label="CV of Wilfred Ayine Asumboya">
          <p className="page">
            Your browser can&apos;t show the PDF here. <a href={PDF}>Open it directly</a>.
          </p>
        </object>
      </div>
      <Footer />
    </>
  );
}
