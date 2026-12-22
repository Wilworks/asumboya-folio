import imgYolo from "@/assets/figures/yolo-detections.jpg";
import imgPrefuse from "@/assets/figures/prefuse-architecture.png";
import imgMammo from "@/assets/figures/deepmammo-architecture.png";
import imgFourier from "@/assets/figures/fpm-stem.jpg";
import imgCurves from "@/assets/figures/comorbidity-curves.jpg";
import imgTrends from "@/assets/figures/gdhs-trends.png";
import imgAuc from "@/assets/figures/gdhs-auc.png";
import imgAirway from "@/assets/figures/airway-unet.png";
import imgMultitask from "@/assets/figures/diabetes-multitask.png";
import imgNhf from "@/assets/figures/nhf-airway-model.jpg";
import imgScan from "@/assets/figures/ceramics-scan.jpg";
import imgSherdFull from "@/assets/figures/ceramics-figure.jpg";
import imgFieldTest from "@/assets/field-test-dr-cletus.jpg";

export type Status = "Accepted" | "Ongoing" | "Under Review" | "Completed";

export const research: {
  status: Status;
  title: string;
  id?: string;
  supervisor: string;
  meta: string;
  desc: string;
  key: string;
  img?: string;
  imgFull?: string;
  caption?: string;
}[] = [
  {
    status: "Accepted",
    title: "Breast Lesion Detection in Ultrasound with YOLOv9",
    id: "ultrasound",
    supervisor: "Co-Author · IEEE conference proceedings",
    meta: "BUS-BRA ultrasound dataset · YOLOv9 · Transfer learning · 30 epochs",
    desc: "Ultrasound reading depends heavily on the person holding the probe. This study fine-tuned YOLOv9 to find lesions in breast ultrasound images and label them benign or malignant, using the public BUS-BRA dataset balanced by down-sampling.",
    key: "mAP@0.5 91.1% · Recall 91.9% for benign and 83.5% for malignant lesions",
    img: imgYolo,
    caption: "A benign and a malignant lesion detected in breast ultrasound",
  },
  {
    status: "Under Review",
    title: "DeepMammo: Multi-Task Mammography Segmentation & Classification",
    id: "deepmammo",
    supervisor:
      "Co-Author (software, data curation, visualization, methodology) · Supervisor: Dr. Cletus Fiifi Adams",
    meta: "INbreast (segmentation) · CBIS-DDSM (classification) · EfficientNet-B4 + FPN + Attention U-Net · Manuscript 2026",
    desc: "Co-authored a unified multi-task learning framework that simultaneously segments lesions and predicts abnormality type and pathology. A shared EfficientNet-B4 encoder and FPN feed an attention U-Net-style decoder and two classification heads, trained jointly on two unpaired datasets. Built the Django/DRF inference service with ONNX Runtime and LLM-assisted PDF reports, reducing the Docker image by ~800 MB.",
    key: "Dice 0.870 · IoU 0.786 · Abnormality AUC 0.977 · Pathology AUC 0.983 · Sensitivity 93.5% · Specificity 93.1%",
    img: imgMammo,
    caption: "DeepMammo architecture",
  },
  {
    status: "Ongoing",
    title: "PreFuse: Precedent Retrieval for Prostate Cancer on MRI",
    id: "prefuse",
    supervisor:
      "Lead Researcher · With Prof. Samuel Kojo Kwofie and Claude Hayford (corresponding author)",
    meta: "PI-CAI · 1,500 biparametric MRI exams · 3D ResNet-18 · Memory bank retrieval · Patient-disjoint folds · 2026",
    desc: "Radiologists often compare a new scan with cases they have seen before. PreFuse gives a model the same chance: before the T2-weighted, ADC and diffusion-weighted sequences are fused, each feature cell looks up similar lesion and benign cells from training exams. Retrieval was compared with a capacity-matched baseline on the official PI-CAI folds, one seed per arm.",
    key: "In the first round, retrieval gave no reliable gain: the difference was smaller than the spread between folds. The work is ongoing.",
    img: imgPrefuse,
    caption:
      "PreFuse architecture: three MRI encoders, a memory bank for each sequence, then cross-modal fusion",
  },
  {
    status: "Ongoing",
    title: "Fourier Ptychography Microscopy",
    id: "microscope",
    supervisor: "Supervisor: Prof. Elsie Effah Kaufmann · Fieldwork: Optica Amplify Immersion 2026",
    meta: "Computational imaging · LED array · Phase retrieval · Sub-$500 reference build",
    desc: "Leading development of a low-cost computational microscopy system using Fourier Ptychographic imaging principles for the Medirevs team, supervised by Prof. Elsie Effah Kaufmann. Following technical dialogues at the Optica Amplify Immersion Program (Rochester, NY) with Prof. Hong Hua (Univ. of Arizona) and Prof. Kimani Toussaint (Brown Univ.), the design incorporates physical spatial-frequency verification (2NA cutoff), tolerance for LED matrix misalignment, and bounded latency budgets for downstream CNN classification.",
    key: "Sub-$500 reference build guided by Hong Hua's decision rule & Kimani Toussaint's physical-first framework.",
    img: imgFourier,
    caption: "Cross-section of a plant stem, captured by our microscope under the green LED",
  },
  {
    status: "Ongoing",
    title: "Comorbidity-Aware Output-Layer Design for Multi-Label Clinical Prediction",
    supervisor:
      "Lead Researcher · Supervisor: Dr. Cletus Fiifi Adams · Correspondence: Prof. Rama Ramakrishnan (MIT Sloan)",
    meta: "Clinical Machine Learning · Output-Head Architecture · 20 Seeds · CRF Ablations · 2025 – Present",
    desc: "Studies whether modeling comorbidity structure in the output layer improves multi-label prediction of diabetes complications. The question began as how a model could handle interacting diseases such as malaria and typhoid without jointly labeled patient data, and was sharpened by guidance from Prof. Rama Ramakrishnan (MIT Sloan) on when an inductive bias helps. Compared six output-head designs (independent, additive, multiplicative, symmetric CRF, residual MLP, and combined) across five training-data fractions, with backbone initialization matched within conditions for paired comparison. Extended the study to 20 seeds and added three CRF ablations (frozen-random, fixed to empirical co-occurrence, and a deliberately incorrect asymmetric prior) following Prof. Ramakrishnan’s review. The CRF advantage seen at seven seeds did not survive 20, and the ablations showed no consistent ordering between the biologically motivated and incorrect priors.",
    key: "CRF advantage seen at 7 seeds did not survive 20, and ablations showed no consistent ordering between biologically motivated and incorrect priors — framing inductive bias as an empirical test.",
    img: imgCurves,
    caption: "Type 2 diabetes: mean AUROC of each output head by training fraction, seven seeds",
  },
  {
    status: "Ongoing",
    title: "GDHS Maternal Health Risk — Epidemiological Analysis",
    img: imgTrends,
    caption: "Change in maternal risk measures between the 2008 and 2022 surveys",
    supervisor: "Lab Lead & Second Author · INNOGEN AI Research",
    meta: "Ghana DHS 2008 · 2014 · 2022 · 29,326 women · Composite risk index · WHO-validated criteria · Manuscript in preparation",
    desc: "Led a student team analyzing three pooled Ghana Demographic and Health Survey waves (2008, 2014, 2022; 29,326 women) using a composite risk index built from eight WHO-validated clinical criteria. Composite maternal risk fell from 68.9% to 32.0%, while anaemia stalled near 20.7% after 2014 and recorded low birth weight rose from 3.63% to 5.43% — a ceiling that expanded facility access alone does not address. Multi-morbidity (three or more risk criteria) fell from 20.8% to 2.4%, while newly created regions in the ecological transition belt (Bono East, Savannah, and Oti) emerged as the highest-risk areas in 2022.",
    key: "Composite risk: 68.9% → 32.0%. Low birth weight: 3.63% → 5.43% — structural ceiling not addressable by facility access alone.",
  },
  {
    status: "Ongoing",
    title: "GDHS Maternal Health Risk — Machine Learning Prediction",
    img: imgAuc,
    caption: "AUC-ROC of XGBoost and logistic regression",
    supervisor: "Lab Lead & Second Author · INNOGEN AI Research",
    meta: "83 non-invasive features · XGBoost · LightGBM · Logistic Regression · SHAP · 5-fold stratified CV · Manuscript in preparation",
    desc: "Led benchmarking of logistic regression against LightGBM and XGBoost for predicting maternal risk at first antenatal booking from 83 non-invasive features. The team's automated leakage scanner removed every variable derived from the outcome criteria, and SHAP analysis surfaced clinically interpretable drivers — including a sharp rise in risk below 45 kg maternal weight. Designed for rural clinics without laboratory equipment: 83 inputs come from a ~10-minute questionnaire and can run as offline inference on tablets already deployed in Ghana.",
    key: "XGBoost AUC-ROC 0.853 ±0.003 (5-fold stratified CV) vs. 0.801 logistic regression. Offline-capable on tablets already deployed in Ghana.",
  },
  {
    status: "Ongoing",
    title: "Diabetes Complications — Explainable MTL + RAG",
    img: imgMultitask,
    caption: "One shared network with five complication heads, SHAP and guideline retrieval",
    supervisor: "Supervisors: Prof. Kwabena Kan-Dapaah & Dr. Cletus Fiifi Adams",
    meta: "5 vascular complications · SHAP · RAG over clinical guidelines",
    desc: "Developing a multi-task deep learning framework jointly predicting five Type 2 diabetes vascular complications within a unified architecture. Integrates SHAP-based feature attribution and a RAG module grounded in clinical guidelines for evidence-based management recommendations.",
    key: "Target: AUROC ≥ 0.85 across all complication heads.",
  },
  {
    status: "Ongoing",
    title: "Edge Computer Vision & 3D Depth Gating Field System",
    supervisor: "Lead Developer · Supervisor: Dr. Cletus Fiifi Adams",
    meta: "Frontal depth gating · Real-time multi-target tracking · Jetson / Edge CV · 9.8 FPS · Field Test 2026",
    desc: "Developed and field-tested an edge computer vision pipeline for real-time 3D depth gating and livestock chute passage tracking with Dr. Cletus Fiifi Adams. Integrates frontal Z-plane thresholding (3.0 m gate cut-off), automated human suppression/filtering (0.88 confidence filtering), and continuous multi-target tracking under challenging agricultural conditions with dust and variable lighting.",
    key: "Real-time edge execution at 9.8 FPS with 3D depth gate filtering and multi-object trajectory tracking in the field.",
    img: imgFieldTest,
    caption: "Live output of the gate counter during the field test",
  },
  {
    status: "Completed",
    title: "Airway Segmentation using Deep Learning",
    img: imgAirway,
    caption: "3D U-Net used for airway segmentation",
    supervisor: "Supervisor: Dr. Cletus Fiifi Adams",
    meta: "3D U-Net · CT volumes · 26 patients · 2025",
    desc: "Developed an automated deep learning pipeline for 3D nasal airway segmentation from CT volumes using a 3D U-Net. Incorporated comprehensive preprocessing, combined Dice + BCE loss, learning rate scheduling, early stopping, and mixed precision training across 26 patient volumes.",
    key: "Dice 0.8855 · IoU 0.7982 · Sensitivity 89.06% · Specificity 99.73%",
  },
  {
    status: "Completed",
    title: "Fort Amsterdam Ceramic Analysis (NAA)",
    id: "ceramics",
    img: imgScan,
    caption: "CT scan of Sample 3",
    imgFull: imgSherdFull,
    supervisor: "Supervisor: Prof. Elvis Tiburu Kwason",
    meta: "Neutron Activation Analysis · Python · ImageJ · 3D Slicer · Jan 2026",
    desc: "Conducted elemental analysis of 17th-century colonial ceramic specimens from Fort Amsterdam using Neutron Activation Analysis. Processed NAA data in Python and used ImageJ and 3D Slicer to confirm artifact shapes.",
    key: "Identified one anomalous sample; main group confirmed a shared coastal clay signature.",
  },
  {
    status: "Completed",
    title: "Nasal High Flow Therapy & End-tidal CO₂ During Hypercarbia",
    img: imgNhf,
    caption: "3D-printed adult upper-airway model",
    supervisor:
      "Co-Author · Lead Author: Dr. Cletus Fiifi Adams · In-vitro study · Manuscript in preparation",
    meta: "3D-printed adult upper-airway model · Piston-driven breathing · Simulated apnea 10–40 s · NHF 10–60 L/min · Jan 2026",
    desc: "In-vitro study using a 3D-printed adult upper-airway model with piston-driven breathing and simulated apnea of 10 to 40 seconds, testing nasal high flow from 10 to 60 L/min. Raising flow lowered end-tidal CO₂ by about 0.15 mmHg per L/min up to 40 L/min with little further change to 60 L/min. Peak CO₂ after 40 seconds of apnea fell from 8.2% to 7.0% (v/v) at 60 L/min.",
    key: "At 60 L/min: end-tidal CO₂ fell 18% after 40 s apnea. Peak (v/v): 8.2% → 7.0% at 60 L/min.",
  },
];
