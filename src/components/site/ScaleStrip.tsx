import { Link } from "@tanstack/react-router";
import breast from "@/assets/figures/tile-breast.jpg";
import prostate from "@/assets/figures/tile-prostate.jpg";
import sherd from "@/assets/figures/tile-sherd.jpg";
import cells from "@/assets/figures/tile-cells.jpg";

const tiles = [
  {
    to: "deepmammo",
    src: breast,
    what: "Breast",
    how: "Mammography",
    alt: "Mammogram from the public CBIS-DDSM dataset",
  },
  {
    to: "prefuse",
    src: prostate,
    what: "Prostate",
    how: "MRI",
    alt: "T2-weighted MRI from the public PI-CAI dataset",
  },
  {
    to: "ceramics",
    src: sherd,
    what: "17th-century pottery",
    how: "CT",
    alt: "CT scan of a broken ceramic piece",
  },
  {
    to: "microscope",
    src: cells,
    what: "Plant stem",
    how: "Fourier ptychography",
    alt: "Cross-section of a plant stem under the green LED",
  },
];

/** Images I work with. Each picture opens the matching entry on the research page. */
export function ScaleStrip() {
  return (
    <section className="strip" aria-label="Images I work with">
      <div className="strip-tiles">
        {tiles.map((t) => (
          <Link key={t.to} to="/research" hash={t.to} className="tile">
            <img src={t.src} alt={t.alt} />
            <span>
              <strong>{t.what}</strong>
              {t.how}
            </span>
          </Link>
        ))}
      </div>
      <p className="strip-note">
        Images I work with. Breast and prostate images are from the public CBIS-DDSM and PI-CAI
        datasets.
      </p>
    </section>
  );
}
