import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/notes")({
  head: () => ({
    meta: [
      { title: "Notes — Wilfred Ayine Asumboya" },
      { name: "description", content: "Short dated notes on what I am working on." },
    ],
    links: [{ rel: "canonical", href: "/notes" }],
  }),
  component: Notes,
});

// Newest first. Keep each note short and true; no unpublished numbers.
const notes: { when: string; text: string }[] = [
  {
    when: "Dec 2026",
    text: "Submitted three papers to Deep Learning Indaba 2027: maternal health modelling on the Ghana DHS surveys, lesion occlusion in mammography, and shared representations in multi-task mammography. They are under blind review, so the details stay off this page until decisions are out.",
  },
  {
    when: "Dec 2026",
    text: "Reconstructed our microscope team's first three full datasets with Fourier ptychography: Allium epidermis, Zea mays seed and earthworm.",
  },
  {
    when: "16 Dec 2026",
    text: "Told my story from a podium for the first time, at the University of Ghana's UGAANA event, with the Pro Vice-Chancellor in the room.",
  },
  {
    when: "Dec 2026",
    text: "Rebuilt this site. Took out the template look and the AI-made images.",
  },
  {
    when: "Dec 2026",
    text: "Lesion occlusion study: my CBIS-DDSM models failed on an external set (CDD-CESM, from Cairo). Fine-tuning on it now, then hiding the lesions to see whether the model still calls cancer when the cancer is gone. I will report every step, the failure included.",
  },
  {
    when: "Dec 2026",
    text: "Writing the comorbidity work up as a null-results paper, with the later DRRisk runs folded in.",
  },
  {
    when: "Dec 2026",
    text: "PreFuse (prostate MRI, PI-CAI): the gain from the retrieval arms did not hold. Paused for exams.",
  },
  {
    when: "28 Sep 2026",
    text: "Optica Amplify Optics Immersion in Rochester, New York. Our group won the Best Presentation Award.",
  },
  {
    when: "18 Jun 2026",
    text: "Posted my first preprint on bioRxiv, on comorbidity structure as an inductive bias.",
  },
  {
    when: "Jun 2026",
    text: "After Prof. Ramakrishnan's review, extended the comorbidity study to 20 seeds and three CRF ablations. The CRF advantage did not hold, and a deliberately wrong prior did as well as the right one.",
  },
];

function Notes() {
  return (
    <>
      <Nav />
      <main className="page">
        <h1>Notes</h1>
        <p className="lede">What I am working on, in short dated notes. Newest first.</p>
        <ol className="notes">
          {notes.map((n, i) => (
            <li key={i}>
              <span className="when">{n.when}</span>
              <p>{n.text}</p>
            </li>
          ))}
        </ol>
      </main>
      <Footer />
    </>
  );
}
