import { createFileRoute, Link } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { courseProjects } from "@/content/coursework";
import { Thumb } from "@/components/site/Thumb";
import { Sidenote } from "@/components/site/Sidenote";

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
  short: string;
  desc: string;
  tech: string;
  link?: { href: string; label: string };
  shots?: { src: string; alt: string }[];
  photo?: { src: string; alt: string };
  aside?: string;
}

const software: Software[] = [
  {
    title: "DeepMammo inference API and PDF reports",
    short: "Serves the DeepMammo model from one request",
    desc: "Full-stack clinical AI inference system wrapping the DeepMammo mammography model as a production REST API. Returns abnormality type, pathology prediction, segmentation mask, Grad-CAM saliency, structured clinical report, and automated PDF from a single POST request. ONNX export cut the Docker image size by about 800 MB.",
    tech: "PyTorch, ONNX, Django, DRF, Groq LLM, ReportLab, Docker",
    link: {
      href: "https://huggingface.co/spaces/WilfredAyine/deepmammo",
      label: "Live demo on Hugging Face",
    },
    aside: "Exporting to ONNX took PyTorch out of the runtime, so the API runs on a plain CPU.",
  },
  {
    title: "DermaDetect",
    short: "Skin disease classifier covering 31 classes",
    desc: "Production Django + DRF inference API wrapping a DINOv2-Base vision model fine-tuned on 31 skin disease classes, exported to ONNX for lightweight CPU deployment. Integrates Groq Llama 3.3 70B for structured dermatology reports and ReportLab-generated PDF clinical referrals. Deployed on Hugging Face Spaces via Docker.",
    tech: "Django, DRF, DINOv2, ONNX Runtime, Grad-CAM, Groq LLM, Docker",
    link: {
      href: "https://huggingface.co/spaces/WilfredAyine/DermaDetect",
      label: "Live demo on Hugging Face",
    },
  },
  {
    title: "BEMS-Lite: biomedical equipment management system",
    short: "Offline equipment records for hospital engineering units",
    desc: "Offline-first desktop application for hospital biomedical engineering departments. Full-lifecycle equipment management, PM scheduling, and fault ticketing with background Turso cloud sync. Includes role-based access, Chart.js management dashboards, and automated PDF/Excel reporting. Packaged as a standalone Windows executable.",
    tech: "Flask, SQLite, Turso libSQL, Chart.js",
    shots: [
      { src: imgBems, alt: "BEMS-Lite architecture: offline desktop app that syncs to the cloud" },
    ],
  },
  {
    title: "Edge computer vision depth gate and livestock counter",
    short: "Field-tested counting from a single camera",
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
        <p className="lede">
          My main work is <Link to="/research">research</Link>. This is the software and course
          design behind it. Click a line to open it.
        </p>

        <h2>Software</h2>
        <div className="folds">
          {software.map((p) => (
            <details key={p.title} className="fold">
              <summary>
                <strong>{p.title}</strong> <span className="muted">{p.short}</span>
              </summary>
              <div className="fold-body">
                <p className="venue">{p.tech}</p>
                <p>{p.desc}</p>
                {p.aside && <Sidenote>{p.aside}</Sidenote>}
                {p.shots?.map((s) => (
                  <Thumb key={s.alt} src={s.src} alt={s.alt} />
                ))}
                {p.photo && <Thumb src={p.photo.src} alt={p.photo.alt} />}
                {p.link && (
                  <p>
                    <a href={p.link.href} target="_blank" rel="noopener noreferrer">
                      {p.link.label}
                    </a>
                  </p>
                )}
              </div>
            </details>
          ))}
        </div>

        <h2 id="design">Engineering design (coursework)</h2>
        <div className="folds">
          {courseProjects.map((c) => (
            <details key={c.id} id={c.id} className="fold">
              <summary>
                <strong>{c.title}</strong> <span className="muted">{c.course.split(":")[0]}</span>
              </summary>
              <div className="fold-body">
                <p className="venue">
                  {c.course} · {c.team}
                </p>
                <p>
                  <strong>Problem.</strong> {c.problem}
                </p>
                <p>
                  <strong>Solution.</strong> {c.solution}
                </p>
                <Thumb src={c.img} alt={c.imgAlt || c.title} photo={!c.figure} pos={c.imgPos} />
                <ul>
                  {[...c.specs, ...c.highlights].map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            </details>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
