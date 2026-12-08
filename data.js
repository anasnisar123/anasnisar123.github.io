// ─────────────────────────────────────────────────────────────
//  Edit this file to update the site. Everything on the page
//  (projects, publications, talks, links) is rendered from here.
// ─────────────────────────────────────────────────────────────

const PROFILE = {
  name: "Syed Anas Nisar",
  role: "Ph.D. Candidate, Mechanical Engineering",
  affiliation: "Texas A&M University · Advisor: Prof. Debjyoti Banerjee",
  tagline:
    "I build physics-based and AI-driven digital twins of the human lung, from CT-derived tissue stiffness to airflow, aerosol delivery and ventilator management.",
  links: [
    { label: "Email", url: "mailto:anas_nisar@tamu.edu" },
    { label: "GitHub", url: "https://github.com/anasnisar123" },
    { label: "LinkedIn", url: "#" },        // TODO: add your LinkedIn URL
    { label: "Google Scholar", url: "#" },  // TODO: add your Scholar URL
    { label: "CV", url: "#" },              // TODO: link a PDF of your CV
  ],
};

const ABOUT = [
  "My Ph.D. research asks how a patient-specific digital twin of the respiratory system could make mechanical ventilation safer. Ventilators are tuned with global measurements of resistance and compliance, but injured lungs are heterogeneous: collapsed, fluid-filled and over-distended regions sit side by side.",
  "To capture that, I combine high-fidelity fluid–structure interaction (FSI) simulations of CT-derived airways with reduced-order impedance models, inverse mechanics on paired CT scans, physics-informed neural networks, reinforcement learning and deep-learning segmentation. Most of my heavy computation runs on the Texas A&M HPRC clusters (Grace, FASTER).",
];

const SKILLS = [
  { group: "Simulation", items: ["ANSYS Fluent (FSI, DPM)", "OpenFOAM", "Finite elements", "Reduced-order / RC models"] },
  { group: "Machine learning", items: ["PyTorch", "JAX", "TensorFlow", "PINNs", "Reinforcement learning (SAC, PPO)", "3D segmentation"] },
  { group: "Imaging", items: ["CT registration", "TotalSegmentator", "Fiji / ImageJ", "SEM imaging"] },
  { group: "Computing", items: ["Python", "Slurm / HPC", "ParaView", "Git"] },
];

