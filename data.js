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
};

// Contact section. Leave a value as "" to hide that entry on the site.
const CONTACT = {
  email: "anas_nisar@tamu.edu",
  phone: "+1 (979) 709-0691",
  linkedin: "https://www.linkedin.com/in/syed-anas-nisar-685967199/",
  scholar: "https://scholar.google.com/citations?hl=en&user=7cS7ImMAAAAJ",
  cv: "assets/cv.pdf",
  github: "https://github.com/anasnisar123",
  location: "College Station, Texas, USA",
  photo: "assets/photos/headshot.jpg",
};

// Honors & recognition (home page)
const HONORS = [
  {
    title: "Dissertation Fellowship, 2026–2027 (Round 1)",
    org: "Texas A&M Graduate and Professional School",
    year: "2026",
    text: "Awarded for dissertation research on patient-specific digital twins of the respiratory system that turn high-fidelity simulations into reduced-order models for real-time ventilator decision support.",
    image: "assets/photos/fellowship-banner.jpg",
    url: "https://grad.tamu.edu/funding/dissertation-fellowships/2026-2027-dissertation-fellowship-awardees.html",
    linkLabel: "Read the announcement",
  },
  {
    title: "Entrepreneurial Lead, NSF I-Corps & AccelCorps",
    org: "National Science Foundation · Team “Virtual Lung Solutions”",
    year: "2025–2026",
    logo: "assets/logos/nsf.png",
    text: "Won two NSF I-Corps national awards, the Pacemaker Award and the Road Warrior Award. Engaged 250 clinicians and stakeholders in customer discovery and led MVP development through 3 prototypes and 6+ design cycles.",
    image: "",
    url: "https://www.linkedin.com/feed/update/urn:li:activity:7435895780613193728",
    linkLabel: "See the LinkedIn post",
  },
];

// Videos and media (home page). youtube = the video id from the URL
const MEDIA = [
  {
    title: "Innovation to Commercialization: Success through NSF I-Corps",
    source: "Texas A&M Engineering · YouTube",
    youtube: "5vQjhfVHnos",
  },
];

// Photo gallery (home page)
const GALLERY = [
  { src: "assets/photos/poster-2026.jpg", caption: "Poster: Physics-based digital twin of human lungs for smart ventilator management" },
  { src: "assets/photos/fedsm-2026.jpg", caption: "ASME FEDSM / SHTC Conference, 2026" },
  { src: "assets/photos/astfe-2025.jpg", caption: "10th Thermal and Fluids Engineering Conference (ASTFE), Washington, DC, 2025" },
  { src: "assets/photos/techconnect.jpg", caption: "TechConnect World Innovation Conference, 2025" },
  { src: "assets/photos/new-ventures.jpg", caption: "Texas A&M New Ventures Competition" },
  { src: "assets/photos/mdm-east.jpg", caption: "MD&M East medical device conference" },
  { src: "assets/photos/tamu.jpg", caption: "Texas A&M University" },
];

// Logo strip on the home page
const AFFILIATIONS = [
  {
    group: "Education",
    items: [
      { name: "Texas A&M University", note: "Ph.D., Mechanical Engineering", logo: "assets/logos/tamu.png", url: "https://www.tamu.edu" },
      { name: "NED University of Engineering & Technology", note: "Karachi, Pakistan", logo: "assets/logos/ned.png", url: "https://www.neduet.edu.pk" },
    ],
  },
  {
    group: "Programs & Funding",
    items: [
      { name: "NSF I-Corps", note: "Innovation Corps", logo: "assets/logos/nsf.png", url: "https://www.nsf.gov/funding/initiatives/i-corps" },
      { name: "NSF Accel-Corps", note: "Accelerating research translation", logo: "assets/logos/nsf.png", url: "https://www.nsf.gov/funding/opportunities/accel-corps-accelerating-research-translation-through-entrepreneurial" },
      { name: "TEES", note: "Texas A&M Engineering Experiment Station", logo: "assets/logos/tees.png", url: "https://tees.tamu.edu" },
    ],
  },
];

const ABOUT = [
  "My Ph.D. research asks how a patient-specific digital twin of the respiratory system could make mechanical ventilation safer. Ventilators are tuned with global measurements of resistance and compliance, but injured lungs are heterogeneous: collapsed, fluid-filled and over-distended regions sit side by side.",
  "To capture that, I combine high-fidelity fluid–structure interaction (FSI) simulations of CT-derived airways with reduced-order impedance models, inverse mechanics on paired CT scans, physics-informed neural networks, reinforcement learning and deep-learning segmentation. Most of my heavy computation runs on the Texas A&M HPRC clusters (Grace, FASTER).",
  "I am a 2026–2027 Texas A&M Dissertation Fellow, and as Entrepreneurial Lead in the NSF I-Corps program I worked with clinicians and healthcare stakeholders to shape how this technology could reach the bedside.",
];

