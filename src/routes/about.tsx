import { createFileRoute, Link } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import imgAward from "@/assets/amplify-group2-winners.jpg";
import imgTalk from "@/assets/ugaana-talk-speaking.jpg";
import imgTalkGroup from "@/assets/ugaana-talk-group.jpg";
import imgJoyNews from "@/assets/joynews-school-prefect-2018.jpg";
import { JourneyMap } from "@/components/site/JourneyMap";
import { Sidenote } from "@/components/site/Sidenote";
import { awards, mentors, roles } from "@/content/profile";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Wilfred Ayine Asumboya" },
      {
        name: "description",
        content:
          "Background, education, mentors, leadership and awards of Wilfred Ayine Asumboya, Biomedical Engineering, University of Ghana.",
      },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

function About() {
  return (
    <>
      <Nav />
      <main className="page">
        <h1>About</h1>
        <p>
          I was born and raised in Bolgatanga, in northern Ghana, the first in my family to receive
          formal education. Every project I take on is measured against the question of whether it
          would have meant anything to the people I grew up with.
        </p>
        <p>
          Before university I took a gap year. I played the organ in church, taught at a local JHS,
          and played football. I landed on biomedical engineering, and specifically biomedical AI,
          because it sits where rigorous engineering and direct human consequence meet.
        </p>
        <p>
          The infrastructure I want to build won&apos;t be flashy. It will be the kind of quiet
          system that a nurse in a regional hospital reaches for without thinking.
        </p>

        <JourneyMap />

        <h2 id="story">Sharing my story at the University of Ghana</h2>
        <figure className="photo" style={{ margin: "0 0 1rem" }}>
          <img
            src={imgTalk}
            alt="Wilfred speaking with a microphone at the UGAANA event"
            loading="lazy"
          />
          <figcaption className="small muted">
            Speaking at the UGAANA event, College of Humanities, University of Ghana, 16 December
            2026.
          </figcaption>
        </figure>
        <p>
          In December 2026 I was invited to speak at the UGAANA donation, alumni engagement and
          membership event, organised by the University of Ghana&apos;s Students Financial Aid
          Office and attended by the Pro Vice-Chancellor, Prof. Gordon Awandare. They asked me to
          tell my story. It was the first time I had told it from a podium.
        </p>
        <p>
          I told them I started learning to read and write in primary five. I entered Notre Dame
          Seminary SHS at the bottom of my class and taught myself from my brother&apos;s old books.
          I spent a year at home playing keyboard and teaching so I could pay my own first-year
          fees. My father moved to Accra to weave baskets and support me. And this year I was one of
          25 students in the world selected for the Optica Amplify Optics Immersion in New York,
          where I represented the University of Ghana.
        </p>
        <p>
          For me, the story is not only mine. Only three of the people I grew up with made it to
          university, and I&apos;m the first in my family to get a formal education. I believe the
          biggest gap between children up north and children down south is exposure to what&apos;s
          possible. When opportunity is there, it changes everything. When it isn&apos;t, that
          explains everything.
        </p>
        <p>
          That&apos;s what I wanted the room to take away. Scholarships, mentors and one teacher who
          takes time with a struggling child can change where a life goes. I&apos;m proof of what
          the University of Ghana&apos;s support makes possible.
        </p>
        <p>
          I&apos;m building medical AI so that care reaches people like the ones I grew up with. I
          want a child from where I come from to walk into any room in the world and never question
          whether they belong.
        </p>
        <figure className="photo" style={{ margin: "0 0 1rem" }}>
          <img
            src={imgTalkGroup}
            alt="Wilfred with Prof. Gordon Awandare and other dignitaries after the talk"
            loading="lazy"
          />
          <figcaption className="small muted">
            With Prof. Gordon Awandare, Pro Vice-Chancellor of the University of Ghana, and other
            dignitaries after the talk.
          </figcaption>
        </figure>

        <p className="small">
          GhanaWeb&apos;s{" "}
          <a
            href="https://www.ghanaweb.com/GhanaHomePage/pressreleases/UG-alumni-support-scholarships-donate-Braille-laptops-to-students-2067047"
            target="_blank"
            rel="noopener noreferrer"
          >
            report on the event
          </a>
          , 21 December 2026.
        </p>

        <h2 id="school">Speaking up for my school</h2>
        <figure className="photo" style={{ margin: "0 0 1rem" }}>
          <img
            src={imgJoyNews}
            alt="A young Wilfred in school uniform speaking to Joy News outside his school"
            loading="lazy"
          />
          <figcaption className="small muted">
            Speaking to Joy News as school prefect, September 2018. Still from the Joy News report.
          </figcaption>
        </figure>
        <p>
          I was school prefect at Bolgatanga Preparatory Model Junior High School when engineers
          declared our building unsafe, in September 2018, and we were moved out. Joy News came to
          report on it. I told them there were 50 to 60 of us in one half of a divided classroom,
          that it was hard to learn there, and that it would affect our final exams.
        </p>
        <p>
          <a
            href="https://www.facebook.com/maestroSore/videos/watch-and-tag-an-old-student-of-bolga-preparatory-school-they-need-to-see-thisit/10212983889532859/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Watch the Joy News report
          </a>{" "}
          by Albert Sore, 19 September 2018. I start speaking at 3:14.
        </p>

        <h2>Education</h2>
        <ul className="dated">
          <li>
            <span>
              <strong>University of Ghana</strong>, BSc Biomedical Engineering (Level 400).
              Dean&apos;s Honour List L100–L300. UGAANA Scholar.
            </span>
            <span className="when">expected 2028</span>
          </li>
          <li>
            <span>
              <strong>Notre Dame Seminary SHS</strong>, Navrongo. General Science, WASSCE aggregate
              7.
            </span>
            <span className="when">2023</span>
          </li>
        </ul>

        <h2>Optica Amplify Optics Immersion, 2026</h2>
        <p>
          Optica selected me as one of 25 students worldwide for the Amplify Optics Immersion in
          Rochester, New York, for work on a low-cost Fourier ptychography microscope. Our group
          received the Best Presentation Award. The most useful part was one-on-one time with Prof.
          Kimani Toussaint (Brown), Prof. Hong Hua (Arizona), Prof. Gilberto Brambilla (Southampton)
          and Dr. Joshua Burrow. Two things I took home: check the physical assumptions before
          building a model to correct a measurement, and computation can only recover what the
          optics actually captured.
        </p>
        <Sidenote>
          The low-cost Fourier ptychography microscope I went there with is the one I am building
          with the Medirevs team at the University of Ghana.
        </Sidenote>
        <figure className="photo" style={{ margin: "0 0 1rem" }}>
          <img
            src={imgAward}
            alt="Group 2 with the Best Presentation Award at Amplify Optics 2026"
            loading="lazy"
          />
          <figcaption className="small muted">
            Group 2, Best Presentation Award, Amplify Optics 2026.
          </figcaption>
        </figure>

        <h2>Mentors</h2>
        <ul className="plain">
          {mentors.map(([name, inst, desc]) => (
            <li key={name}>
              <strong>{name}</strong>, {inst}. {desc}
            </li>
          ))}
        </ul>

        <h2 id="leadership">Leadership and service</h2>
        <ul className="dated">
          {roles.map(([r, when]) => (
            <li key={r}>
              <span>{r}</span>
              <span className="when">{when}</span>
            </li>
          ))}
        </ul>

        <h2>Awards</h2>
        <ul className="dated">
          {awards.map(([a, when]) => (
            <li key={a}>
              <span>{a}</span>
              <span className="when">{when}</span>
            </li>
          ))}
        </ul>

        <h2>Outside work</h2>
        <p>
          I play the piano and organ at church and university events, and I captain my
          department&apos;s football team. There are more photos in the{" "}
          <Link to="/gallery">gallery</Link>.
        </p>

        <h2 id="contact">Contact</h2>
        <p>
          Email <a href="mailto:wilfredasumboya@gmail.com">wilfredasumboya@gmail.com</a>. Also on{" "}
          <a href="https://github.com/Wilworks">GitHub</a>,{" "}
          <a href="https://linkedin.com/in/asumboya-wilfred-573321283">LinkedIn</a> and{" "}
          <a href="https://orcid.org/0009-0004-8874-6209">ORCID</a>.
        </p>
      </main>
      <Footer />
    </>
  );
}