// tags drive the filter buttons
const PROJECTS = [
  {
    title: "Regional Lung Stiffness from Paired CT",
    tags: ["Imaging", "Inverse mechanics", "AI"],
    status: "Submitted",
    venue: "Computers in Biology and Medicine",
    summary:
      "Recovers a regional stiffness map of the lung from an exhale/inhale CT pair with a finite-strain weak-form inversion, comparing a classical RBF + truncated-SVD solver with a weak-form PINN. Tested on patient-specific synthetic surrogates built from 40 public CT pairs to find the registration accuracy that stiffness maps actually need.",
    highlights: [
      "40 patients (Learn2Reg LungCT + DIR-Lab COPDgene)",
      "Planted stiff regions recovered in every run (mean corr. 0.857)",
      "≈1,750 core-hours on HPRC; fully reproducible release",
    ],
    stack: ["Python", "NumPy", "FEM", "PINN", "Slurm"],
    links: [],
  },
  {
    title: "Learn-to-Target: PINN-Accelerated, RL-Optimized Aerosol Delivery",
    tags: ["CFD", "AI", "Reinforcement learning"],
    status: "In progress",
    venue: "Target: Physics of Fluids",
    summary:
      "A differentiable airway model — a PINN flow surrogate plus a JAX particle tracker — for targeting inhaled drugs to specific lung regions. Gradients give deposition sensitivity maps; a Soft Actor-Critic agent learns multi-step breathing waveforms that steer aerosol where it is needed.",
    highlights: [
      "Whole-lung geometry: trachea to generation 6 (64 outlets)",
      "Fluent FSI training data, Re 500–2000, validated against OpenFOAM",
      "Autodiff vs finite-difference gradient checks",
    ],
    stack: ["JAX", "TensorFlow", "ANSYS Fluent", "OpenFOAM", "SAC"],
    links: [],
  },
  {
    title: "VASM: Annotation-Protocol-Aware Pulmonary Embolism Segmentation",
    tags: ["Imaging", "AI"],
    status: "In progress",
    venue: "Target: MICCAI 2027",
    summary:
      "Public pulmonary-embolism CT datasets were labelled under different protocols that depend on vessel anatomy. VASM learns one protocol-free clot map plus a small, interpretable vessel-conditioned observation model per dataset, enabling training on all public scans and few-shot adaptation to new labelling protocols.",
    highlights: [
      "162 public CTPA scans (FUMPE, CAD-PE, READ)",
      "Reproduction kit for SCUNet++ baseline on HPRC FASTER",
      "Learned curves expose each dataset's labelling rules",
    ],
    stack: ["PyTorch", "3D U-Net / Swin", "Slurm"],
    links: [],
  },
  {
    title: "Digital Twin of the Human Lung: Whole-Lung RC Model",
    tags: ["CFD", "Digital twin"],
    status: "Dissertation",
    venue: "Ph.D. proposal & technical report",
    summary:
      "Patient-specific reduced-order model of the full airway tree (G0–G23) for ventilator management. Resistances and compliances for the CT-derived branches come from FSI simulations; deeper generations use FSI-fitted tube laws. Predicts regional time constants and pendelluft, and is checked against 12 published physiological tests.",
    highlights: [
      "31 CT branches with FSI-derived R and C",
      "Two model variants compared (Poiseuille vs FSI-derived)",
      "54-page validation report",
    ],
    stack: ["ANSYS Fluent FSI", "Python", "RC networks"],
    links: [],
  },
  {
    title: "Impedance Framework for Phase-Resolved Ventilation Heterogeneity",
    tags: ["CFD", "Digital twin"],
    status: "Manuscript",
    venue: "Journal manuscript",
    summary:
      "Couples FSI simulations of a symmetric G3–G5 airway with segment-level impedance modelling to quantify how airflow timing and distribution differ between lung regions — the building block of the lung digital twin.",
    highlights: [
      "Segment-level resistance & compliance from FSI",
      "Uncertainty analysis of impedance parameters",
    ],
    stack: ["ANSYS Fluent FSI", "Python"],
    links: [],
  },
  {
    title: "Pendelluft: Physiology, Monitoring and Ventilatory Management",
    tags: ["Review", "Digital twin"],
    status: "Manuscript",
    venue: "Review article (with Houston Methodist Hospital)",
    summary:
      "Structured review of 30+ clinical and physiological studies since 2020 on pendelluft — gas moving between lung regions without a change in tidal volume — interpreted with a two-compartment spring–damper model that explains when PEEP and pressure support reduce it.",
    highlights: [
      "Structured PubMed search, 2020–2026",
      "Mechanistic two-compartment model",
    ],
    stack: ["Literature review", "Analytical modelling"],
    links: [],
  },
  {
    title: "Nanofluid Corrosion: Passivation of Aluminum",
    tags: ["Experimental", "Materials"],
    status: "Published",
    venue: "AOJE",
    summary:
      "Electrochemical study showing how silica nanoparticles and the surfactant SDBS cooperate to passivate aluminum in chloride environments — relevant to nanofluid heat-transfer fluids in heat exchangers and solar thermal systems.",
    highlights: ["Electrochemical corrosion testing", "Surface characterization"],
    stack: ["Electrochemistry", "SEM"],
    links: [],
  },
  {
    title: "Microbiologically Influenced Corrosion: SEM Imaging",
    tags: ["Experimental", "Imaging", "Materials"],
    status: "In progress",
    venue: "Experimental study",
    summary:
      "SEM imaging and image analysis of microbiologically influenced corrosion samples, using Fiji/ImageJ and BigStitcher to stitch and quantify large micrographs.",
    highlights: ["Large-area SEM mosaics", "Quantitative image analysis"],
    stack: ["SEM", "Fiji / ImageJ", "BigStitcher"],
    links: [],
  },
  {
    title: "Aortic Compliance (Capacitance) Expression",
    tags: ["CFD"],
    status: "Published",
    venue: "AOJE, 2024",
    summary:
      "Fluid–structure study of blood flow in the ascending aorta, deriving an expression for vessel capacitance that links flow dynamics to wall compliance.",
    highlights: ["FSI of the ascending aorta", "Analytical capacitance model"],
    stack: ["ANSYS FSI", "Analytical modelling"],
    links: [],
  },
];

const PUBLICATIONS = [
  { year: "Submitted", text: "S. A. Nisar, D. Banerjee, J. Tao. Registration Accuracy Required for Regional Lung Stiffness Estimation from Paired CT-Scans. Computers in Biology and Medicine." },
  { year: "2025", text: "S. A. Nisar, R. Arulkumar, B. Jones, S. Shafiee, D. Banerjee. Enhanced Passivation of Aluminum via Cooperative Effects of Silica Nanoparticles and SDBS in Chloride Environments. AOJE." },
  { year: "2024", text: "S. A. Nisar et al. Aortic capacitance expression (AOJE-24-1136)." },
  { year: "In prep.", text: "S. A. Nisar, R. Arulkumar, D. Banerjee. Impedance-Based Framework for Quantifying Phase-Resolved Ventilation Heterogeneity in Airway Networks." },
  { year: "In prep.", text: "S. A. Nisar, A. Zainab, D. Banerjee. Recent Advances in Pendelluft Physiology, Monitoring, and Ventilatory Management." },
  { year: "Chapter", text: "Digital Twin and AI-CFD for the Lungs (book chapter)." },
  { year: "Chapter", text: "NSF I-Corps and Accel-Corps: lessons from customer discovery (book chapter)." },
];

const TALKS = [
  "APS Division of Fluid Dynamics — 2026",
  "ASME FEDSM — CT Lung Airway FSI poster, 2026",
  "ASTFE Thermal & Fluids Engineering Conference — 2025, 2026",
  "SHTC — 2025, 2026",
  "European Respiratory Society Congress — 2025",
  "TAMU AI Conference — 2026",
  "TAMU HPRC Symposium — analytical model & CT airway CFD posters, 2025",
];