const SKILLS = [
  { group: "Simulation", items: ["ANSYS Fluent (FSI, DPM)", "OpenFOAM", "Finite elements", "Reduced-order / RC models"] },
  { group: "Machine learning", items: ["PyTorch", "JAX", "TensorFlow", "PINNs", "Reinforcement learning (SAC, PPO)", "3D segmentation"] },
  { group: "Imaging", items: ["CT registration", "TotalSegmentator", "Fiji / ImageJ", "SEM imaging"] },
  { group: "Computing", items: ["Python", "Slurm / HPC", "ParaView", "Git"] },
];

// tags drive the filter buttons; set image to a file in assets/figures/ to show a figure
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
    image: [
      { src: "assets/figures/lung-stiffness-maps.jpg", caption: "Relative stiffness maps: (a) patient-specific surrogate (planted truth, recovered with exact and registered motion, null control); (b) real exhale–inhale CT pair" },
      { src: "assets/figures/lung-stiffness-pinn.jpg", caption: "Real patient CT with lung domain, planted stiffness, and the weak-form PINN recovery (corr. 0.992)" },
    ],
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
    image: [
      { src: "assets/figures/aerosol-g0g6.webp", caption: "Whole airway G0–G6, trachea to all 64 outlets: tracer particles carried by the steady Fluent RANS flow at 60 L/min, coloured by speed (ParaView)" },
      { src: "assets/figures/aerosol-g3g5.webp", caption: "Lagrangian tracker in the G3–G5 airway: 2,000 particles (10 µm) at Re 1500, coloured by speed; clusters at the carinas are impaction deposits (ParaView)" },
      { src: "assets/figures/aerosol-targeting.jpg", caption: "Gradient-based targeting: particle paths at the starting breath (73% to target branch) vs the optimised breath (98%)" },
    ],   // e.g. "assets/figures/my-figure.png"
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
    image: [
      { src: "assets/figures/pe-ct-vessels.jpg", caption: "CT pulmonary angiogram (READ dataset, CC0): axial, coronal and sagittal views with the lungs (blue), the vessel map that conditions the model (yellow) and the labelled emboli (red)" },
      { src: "assets/figures/pe-protocols.jpg", caption: "Why the labels disagree: FUMPE labelled twice, each dataset's mix of vessel sizes, how each outlines clots (mean HU), and how a pooled nnU-Net follows the majority (CAD-PE) style" },
    ],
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
    image: "",   // e.g. "assets/figures/my-figure.png"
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
    image: "",   // e.g. "assets/figures/my-figure.png"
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
    image: "",   // e.g. "assets/figures/my-figure.png"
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
    image: "",   // e.g. "assets/figures/my-figure.png"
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
    image: "",   // e.g. "assets/figures/my-figure.png"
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
    image: "",   // e.g. "assets/figures/my-figure.png"
  },
];

