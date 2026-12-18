import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { PaperList } from "@/components/site/PaperList";
import { SeedChart } from "@/components/site/SeedChart";
import { Sidenote } from "@/components/site/Sidenote";
import { research, type Status } from "@/content/research";

export const Route = createFileRoute("/research")({
  head: () => ({
    meta: [
      { title: "Research — Wilfred Ayine Asumboya" },
      {
        name: "description",
        content:
          "Research in clinical machine learning, mammography, maternal health, edge computer vision and computational microscopy.",
      },
    ],
    links: [{ rel: "canonical", href: "/research" }],
  }),
  component: Research,
});

const groups: { status: Status; heading: string }[] = [
  { status: "Under Review", heading: "Under review" },
  { status: "Ongoing", heading: "Ongoing" },
  { status: "Completed", heading: "Completed" },
];

function Research() {
  return (
    <>
      <Nav />
      <main className="page">
        <h1>Research</h1>
        <p className="lede">
          Machine learning for medical imaging and clinical prediction, and some physical
          sensing work. Most of it is supervised by Dr. Cletus Fiifi Adams at the University of
          Ghana.
        </p>

        <h2>Papers</h2>
        <PaperList />

        {groups.map((g) => {
          const items = research.filter((r) => r.status === g.status);
          if (!items.length) return null;
          return (
            <section key={g.status}>
              <h2>{g.heading}</h2>
              {items.map((r) => (
                <article key={r.title} className="entry">
                  <h3>{r.title}</h3>
                  <div className="meta">
                    {r.supervisor}
                    <br />
                    {r.meta}
                  </div>
                  <p>{r.desc}</p>
                  <p className="result">{r.key}</p>
                  {r.title.startsWith("Comorbidity-Aware") && (
                    <>
                      <Sidenote>
                        The advantage in my preprint did not survive twenty seeds. I report it anyway: a
                        result that disappears under a fair test is still a result.
                      </Sidenote>
                      <SeedChart />
                    </>
                  )}
                  {r.title.startsWith("Edge Computer Vision") && (
                    <Sidenote>This photo is the real field test, dust and all.</Sidenote>
                  )}
                  {r.img && (
                    <figure className={r.status === "Under Review" ? undefined : "photo"}>
                      <img src={r.img} alt={r.caption || r.title} loading="lazy" />
                      {r.caption && <figcaption>{r.caption}</figcaption>}
                    </figure>
                  )}
                </article>
              ))}
            </section>
          );
        })}
      </main>
      <Footer />
    </>
  );
}
