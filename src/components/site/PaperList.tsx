import { Fragment } from "react";
import { papers, ME } from "@/content/papers";

function Authors({ text }: { text: string }) {
  const parts = text.split(", ");
  return (
    <>
      {parts.map((a, i) => (
        <Fragment key={a}>
          {ME.includes(a) ? <strong>{a}</strong> : a}
          {i < parts.length - 1 ? ", " : ""}
        </Fragment>
      ))}
    </>
  );
}

export function PaperList() {
  return (
    <ol className="papers">
      {papers.map((p) => (
        <li key={p.title}>
          <span className="paper-title">{p.title}</span>
          <br />
          <Authors text={p.authors} />
          <br />
          <span className="muted">
            {p.status}, {p.year}.
          </span>
          {p.link && (
            <>
              {" "}
              <a href={p.link.href} target="_blank" rel="noopener noreferrer">
                {p.link.label}
              </a>
            </>
          )}
        </li>
      ))}
    </ol>
  );
}
