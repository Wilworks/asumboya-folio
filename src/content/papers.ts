import imgGdhs from "@/assets/figures/gdhs-modelling-method.png";
import imgCohort from "@/assets/figures/gdhs-cohort.png";
import imgGeo from "@/assets/figures/ceramics-geochemistry-method.png";
import imgYolo from "@/assets/figures/yolo-overview.jpg";
import imgYoloFull from "@/assets/figures/yolo-full.jpg";
import imgOcc from "@/assets/figures/occlusion-thumb.jpg";
import imgOccFull from "@/assets/figures/occlusion-conditions.jpg";
import imgShared from "@/assets/figures/shared-representations-thumb.png";
import imgSharedFull from "@/assets/figures/shared-representations.png";
import imgPrefuse from "@/assets/figures/prefuse-architecture.png";
import imgBackbone from "@/assets/figures/comorbidity-backbone.jpg";
import imgMammo from "@/assets/figures/deepmammo-architecture.png";
import imgSetup from "@/assets/figures/nhf-setup.png";
import imgSherd from "@/assets/figures/ceramics-scan-to-vessel.jpg";
import imgSherdFull from "@/assets/figures/ceramics-figure.jpg";

// Preprints and manuscripts, as listed in the academic CV.
export type Theme = "Medical imaging" | "Clinical prediction" | "Measurement and materials";
export const themes: Theme[] = [
  "Medical imaging",
  "Clinical prediction",
  "Measurement and materials",
];

export interface Paper {
  theme: Theme;
  authors?: string; // "Wilfred Ayine Asumboya" is shown in bold
  title: string;
  venue: string;
  note: string; // shown in bold after the venue
  short: string; // one sentence for the list
  img?: string;
  imgAlt?: string;
  imgFull?: string; // the complete figure, opened on click
  link?: { href: string; label: string };
  abstract?: string;
  summary?: string;
  selected?: boolean; // shown on the home page
}

export const ME = ["Wilfred Ayine Asumboya", "Wilfred A. Asumboya"];