// From the CV (Dec 2026). Each group renders as its own heading on the Publications page.
// peer: true groups are counted as peer-reviewed papers on the home page.
const PUBLICATIONS = [
  {
    group: "Journal articles",
    peer: true,
    items: [
      { year: "2026", text: "Nisar, S.A., Arulkumar, R., Jones, B., and Banerjee, D. A Hierarchical Business Model for Translating Digital Twins (DT): A Case Study for Health Care Applications from Research to Market.", venue: "ASME Open Journal of Engineering, Vol. 5, 2026", url: "https://doi.org/10.1115/1.4064961" },
      { year: "2026", text: "Nisar, S.A., Arulkumar, R., Jones, B., Shafiee, S., and Banerjee, D. Enhanced Passivation of Aluminum via Cooperative Effects of Silica Nanoparticles and SDBS in Chloride Environments.", venue: "ASME Open Journal of Engineering, Vol. 5, 2026", url: "https://doi.org/10.1115/1.4071361" },
      { year: "2025", text: "Nisar, S.A., and Banerjee, D. Dynamic Analysis of Aortic Flows: Transient Response of Flow-Compliance and Flow-Resistance When Subjected to Sinusoidal Variations of Input Pressure.", venue: "ASME Open Journal of Engineering, Vol. 4, p. 041004, 2025", url: "https://doi.org/10.1115/1.4067644" },
      { year: "2024", text: "Abbas, W., Khan, B.I., Jamil, T., Nisar, S.A., and Chandio, A.D. Failure Analysis of Y-Anchors of Hot Cyclone Refractory of Circulating Fluidized Bed Boilers.", venue: "Journal of Failure Analysis and Prevention, Vol. 24, No. 6, pp. 2749–2760, 2024", url: "" },
    ],
  },
  {
    group: "Conference papers",
    peer: true,
    items: [
      { year: "2026", text: "Nisar, S.A., and Banerjee, D. Simulation of Fluid–Structure Interaction (FSI) in Bifurcated Airways for Estimating Flow Impedances (Capacitance and Resistance) Using Reduced Order Models (ROM).", venue: "ASME 2026 Fluids Engineering Division Summer Meeting, Bellevue, WA, July 26–29, 2026", url: "" },
      { year: "2026", text: "Nisar, S.A., and Banerjee, D. Evaluation of Silica Nanofluids and Surfactant Additives for Enhanced Corrosion Resistance of Aluminum Substrates.", venue: "ASME 2026 Heat Transfer Summer Conference, Bellevue, WA, July 26–29, 2026", url: "" },
      { year: "2026", text: "Nisar, S.A., and Banerjee, D. Leveraging Fluid-Capacitance-Based Modeling of Airways for Digital Twin Development of Pulmonary Systems.", venue: "11th Thermal and Fluids Engineering Conference (TFEC), Tempe, AZ, Mar. 9–12, 2026", url: "" },
      { year: "2026", text: "Nisar, S.A., Chavan, C.R., Arulkumar, R., Jones, B., Shafiee, S., and Banerjee, D. Modulation of Corrosion Resistance by Varying the Combination of Nanofluids with Additives (Surfactants).", venue: "11th Thermal and Fluids Engineering Conference (TFEC), Tempe, AZ, Mar. 9–12, 2026", url: "" },
      { year: "2025", text: "Bhattacharya, R., Banerjee, D., and Nisar, S.A. Corrosion Mitigation of Metallic and Alloy Substrates Using Nanofluids Based Coolants.", venue: "ASME 2025 Heat Transfer Summer Conference, Westminster, CO, July 8–10, 2025", url: "https://doi.org/10.1115/HT2025-156914" },
      { year: "2025", text: "Nisar, S.A., and Banerjee, D. Immersion Cooling in Data Centers: A Comprehensive Review of Benefits, Challenges, and Future Directions.", venue: "10th Thermal and Fluids Engineering Conference (TFEC), Washington, DC, Mar. 9–12, 2025, pp. 1513–1533", url: "https://doi.org/10.1615/TFEC2025.hpu.056368" },
      { year: "2025", text: "Nisar, S.A., and Banerjee, D. Applying Electrical Circuit Principles to Fluid Dynamics: An RC Circuit Approach to Pipe Flow.", venue: "10th Thermal and Fluids Engineering Conference (TFEC), Washington, DC, Mar. 9–12, 2025, pp. 775–788", url: "https://doi.org/10.1615/TFEC2025.fnd.056401" },
    ],
  },
  {
    group: "Posters",
    peer: false,
    items: [
      { year: "2026", text: "Nisar, S.A., and Banerjee, D. AI-Driven Digital Twins for Predicting Lung Mechanics by Leveraging Computational Fluid Dynamics.", venue: "11th Thermal and Fluids Engineering Conference (TFEC), Tempe, AZ, Mar. 2026 (Thermopedia)", url: "" },
      { year: "2025", text: "Nisar, S.A., Villarreal, K., Arulkumar, R., Jones, B., Chavan, C.R., and Banerjee, D. Investigating Effect of Nano-Fluid with Silica (SiO₂) Nanoparticles and Surfactant (SDBS) on Corrosion of Aluminum.", venue: "9th Annual Texas A&M Conference on Energy, College Station, TX, Sept. 25–26, 2025", url: "" },
      { year: "2025", text: "Nisar, S.A., Villarreal, K., Arulkumar, R., Jones, B., Chavan, C.R., and Banerjee, D. Investigating Effect of Nano-Fluid with Silica (SiO₂) Nanoparticles and Surfactant (SDBS) on Corrosion of Aluminum.", venue: "Texas HSRUs Engineering & Physics Research Showcase, Sept. 12, 2025", url: "" },
      { year: "2025", text: "Nisar, S.A., Villarreal, K., Arulkumar, R., Jones, B., Chavan, C.R., and Banerjee, D. Investigating Nano-Fluid and Surfactant Coolant Corrosion on Aluminum: Implications for Thermal System Reliability.", venue: "Workshop on Computational Image Analyses, Texas A&M Microscopy and Imaging Center, College Station, TX, Aug. 6, 2025 · Best Poster Award", url: "" },
      { year: "2025", text: "Nisar, S.A., and Banerjee, D. Applying Electrical Circuits Principles to Include Dynamics: An RC Circuit Approach to Pipe Flow.", venue: "Eighth Annual Texas A&M Research Computing Symposium, College Station, TX, May 12–14, 2025", url: "" },
      { year: "2025", text: "Nisar, S.A., Villarreal, K., Arulkumar, R., Jones, B., and Banerjee, D. Investigating Nano-Fluid and Surfactant Coolant Corrosion on Aluminum: Implications for Thermal System Reliability.", venue: "Texas A&M Geothermal Research Opportunities Symposium, College Station, TX, Apr. 28, 2025", url: "" },
    ],
  },
  {
    group: "Intellectual property",
    peer: false,
    items: [
      { year: "2024", text: "Nisar, S.A., Lee, J., Chavan, C.R., and Banerjee, D. Novel Processes and Composition of Building Materials (e.g., Concrete and HempCrete) and Materials Used for Transportation (e.g., Asphalt) for Improving Thermal Properties, Thermo-Mechanical Properties and Related Material Properties by Adding and/or Mixing with Appropriate Nanoparticles and/or Allied Precursors (for Generating Nanoparticles In-Situ).", venue: "Invention Disclosure No. 6633TEES25, Texas A&M Innovation, Oct. 2024 (ARPA-E funded)", url: "" },
    ],
  },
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
