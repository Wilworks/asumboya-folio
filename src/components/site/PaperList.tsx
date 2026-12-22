import { Fragment } from "react";
import { papers, ME } from "@/content/papers";
import { Thumb } from "@/components/site/Thumb";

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
    <div className="rows">
      {papers.map((p) => (
        <article key={p.title} className="row">
          <Thumb src={p.img} alt={p.imgAlt} full={p.imgFull} />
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
            <p className="authors">
              <Authors text={p.authors} />
            </p>
            <p className="venue">
              {p.venue} <span className="note">{p.note}</span>
            </p>
            <p className="summary">{p.short}</p>
            {p.link && (
              <p className="row-links">
                <a href={p.link.href} target="_blank" rel="noopener noreferrer">
                  {p.link.label}
                </a>
              </p>
            )}
            {(p.abstract || p.summary) && (
              <details className="abstract">
                <summary>{p.abstract ? "Abstract (shortened)" : "More detail"}</summary>
                <p>{p.abstract || p.summary}</p>
              </details>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
