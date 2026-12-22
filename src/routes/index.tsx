import type { ReactNode } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { PaperList } from "@/components/site/PaperList";
import { roles } from "@/content/profile";
import photo from "@/assets/wilfred-lab.jpg";
import { ScaleStrip } from "@/components/site/ScaleStrip";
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

const news: { when: string; text: ReactNode }[] = [
  {
    when: "Dec 2026",
    text: (
      <>
        Led the Medirevs team in a <strong>live demonstration</strong> of our low-cost Fourier
        ptychographic microscope to Prof. Elsie Effah Kaufmann.{" "}
        <Link to="/research" hash="microscope">
          About the microscope
        </Link>
      </>
    ),
  },
  {
    when: "Dec 2026",
    text: (
      <>
        Invited by the University of Ghana to share my journey, from learning to read in primary
        five to representing UG in New York.{" "}
        <Link to="/about" hash="story">
          Read it
        </Link>
      </>
    ),
  },
  {
    when: "Sep 2026",
    text: (
      <>
        <strong>Best Presentation Award</strong> (Group 2) at the Optica Amplify Optics Immersion,
        Rochester NY.
      </>
    ),
  },
  {
    when: "Jun 2026",
    text: (
      <>
        First-author preprint on <strong>comorbidity structure as an inductive bias</strong> posted
        on bioRxiv.
      </>
    ),
  },
];

function Index() {
  return (
    <>
      <Nav />
      <main className="page">
        <section className="intro">
          <FPMReveal src={photo} alt="Wilfred Ayine Asumboya" posY={0.2} />
          <div className="intro-copy">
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

        <ScaleStrip />

        <h2>News</h2>
        <ul className="dated">
          {news.map((n, i) => (
            <li key={i}>
              <span>{n.text}</span>
              <span className="when">{n.when}</span>
            </li>
          ))}
        </ul>

        <div className="heading-row" id="publications">
          <h2>Publications and manuscripts</h2>
          <Link to="/research">More about my research</Link>
        </div>
        <PaperList />

        <div className="heading-row">
          <h2>Leadership and teaching</h2>
          <Link to="/about" hash="leadership">
            Full list
          </Link>
        </div>
        <div className="two-columns">
          <div>
            <h3>Leadership</h3>
            <ul className="plain">
              {roles.slice(0, 5).map(([role, when]) => (
                <li key={role}>
                  {role} <span className="muted">({when})</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Teaching</h3>
            <p>
              I volunteered as a teacher at Bolgatanga Model JHS from 2019 to 2024, and I support
              about 15 students as a peer mentor at Mentereon.
            </p>
          </div>
        </div>
        <p className="recognition">
          <strong>Selected recognition:</strong>{" "}
          <span className="note">Best Presentation Award</span>, Optica Amplify 2026 (Group 2);
          Dean&apos;s Honour List, Levels 100 to 300; UGAANA Scholar, 2024; NSMQ Upper East Regional
          winner and national 1/8 finalist, 2022.
        </p>
        <p className="software-line">
          <strong>Software:</strong>{" "}
          <a href="https://huggingface.co/spaces/WilfredAyine/deepmammo">DeepMammo API</a>,{" "}
          <a href="https://huggingface.co/spaces/WilfredAyine/DermaDetect">DermaDetect</a> and{" "}
          <Link to="/projects">other projects</Link>.
        </p>
      </main>
      <Footer />
    </>
  );
}