export const papers: Paper[] = [
  {
    theme: "Medical imaging",
    authors:
      "Srinivasan Balapangu Shankar, Gloria Otemah, Clara Otipeseku Amakuor, Emmanuella Selassie Nartey, Vanessa Naa Atswei Adjei, Wilfred Ayine Asumboya, John Kutor, Richard Asiamah, John Jeff Abbu-Bonsra Kyei",
    selected: true,
    title:
      "Enhancing Early Detection of Breast Cancer in Ultrasound Image Analysis: A YOLOv9-Based Approach",
    venue: "IEEE conference proceedings",
    note: "Accepted · co-author",
    short:
      "Fine-tunes YOLOv9 to find breast lesions in ultrasound images and label them benign or malignant.",
    img: imgYolo,
    imgAlt:
      "YOLOv9 architecture with a benign and a malignant lesion detected in breast ultrasound",
    imgFull: imgYoloFull,
    summary:
      "YOLOv9 was fine-tuned by transfer learning on the public BUS-BRA dataset, balanced by down-sampling. It reached a mAP@0.5 of 91.1%, with recall of 91.9% for benign and 83.5% for malignant lesions.",
  },
  {
    theme: "Medical imaging",
    authors:
      "Safiu Sumani Benina, Chrysol Owusua Amoah-Bamfoa, Ethel Enam Nyamadora, Rhoda Yayra Kuwordea, Rowland Pittman Arthur, Cletus Fiifi Adams, Samuel Kojo Kwofie, Wilfred Ayine Asumboya",
    selected: true,
    title:
      "DeepMammo: A Multi-Task Learning Framework for Joint Lesion Segmentation and Hierarchical Classification in Mammography",
    venue: "Manuscript, 2026",
    note: "Under review · co-author",
    short:
      "One model that segments the lesion and predicts abnormality type and pathology together, trained on INbreast and CBIS-DDSM.",
    img: imgMammo,
    imgAlt:
      "DeepMammo architecture: shared encoder, feature pyramid, segmentation decoder and classification head",
    link: { href: "https://huggingface.co/spaces/WilfredAyine/deepmammo", label: "Demo" },
    summary:
      "A unified multi-task framework that segments lesions and predicts abnormality type and pathology at once. A shared EfficientNet-B4 encoder and FPN feed an attention U-Net-style decoder and two classification heads, trained jointly on INbreast (segmentation) and CBIS-DDSM (classification). Dice 0.870, pathology AUC 0.983.",
  },
  {
    theme: "Medical imaging",
    title: "Lesion occlusion in mammography",
    img: imgOcc,
    imgAlt:
      "A mammogram with the lesion blacked out, filled, blurred and inpainted, beside control images",
    imgFull: imgOccFull,
    venue: "Deep Learning Indaba 2027",
    note: "Submitted · under blind review",
    short:
      "Tests what a mammography classifier relies on. The full title, authors and results will be added after review.",
  },
  {
    theme: "Medical imaging",
    title: "Shared representations in multi-task mammography",
    img: imgShared,
    imgAlt:
      "Two datasets feed one shared encoder, with a segmentation decoder and a classification head",
    imgFull: imgSharedFull,
    venue: "Deep Learning Indaba 2027",
    note: "Submitted · under blind review",
    short:
      "Studies joint training on separate mammography datasets. The full title, authors and results will be added after review.",
  },
  {
    theme: "Medical imaging",
    authors:
      "Wilfred Ayine Asumboya, John Love Zedek, Emmanuel Mensah, Emmanuel Mckeown, Samuella Otuteyea, John Salifu, Samuel Kojo Kwofie, Claude Hayford",
    selected: true,
    title:
      "PreFuse: Precedent Retrieval Before Fusion for Prostate Cancer Detection on Biparametric MRI",
    venue: "Manuscript in preparation, 2026",
    note: "Ongoing · first author",
    short:
      "Tests whether looking up similar labelled cases before fusing the MRI sequences helps detect prostate cancer. The first round showed no reliable gain, and the work continues.",
    img: imgPrefuse,
    imgAlt:
      "PreFuse architecture: three MRI encoders, a memory bank for each sequence, then cross-modal fusion",
    summary:
      "T2-weighted, ADC and diffusion-weighted volumes each pass through their own 3D encoder. Before fusion, every feature cell looks up similar lesion and benign cells in a memory bank built only from training exams. Compared with a capacity-matched baseline without retrieval on the 1,500 public PI-CAI exams, using the official patient-disjoint folds. In this first round the difference was smaller than the spread between folds, and retrieval made training slower.",
  },
  {
    theme: "Clinical prediction",
    authors:
      "Wilfred Ayine Asumboya, Perfect Kwasi Agbenorhevi, Cletus Fiifi Adams, Dennis Ayinsune Ayariga, Thaddeus Adjadeh, Shamsudini Adam Ziblim, Samuel Kojo Kwofie",
    selected: true,
    title:
      "Comorbidity structure as an inductive bias: Comparing output-head designs for multi-label prediction of diabetes and myocardial infarction complications",
    venue: "bioRxiv, 2026",
    note: "Preprint · under review · first author",
    short:
      "Compares output-head designs on two clinical multi-label tasks, and argues that the output layer should be defended as an assumption about disease structure.",
    img: imgBackbone,
    imgAlt: "Shared feed-forward backbone that feeds every output head",
    link: { href: "https://doi.org/10.64898/2026.06.18.733068", label: "Paper" },
    abstract: `Clinical complications are often predicted with separate sigmoid outputs, even when the target labels arise from related pathophysiological processes. This paper asks whether output-layer choice should reflect both predictive convenience and the biological structure assumed among complications. Output-head assumptions were compared across two clinically distinct multi-label prediction tasks: Type 2 diabetes (nephropathy, neuropathy, retinopathy; six heads) and myocardial infarction (ventricular tachycardia, ventricular fibrillation, atrioventricular block; four heads), across five training data fractions and seven seeds. In T2D, the symmetric CRF gave the most consistent improvement pattern while adding only three interaction parameters; the residual MLP, despite 123 interaction parameters, stayed below the baseline. In MI, rankings changed across fractions and no head was a stable winner. Output-layer choice should be reported and defended as an assumption about disease structure instead of a routine hyperparameter decision.`,
  },
  {
    theme: "Clinical prediction",
    title: "Antenatal care modelling on the Ghana DHS surveys",
    venue: "Deep Learning Indaba 2027",
    note: "Submitted · under blind review",
    short:
      "Studies how risk models hold up from one survey to the next. The full title, authors and results will be added after review.",
    img: imgGdhs,
    imgAlt: "Models trained on earlier surveys, tested on a held-out later survey, then evaluated",
  },
  {
    theme: "Clinical prediction",
    authors:
      "Elvis Nutifafa Komla Nudzor, Wilfred Ayine Asumboya, Edward Oppong, Dennis Ayinsune Ayariga, James Mbabila Naya",
    title:
      "Trends in Antenatal Care, Delivery Outcomes, and Maternal Anaemia in Ghana, 2008–2022: A Pooled Analysis of Three Demographic and Health Surveys",
    venue: "Manuscript, 2026",
    note: "In preparation · co-author",
    short:
      "Follows how care in pregnancy, place of delivery and anaemia changed across three surveys.",
    img: imgCohort,
    imgAlt: "Flow of women from three Ghana DHS surveys into the pooled study cohort",
  },
  {
    theme: "Measurement and materials",
    authors:
      "Wilfred Ayine Asumboya, Abdul-Hafeez Maltiti Issah, Albert Juwon Kwabena, Perfect Kwasi Agbenorhevi, Derrick Kojo-Sono Asare, Edward Oppong, Cletus Fiifi Adams, Elvis Tiburu Kwason",
    title: "17th-Century Broken Ceramics from Fort Amsterdam: A 3D Reconstruction",
    venue: "Manuscript, 2026",
    note: "In preparation · first author",
    short:
      "Neutron activation analysis and 3D shape work on 17th-century ceramic pieces from Fort Amsterdam.",
    img: imgSherd,
    imgAlt: "CT scan of Sample 3 and the sherd placed in its reconstructed vessel",
    imgFull: imgSherdFull,
    summary:
      "Elemental analysis of 17th-century ceramic specimens from Fort Amsterdam by neutron activation analysis, with ImageJ and 3D Slicer used to examine shape. One sample stood out; the rest share a coastal clay signature.",
  },
  {
    theme: "Measurement and materials",
    authors:
      "Wilfred Ayine Asumboya, Abdul-Hafeez Maltiti Issah, Albert Juwon Kwabena, Perfect Kwasi Agbenorhevi, Derrick Kojo-Sono Asare, Edward Oppong, Cletus Fiifi Adams, Elvis Tiburu Kwason",
    title: "17th-Century Broken Ceramics from Fort Amsterdam: A Geochemical Perspective",
    venue: "Manuscript, 2026",
    note: "In preparation · first author",
    short: "Companion paper on what the pottery is made of, from neutron activation analysis.",
    img: imgGeo,
    imgAlt: "Neutron activation of ceramic samples, gamma spectrum, element table and analysis",
  },
  {
    theme: "Measurement and materials",
    authors: "Cletus F. Adams, Patrick H. Geoghegan, Mark C. Jermy, Wilfred A. Asumboya",
    title:
      "In-vitro Modelling of the Effect of Nasal High Flow Therapy on End-tidal Tracheal CO₂ Tension During Hypercarbia",
    venue: "Manuscript, 2026",
    note: "In preparation · co-author",
    short:
      "Bench study of how nasal high flow changes tracheal CO₂ during simulated apnea in a 3D-printed adult airway.",
    img: imgSetup,
    imgAlt:
      "Bench setup: pulsatile pump, CO₂ supply, Airvo 2 and airway model, with sampling to the capnograph",
    summary:
      "In-vitro study with a 3D-printed adult upper-airway model, piston-driven breathing and simulated apnea of 10 to 40 s, testing nasal high flow from 10 to 60 L/min. At 60 L/min, peak CO₂ after 40 s of apnea fell from 8.2% to 7.0% (v/v).",
  },
];
