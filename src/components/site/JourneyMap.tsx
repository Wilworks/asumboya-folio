import { useEffect, useRef } from "react";

const stops = [
  { x: 70, y: 60, name: "Bolgatanga", note: "grew up here", when: "to 2023" },
  { x: 170, y: 170, name: "Accra", note: "University of Ghana", when: "2024 –" },
  { x: 560, y: 70, name: "Rochester, NY", note: "Optica Amplify", when: "Sep 2026" },
];

/** A hand-drawn route; drawn in once when it scrolls into view. Not to scale. */
export function JourneyMap() {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.classList.add("pending");
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.remove("pending");
          el.classList.add("draw");
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <figure className="journey">
      <svg
        ref={ref}
        viewBox="0 0 640 240"
        role="img"
        aria-label="Route from Bolgatanga to Accra to Rochester, New York"
      >
        <path
          className="route"
          pathLength={1}
          d="M70 60 C 60 110, 120 150, 170 170 C 280 215, 420 210, 560 70"
        />
        {stops.map((s, i) => (
          <g key={s.name} className="stop" style={{ animationDelay: `${0.2 + i * 0.6}s` }}>
            <circle cx={s.x} cy={s.y} r={5} />
            <text
              x={s.x + [12, -8, -14][i]}
              y={i === 1 ? s.y + 24 : s.y - 10}
              textAnchor={i === 0 ? "start" : "end"}
              className="place"
            >
              {s.name}
            </text>
            <text
              x={s.x + [12, -8, -14][i]}
              y={i === 1 ? s.y + 41 : s.y + 8}
              textAnchor={i === 0 ? "start" : "end"}
              className="what"
            >
              {s.note} · {s.when}
            </text>
          </g>
        ))}
      </svg>
      <figcaption>Not to scale.</figcaption>
    </figure>
  );
}
