import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { courseProjects } from "@/content/coursework";
import { Thumb } from "@/components/site/Thumb";
import { Sidenote } from "@/components/site/Sidenote";

import imgDermaUi from "@/assets/project-dermadetect-ui.png";
import imgDermaReport from "@/assets/project-dermadetect-report.png";
import imgMammoUi from "@/assets/project-deepmammo-ui.png";
import imgMammoReport from "@/assets/project-deepmammo-report.png";
import imgBems from "@/assets/figures/bems-architecture.png";
import imgFieldTest from "@/assets/field-test-dr-cletus.jpg";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — Wilfred Ayine Asumboya" },
      {
        name: "description",
        content:
          "Software I have built (clinical AI inference services, an equipment management app) and engineering design coursework.",
      },
    ],
    links: [{ rel: "canonical", href: "/projects" }],
  }),
  component: Projects,
});

interface Software {
  title: string;
  desc: string;
  tech: string;
  link?: { href: string; label: string };
  shots?: { src: string; alt: string }[];
  photo?: { src: string; alt: string };
  aside?: string;
}

const software: Software[] = [
  {
    title: "DermaDetect",
    desc: "Production Django + DRF inference API wrapping a DINOv2-Base vision model fine-tuned on 31 skin disease classes, exported to ONNX for lightweight CPU deployment. Integrates Groq Llama 3.3 70B for structured dermatology reports and ReportLab-generated PDF clinical referrals. Deployed on Hugging Face Spaces via Docker.",
    tech: "Django, DRF, DINOv2, ONNX Runtime, Grad-CAM, Groq LLM, Docker",
    link: {
      href: "https://huggingface.co/spaces/WilfredAyine/DermaDetect",
      label: "Live demo on Hugging Face",
    },
    shots: [
      { src: imgDermaUi, alt: "DermaDetect web interface" },
      { src: imgDermaReport, alt: "DermaDetect PDF clinical referral" },
    ],
  },
  {
    title: "DeepMammo inference API and PDF reports",
    desc: "Full-stack clinical AI inference system wrapping the DeepMammo mammography model as a production REST API. Returns abnormality type, pathology prediction, segmentation mask, Grad-CAM saliency, structured clinical report, and automated PDF from a single POST request. ONNX export cut the Docker image size by about 800 MB.",
    tech: "PyTorch, ONNX, Django, DRF, Groq LLM, ReportLab, Docker",
    link: {
      href: "https://huggingface.co/spaces/WilfredAyine/deepmammo",
      label: "Live demo on Hugging Face",
    },
    aside: "Exporting to ONNX took PyTorch out of the runtime, so the API runs on a plain CPU.",
    shots: [
      { src: imgMammoUi, alt: "DeepMammo web interface" },
      { src: imgMammoReport, alt: "DeepMammo PDF report" },
    ],
  },
  {
    title: "BEMS-Lite: biomedical equipment management system",
    desc: "Offline-first desktop application for hospital biomedical engineering departments. Full-lifecycle equipment management, PM scheduling, and fault ticketing with background Turso cloud sync. Includes role-based access, Chart.js management dashboards, and automated PDF/Excel reporting. Packaged as a standalone Windows executable.",
    tech: "Flask, SQLite, Turso libSQL, Chart.js",
    shots: [
      { src: imgBems, alt: "BEMS-Lite architecture: offline desktop app that syncs to the cloud" },
    ],
  },
  {
    title: "Edge computer vision depth gate and livestock counter",
    desc: "Field-tested real-time edge computer vision pipeline for agricultural throughput monitoring with Dr. Cletus Fiifi Adams. Frontal depth estimation, 3D gate boundary filtering (Z = 3.0 m cut-off), automated human suppression (0.88 threshold), and multi-target trajectory tracking at about 10 FPS under dust and variable lighting. Details on the research page.",
    tech: "OpenCV, PyTorch, depth estimation, Python",
    photo: { src: imgFieldTest, alt: "Live output of the gate counter during the field test" },
    aside: "Real field conditions: dust, changing light and people walking through the frame.",
  },
];

function Projects() {
  return (
    <>
      <Nav />
      <main className="page">
        <h1>Projects</h1>
        <p className="lede">Software I have built, and engineering design work from my courses.</p>

        <h2>Software</h2>
        <div className="rows">
          {software.map((p) => (
            <article key={p.title} className="row top">
              <div className="thumbs">
                {p.shots?.map((s) => (
                  <Thumb key={s.alt} src={s.src} alt={s.alt} />
                ))}
                {p.photo && <Thumb src={p.photo.src} alt={p.photo.alt} />}
              </div>
              <div className="row-copy">
                <h3>
                  {p.link ? (
                    <a href={p.link.href} target="_blank" rel="noopener noreferrer">
                      {p.title}
                    </a>
                  ) : (
                    p.title
                  )}
                </h3>
                <p className="venue">{p.tech}</p>
                <p className="body">{p.desc}</p>
                {p.aside && <Sidenote>{p.aside}</Sidenote>}
                {p.link && (
                  <p className="row-links">
                    <a href={p.link.href} target="_blank" rel="noopener noreferrer">
                      {p.link.label}
                    </a>
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>

        <h2 id="design">Engineering design (coursework)</h2>
        <div className="rows">
          {courseProjects.map((c) => (
            <article key={c.id} id={c.id} className="row top">
              <Thumb src={c.img} alt={c.imgAlt || c.title} photo={!c.figure} pos={c.imgPos} />
              <div className="row-copy">
                <h3>{c.title}</h3>
                <p className="venue">
                  {c.course} · {c.team}
                </p>
                <p className="body">
                  <strong>Problem.</strong> {c.problem}
                </p>
                <p className="body">
                  <strong>Solution.</strong> {c.solution}
                </p>
                <details className="abstract">
                  <summary>Specifications and design process</summary>
                  <ul>
                    {[...c.specs, ...c.highlights].map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </details>
              </div>
            </article>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
