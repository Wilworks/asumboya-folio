import imgElectrode from "@/assets/coursework-electrode-cad.jpg";
import imgNeovita from "@/assets/figures/neovita-exploded.png";
import imgDefending from "@/assets/wilfred-defending-mechanical.jpg";

export interface CourseProject {
  id: string;
  course: string;
  team: string;
  title: string;
  subtitle: string;
  img?: string;
  imgPos?: string;
  figure?: boolean; // a drawing, shown whole instead of cropped
  imgAlt?: string;
  badge: string;
  problem: string;
  solution: string;
  specs: string[];
  highlights: string[];
  process: string[];
}

export const courseProjects: CourseProject[] = [
  {
    id: "electrode",
    course: "BMEN 306: Medical Instrumentation Design",
    team: "Team Cosmic-75",
    title: "Sweat-Tolerant Skin Bioelectrode Attachment System",
    subtitle:
      "Advanced skin-conformal surface electrode maintaining low impedance under high heat and humidity",
    img: imgElectrode,
    imgPos: "50% 72%",
    imgAlt: "Wilfred presenting the bioelectrode CAD models",
    badge: "Biomaterials & Sensors",
    problem:
      "Commercial surface bioelectrodes (ECG, EMG, EEG) rapidly degrade in warm, humid climates like Ghana due to sweat accumulation at the hydrogel-skin interface, causing motion artifacts, impedance spikes, and skin detachment.",
    solution:
      "Engineered a multi-layer bioelectrode combining a directional Janus wicking membrane with a breathable perforated adhesive backing and stabilized Ag/AgCl hydrogel element to continuously transport sweat away from the skin interface without drying the conductive gel.",
    specs: [
      "Skin Interface: Biocompatible Ag/AgCl conductive hydrogel",
      "Moisture Control: Janus asymmetric porous PTFE/cotton wicking layer",
      "Adhesive Backing: Perforated medical-grade acrylic polymer",
      "Target Impedance: < 5 kΩ across 10 Hz – 1 kHz frequency range",
      "Operating Conditions: Validated for 35°C, 85% relative humidity",
    ],
    highlights: [
      "Formulated morphological decision matrix evaluating 12 material combinations",
      "Designed directional fluid-transport channel using differential surface energy gradient",
      "Reduced signal noise floor during active motion in thermal chamber testing",
    ],
    process: [
      "1. Problem Definition & Clinical Requirement Mapping",
      "2. Morphological Chart & Concept Generation (3 core concepts)",
      "3. Material Compatibility & Surface Energy Analysis",
      "4. Prototype Layer Fabrication & Impedance Spectroscopy Simulation",
    ],
  },
  {
    id: "neovita",
    course: "BMEN 322: Medical Device Design & Manufacturing",
    team: "Group 5",
    title: "NeoVita Ghana — Neonatal Monitor Mechanical Enclosure",
    subtitle:
      "Modular, ruggedized enclosure for continuous neonatal vital signs monitoring in district hospitals",
    badge: "Medical Device Design",
    img: imgNeovita,
    imgAlt: "Exploded view: polycarbonate panel, silicone gasket and ABS housing",
    figure: true,
    problem:
      "Neonatal monitoring equipment in low-resource district hospitals faces harsh operating conditions including dust accumulation, accidental fluid spills, frequent transport, and high ambient temperatures.",
    solution:
      "Designed an ergonomic, modular enclosure featuring a high-clarity polycarbonate viewing panel, dual quick-connect sensor ports with silicone gasket seals, and passive thermal dissipation channels molded into flame-retardant ABS housing.",
    specs: [
      "Housing Material: Flame-retardant ABS (UL94-V0 rated)",
      "Display Cover: Optical-grade scratch-resistant Polycarbonate (PC)",
      "Ingress Protection: IP54 rated (dust protected & splash resistant)",
      "Thermal Rating: Passive convection up to 40°C ambient room temp",
      "Modular Ports: Dual circular quick-release magnetic sensor interfaces",
    ],
    highlights: [
      "Evaluated candidate polymers using Ashby material property charts for toughness vs cost",
      "Pugh Concept Selection Matrix identified modular clamshell design as optimal",
      "Finite Element Analysis (FEA) verified structural integrity under 1.2m drop test",
    ],
    process: [
      "1. Clinical Site Contextual Analysis & User Persona Modeling",
      "2. Ashby Chart Material Screening (Toughness, Thermal Conductance, Cost)",
      "3. CAD Modeling in SolidWorks & Component Clearance Verification",
      "4. Pugh Matrix Screening & FEA Stress/Drop Simulation",
    ],
  },
  {
    id: "orthosis",
    course: "BMEN 308: Rehabilitation Engineering & Biomechanics",
    team: "Group 2",
    title: "Cable-Actuated Wrist-Finger Extension Orthosis",
    subtitle:
      "Mechanical rehabilitation device for PIP joint extension and post-stroke hand therapy",
    img: imgDefending,
    imgAlt: "Wilfred defending the mechanical design to the faculty panel",
    badge: "Biomechanics & Rehab",
    problem:
      "Flexor tendon injuries and post-stroke spasticity often result in severe proximal interphalangeal (PIP) joint flexion contractures, requiring consistent, adjustable passive extension force that traditional static splints fail to provide comfortably.",
    solution:
      "Developed a lightweight, cable-actuated wrist-mounted orthosis that utilizes Bowden cable transmission connected to a tension dial, allowing incremental, quantifiable finger extension assistance for guided physical therapy.",
    specs: [
      "Actuation Mechanism: High-tensile stainless steel Bowden cable",
      "Adjustment Interface: Micro-ratchet rotary tension dial",
      "Body Frame: Ergonomic 3D-printed PETG wrist cuff & dorsal splint",
      "Range of Motion: 0° (full extension) to 90° (flexion) adjustable lock",
      "Weight: < 220 grams for minimal patient muscle fatigue",
    ],
    highlights: [
      "Biomechanical force analysis calculated maximum allowable tendon strain (F < 15 N)",
      "Modular finger cuffs allow custom fitting for digits II through V",
      "Smooth ratchet click feedback provides visual and auditory milestone tracking for physical therapists",
    ],
    process: [
      "1. Anatomical Kinematic & PIP Joint Moment Analysis",
      "2. Mechanism Design: Bowden Cable vs Linkage Bar Comparisons",
      "3. Ergonomic Wrist Cuff Parametric Modeling",
      "4. Dynamic Mechanical Testing & Tension Load Calibration",
    ],
  },
];
