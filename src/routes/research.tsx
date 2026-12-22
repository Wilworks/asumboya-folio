import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { PaperList } from "@/components/site/PaperList";
import { SeedChart } from "@/components/site/SeedChart";
import { Thumb } from "@/components/site/Thumb";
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
  { status: "Accepted", heading: "Accepted" },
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
          Machine learning for medical imaging and clinical prediction, and some physical sensing
          work. Most of it is supervised by Dr. Cletus Fiifi Adams at the University of Ghana.
        </p>

        <h2>Publications and manuscripts</h2>
        <PaperList />

        {groups.map((g) => {
          const items = research.filter((r) => r.status === g.status);
          if (!items.length) return null;
          return (
            <section key={g.status}>
              <h2>{g.heading}</h2>
              <div className="rows">
                {items.map((r) => (
                  <article
                    key={r.title}
                    id={r.id}
                    className={r.img ? "row top" : "row top no-figure"}
                  >
                    <Thumb src={r.img} alt={r.caption || r.title} full={r.imgFull} />
                    <div className="row-copy">
                      <h3>{r.title}</h3>
                      <p className="authors">{r.supervisor}</p>
                      <p className="venue">{r.meta}</p>
                      <p className="body">{r.desc}</p>
                      <p className="body">
                        <span className="note">Key point:</span> {r.key}
                      </p>
                      {r.title.startsWith("Comorbidity-Aware") && (
                        <>
                          <Sidenote>
                            The advantage in my preprint did not survive twenty seeds. I report it
                            anyway: a result that disappears under a fair test is still a result.
                          </Sidenote>
                          <SeedChart />
                        </>
                      )}
                      {r.title.startsWith("Edge Computer Vision") && (
                        <Sidenote>This photo is the real field test, dust and all.</Sidenote>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </section>
          );
        })}
      </main>
      <Footer />
    </>
  );
}
