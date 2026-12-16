// Preprints and manuscripts, as listed in the academic CV.
export interface Paper {
  authors: string; // "Wilfred Ayine Asumboya" is shown in bold
  title: string;
  status: string;
  year: string;
  link?: { href: string; label: string };
}

export const ME = ["Wilfred Ayine Asumboya", "Wilfred A. Asumboya"];

export const papers: Paper[] = [
  {
    authors:
      "Wilfred Ayine Asumboya, Perfect Kwasi Agbenorhevi, Cletus Fiifi Adams, Dennis Ayinsune Ayariga, Thaddeus Adjadeh, Shamsudini Adam Ziblim, Samuel Kojo Kwofie",
    title:
      "Comorbidity structure as an inductive bias: Comparing output-head designs for multi-label prediction of diabetes and myocardial infarction complications",
    status: "bioRxiv preprint; manuscript under review",
    year: "2026",
    link: { href: "https://doi.org/10.64898/2026.06.18.733068", label: "doi:10.64898/2026.06.18.733068" },
  },
  {
    authors:
      "Safiu Sumani Benina, Chrysol Owusua Amoah-Bamfoa, Ethel Enam Nyamadora, Rhoda Yayra Kuwordea, Rowland Pittman Arthur, Cletus Fiifi Adams, Samuel Kojo Kwofie, Wilfred Ayine Asumboya",
    title:
      "DeepMammo: A Multi-Task Learning Framework for Joint Lesion Segmentation and Hierarchical Classification in Mammography",
    status: "Manuscript under review",
    year: "2026",
    link: { href: "https://huggingface.co/spaces/WilfredAyine/deepmammo", label: "demo" },
  },
  {
    authors: "Cletus F. Adams, Patrick H. Geoghegan, Mark C. Jermy, Wilfred A. Asumboya",
    title:
      "In-vitro Modelling of the Effect of Nasal High Flow Therapy on End-tidal Tracheal CO₂ Tension During Hypercarbia",
    status: "Manuscript in preparation",
    year: "2026",
  },
  {
    authors:
      "Wilfred Ayine Asumboya, Abdul-Hafeez Maltiti Issah, Albert Juwon Kwabena, Perfect Kwasi Agbenorhevi, Derrick Kojo-Sono Asare, Edward Oppong, Cletus Fiifi Adams, Elvis Tiburu Kwason",
    title: "17th-Century Broken Ceramics from Fort Amsterdam: A 3D Reconstruction",
    status: "Manuscript in preparation",
    year: "2026",
  },
];
