import { createFileRoute, Link } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { PaperList } from "@/components/site/PaperList";
import photo from "@/assets/wilfred-lab.jpg";
import { FPMReveal } from "@/components/site/FPMReveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Wilfred Ayine Asumboya" },
      {
        name: "description",
        content:
          "Biomedical engineering student at the University of Ghana working on machine learning for medical imaging and clinical prediction.",
      },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

const selectedProjects = [
  {
    title: "DermaDetect",
    href: "https://huggingface.co/spaces/WilfredAyine/DermaDetect",
    note: "Skin disease classifier (DINOv2, ONNX) served as a Django API with PDF referrals.",
  },
  {
    title: "DeepMammo inference API",
    href: "https://huggingface.co/spaces/WilfredAyine/deepmammo",
    note: "Segmentation, classification and Grad-CAM from one request, with a PDF report.",
  },
];

function Index() {
  return (
    <>
      <Nav />
      <main className="page">
        <section className="intro">
          <FPMReveal src={photo} alt="Wilfred Ayine Asumboya" />
          <div>
            <h1>Wilfred Ayine Asumboya</h1>
            <p className="role">Biomedical Engineering, University of Ghana</p>
            <p>
              I am a Level 400 biomedical engineering student. I work on machine learning for
              medical imaging and clinical prediction, mostly with Dr. Cletus Fiifi Adams, and I
              lead the AI team at INNOGEN.
            </p>
            <p>
              I grew up in Bolgatanga, in northern Ghana. The hospitals I have seen there don&apos;t
              need bleeding-edge novelty. They need systems that survive low bandwidth, imperfect
              data, and the long arc of deployment.
            </p>
            <div className="links">
              <a href="mailto:wilfredasumboya@gmail.com">Email</a>
              <Link to="/cv">CV</Link>
              <a href="https://github.com/Wilworks">GitHub</a>
              <a href="https://huggingface.co/WilfredAyine">Hugging Face</a>
              <a href="https://linkedin.com/in/asumboya-wilfred-573321283">LinkedIn</a>
              <a href="https://orcid.org/0009-0004-8874-6209">ORCID</a>
            </div>
          </div>
        </section>

        <h2>Papers</h2>
        <PaperList />
        <p>
          <Link to="/research">More about my research</Link>
        </p>

        <h2>Selected projects</h2>
        {selectedProjects.map((p) => (
          <div key={p.title} className="entry compact">
            <h3>
              <a href={p.href} target="_blank" rel="noopener noreferrer">
                {p.title}
              </a>
            </h3>
            <div className="meta">{p.note}</div>
          </div>
        ))}
        <p>
          <Link to="/projects">All projects</Link>
        </p>

        <h2>Recent</h2>
        <ul className="dated">
          <li>
            <span>
              Invited by the University of Ghana to share my journey, from learning to read in
              primary five to representing UG in New York. <Link to="/about" hash="story">Read it</Link>
            </span>
            <span className="when">Dec 2026</span>
          </li>
          <li>
            <span>
              Best Presentation Award (Group 2) at the Optica Amplify Optics Immersion, Rochester
              NY.
            </span>
            <span className="when">Sep 2026</span>
          </li>
          <li>
            <span>
              First-author preprint on comorbidity structure as an inductive bias posted on
              bioRxiv.
            </span>
            <span className="when">Jun 2026</span>
          </li>
        </ul>
      </main>
      <Footer />
    </>
  );
}
