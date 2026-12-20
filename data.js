// ─────────────────────────────────────────────────────────────
//  Edit this file to update the site. Everything on the page
//  (projects, publications, talks, links) is rendered from here.
// ─────────────────────────────────────────────────────────────

const PROFILE = {
  name: "Syed Anas Nisar",
  role: "Ph.D. Candidate, Dissertation Fellow",
  affiliation: "Texas A&M University · Advisor: Prof. Debjyoti Banerjee",
  tagline:
    "I turn medical images into patient-specific insight. I segment and register CT and 4D CT of the chest, measure regional ventilation and tissue stiffness, and train deep-learning models that read CT scans. I then build these into digital twins of the human lung.",
};

// Contact section. Leave a value as "" to hide that entry on the site.
const CONTACT = {
  email: "anas_nisar@tamu.edu",
  phone: "+1 (979) 709-0691",
  linkedin: "https://www.linkedin.com/in/syed-anas-nisar-685967199/",
  scholar: "https://scholar.google.com/citations?hl=en&user=7cS7ImMAAAAJ",
  cv: "assets/cv.pdf",
  github: "",
  location: "Texas, USA",
  photo: "assets/photos/headshot-studio.jpg",
};

// Honors & recognition (home page)
const HONORS = [
  {
    title: "Dissertation Fellowship, 2026–2027",
    org: "Texas A&M Graduate and Professional School",
    year: "2026",
    text: "Awarded for dissertation research on patient-specific digital twins of the respiratory system that turn high-fidelity simulations into reduced-order models for real-time ventilator decision support.",
    logo: "assets/logos/tamu.svg",
    image: "",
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
      { name: "Texas A&M University", note: "Ph.D., Mechanical Engineering (expected Aug 2027) · M.S., Mechanical Engineering (Dec 2025)", logo: "assets/logos/tamu.svg", url: "https://www.tamu.edu" },
      { name: "NED University of Engineering & Technology", note: "B.E., Mechanical Engineering (Aug 2023) · Karachi, Pakistan", logo: "assets/logos/ned.png", url: "https://www.neduet.edu.pk" },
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
  "I am a Ph.D. candidate at Texas A&M working where medical imaging meets computational modelling. I turn chest CT and 4D CT into patient-specific measurements: airways, lobes and vessels, regional ventilation, tissue stiffness and blood clots.",
  "I segment and register lung images, train 3D deep-learning models in PyTorch and nnU-Net with patient-level validation, and use my background in fluid-structure interaction and reduced-order modelling to build these into real-time digital twins for ventilator management.",
];

const SKILLS = [
  { group: "Medical imaging", items: ["CT, CTPA, 4D CT", "DICOM / NIfTI", "Airway, lobe & vessel segmentation", "Deformable registration", "Elastix, ANTs", "Landmark (TRE) validation", "Regional ventilation & strain", "SimpleITK / ITK", "3D Slicer", "TotalSegmentator", "3D visualization (PyVista, VTK)"] },
  { group: "Machine learning", items: ["PyTorch", "MONAI", "nnU-Net / 3D U-Net", "JAX", "Physics-informed neural networks", "Reinforcement learning (Stable-Baselines3, Gymnasium)", "Patient-level cross-validation", "Differentiable simulation"] },
  { group: "Programming & computing", items: ["Python", "NumPy, SciPy, pandas", "scikit-image, nibabel", "MATLAB", "HPC / Slurm", "Linux", "Git"] },
  { group: "Simulation", items: ["ANSYS Fluent", "ANSYS Mechanical", "Abaqus", "OpenFOAM", "SimScale", "CFD", "Two-way FSI", "Hyperelastic FEA", "Anisotropic soft-tissue modeling", "Mesh convergence, V&V", "SolidWorks"] },
  { group: "Reduced-order modeling", items: ["RC networks", "Lumped-parameter lung models", "Regression-based ROMs", "Neural surrogates", "Inverse problems", "Digital twins"] },
  { group: "Experimental", items: ["SEM, TEM, FIB", "EDS, XPS", "Electrochemistry (OCP, LSV, CV)", "IR thermography", "Thermocouples"] },
  { group: "Translation & communication", items: ["NSF I-Corps customer discovery", "Stakeholder interviews", "MVP development", "Technical writing", "Teaching & mentoring"] },
];

// add hidden: true to a project to keep it off the site; tags drive the filter buttons; set image to a file in assets/figures/ to show a figure
const PROJECTS = [
  {
    title: "Patient-Specific Lung Digital Twin from 4D CT",
    tags: ["Imaging", "Digital twin", "CFD"],
    summary:
      "Builds a patient's lung model directly from 4D CT. I segment the airway tree and lobes, assign every lung region to the airway that feeds it, register all breathing phases to measure regional ventilation, and fit a whole-lung resistance–compliance model (G0–G23, with FSI-derived airway laws) to the patient's own breathing.",
    highlights: [
      "Airway-tree and lobe segmentation from CT",
      "Deformable registration across all breathing phases",
      "Regional ventilation measured directly from imaging",
    ],
    stack: ["Python", "4D CT", "Airway segmentation", "Deformable registration", "TotalSegmentator", "scikit-image / nibabel", "RC networks", "ANSYS Fluent FSI"],
    links: [],
    image: [
      { src: "assets/figures/twin-4dct-airways.jpg", caption: "4D CT: airway tree segmented from the scan (left) and the lung territory fed by each airway outlet on a coronal CT slice (right)" },
    ],
  },
  {
    title: "Deep Learning for Pulmonary Embolism Segmentation on CT",
    tags: ["Imaging", "AI"],
    summary:
      "3D segmentation of pulmonary emboli on CT pulmonary angiography (CTPA). I train and evaluate deep-learning models on public CTPA datasets with patient-level validation, and use automatic lung and vessel segmentation to see where in the pulmonary tree models succeed and where they fail.",
    highlights: [
      "3D nnU-Net / U-Net segmentation of emboli on CTPA",
      "Patient-level cross-validation and multi-dataset testing",
      "Automatic lung and vessel maps with TotalSegmentator",
    ],
    stack: ["Python", "PyTorch", "nnU-Net", "3D U-Net", "TotalSegmentator", "CT pulmonary angiography", "Medical image segmentation", "Slurm / HPC"],
    links: [],
    image: [
      { src: "assets/figures/pe-ct-vessels.jpg", caption: "CT pulmonary angiogram (public READ dataset, CC0): axial, coronal and sagittal views with the lungs (blue), pulmonary vessels (yellow) and labelled emboli (red)" },
    ],
  },
  {
    title: "Regional Lung Stiffness from Paired CT",
    tags: ["Imaging", "Inverse mechanics", "AI"],
    summary:
      "Recovers a regional stiffness map of the lung from an exhale/inhale CT pair with a finite-strain weak-form inversion, comparing a classical RBF + truncated-SVD solver with a weak-form PINN. Tested on patient-specific synthetic surrogates built from 50 patient CT scans to find the registration accuracy that stiffness maps actually need.",
    highlights: [
      "50 patient CT scans (healthy, COPD and 4D CT)",
      "Stiff regions planted in real patient anatomy, then recovered from breathing motion",
    ],
    stack: ["Python", "NumPy / SciPy", "FEM", "Finite-strain mechanics", "Inverse problems", "PINN", "Image registration", "Slurm / HPC"],
    links: [],
    image: [
      { src: "assets/figures/lung-stiffness-row.jpg", caption: "Relative lung-tissue stiffness on a coronal CT slice: a planted stiff region and its recovery from breathing motion" },
    ],
  },
  {
    title: "Learn-to-Target: PINN-Accelerated, RL-Optimized Aerosol Delivery",
    tags: ["CFD", "AI", "Reinforcement learning"],
    summary:
      "A differentiable airway model (a PINN flow surrogate plus a JAX particle tracker) for targeting inhaled drugs to specific lung regions. Gradients give deposition sensitivity maps; a Soft Actor-Critic agent learns multi-step breathing waveforms that steer aerosol where it is needed.",
    highlights: [
      "Whole-lung geometry: trachea to generation 6 (64 outlets)",
      "Fluent FSI training data, Re 500–2000, validated against OpenFOAM",
      "Autodiff vs finite-difference gradient checks",
    ],
    stack: ["Python", "JAX", "TensorFlow", "ANSYS Fluent", "OpenFOAM", "ParaView", "Particle tracking", "Soft Actor-Critic (RL)"],
    links: [],
    image: [
      { src: "assets/figures/aerosol-g0g6.webp", caption: "Whole airway G0–G6, trachea to all 64 outlets: tracer particles carried by the steady Fluent RANS flow at 60 L/min, coloured by speed (ParaView)" },
      { src: "assets/figures/aerosol-g3g5.webp", caption: "Lagrangian tracker in the G3–G5 airway: 2,000 particles (10 µm) at Re 1500, coloured by speed; clusters at the carinas are impaction deposits (ParaView)" },
    ],
  },
  {
    title: "Pendelluft: Physiology, Monitoring and Ventilatory Management",
    tags: ["Review", "Digital twin"],
    summary:
      "Structured review of 30+ clinical and physiological studies since 2020 on pendelluft (gas moving between lung regions without a change in tidal volume), interpreted with a two-compartment spring–damper model that explains when PEEP and pressure support reduce it.",
    highlights: [
      "Structured PubMed search, 2020–2026",
      "Mechanistic two-compartment model",
    ],
    stack: ["Systematic literature review", "PubMed search", "Respiratory physiology", "Mechanical ventilation", "Analytical modelling"],
    links: [],
    image: [
      { src: "assets/figures/pendelluft-concept.jpg", caption: "How pendelluft arises: (A) controlled ventilation, (B) strong spontaneous effort pulling air from aerated into injured lung, (C) bedside detection with electrical impedance tomography" },
    ],
  },
  {
    title: "Translating Healthcare Digital Twins from Research to Market",
    tags: ["Digital twin", "Entrepreneurship"],
    summary:
      "A four-stage business model for taking healthcare digital twins from research pilots to hospital integration, comparing enterprise and startup platforms in a cardiovascular case study. From NSF I-Corps customer discovery, I developed the Innovation Convergence Framework, a roadmap from vision and validation to regulatory approval and launch.",
    highlights: [
      "Four-stage pathway from research to full-scale hospital integration",
      "Innovation Convergence Framework from NSF I-Corps customer discovery",
      "End users vs. economic buyers: who adopts and who pays in hospitals",
    ],
    stack: ["Business model canvas", "Customer discovery", "Technology readiness levels", "Software as a medical device", "Regulatory strategy", "Market analysis", "NSF I-Corps"],
    links: [{ label: "Read the paper", url: "https://doi.org/10.1115/1.4064961" }],
    image: [
      { src: "assets/figures/innovation-convergence.jpg", caption: "Innovation Convergence Framework: the iterative path from vision and customer validation through IP, funding, proof of concept, clinical validation and regulatory approval to launch and refinement" },
    ],
  },
];

// From the CV (Dec 2026). section = top heading on the Publications page; each group renders as a sub-heading under it.
// peer: true groups are counted as peer-reviewed papers on the home page.
const PUBLICATIONS = [
  {
    section: "Publications",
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
    section: "Publications",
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
    section: "Posters & Oral Presentations",
    group: "Oral presentations",
    peer: false,
    items: [
      { year: "2026", text: "Nisar, S.A., and Banerjee, D. Simulation of Fluid–Structure Interaction (FSI) in Bifurcated Airways for Estimating Flow Impedances (Capacitance and Resistance) Using Reduced Order Models (ROM).", venue: "ASME 2026 Fluids Engineering Division Summer Meeting, Bellevue, WA, July 26–29, 2026", url: "" },
      { year: "2026", text: "Nisar, S.A., and Banerjee, D. Evaluation of Silica Nanofluids and Surfactant Additives for Enhanced Corrosion Resistance of Aluminum Substrates.", venue: "ASME 2026 Heat Transfer Summer Conference, Bellevue, WA, July 26–29, 2026", url: "" },
      { year: "2026", text: "Nisar, S.A., and Banerjee, D. Leveraging Fluid-Capacitance-Based Modeling of Airways for Digital Twin Development of Pulmonary Systems.", venue: "11th Thermal and Fluids Engineering Conference (TFEC), Tempe, AZ, Mar. 9–12, 2026", url: "" },
      { year: "2026", text: "Nisar, S.A., Chavan, C.R., Arulkumar, R., Jones, B., Shafiee, S., and Banerjee, D. Modulation of Corrosion Resistance by Varying the Combination of Nanofluids with Additives (Surfactants).", venue: "11th Thermal and Fluids Engineering Conference (TFEC), Tempe, AZ, Mar. 9–12, 2026", url: "" },
      { year: "2025", text: "Nisar, S.A., and Banerjee, D. Immersion Cooling in Data Centers: A Comprehensive Review of Benefits, Challenges, and Future Directions.", venue: "10th Thermal and Fluids Engineering Conference (TFEC), Washington, DC, Mar. 9–12, 2025", url: "" },
      { year: "2025", text: "Nisar, S.A., and Banerjee, D. Applying Electrical Circuit Principles to Fluid Dynamics: An RC Circuit Approach to Pipe Flow.", venue: "10th Thermal and Fluids Engineering Conference (TFEC), Washington, DC, Mar. 9–12, 2025", url: "" },
    ],
  },
  {
    section: "Posters & Oral Presentations",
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
    section: "Publications",
    group: "Intellectual property",
    peer: false,
    items: [
      { year: "2024", text: "Nisar, S.A., Lee, J., Chavan, C.R., and Banerjee, D. Novel Processes and Composition of Building Materials (e.g., Concrete and HempCrete) and Materials Used for Transportation (e.g., Asphalt) for Improving Thermal Properties, Thermo-Mechanical Properties and Related Material Properties by Adding and/or Mixing with Appropriate Nanoparticles and/or Allied Precursors (for Generating Nanoparticles In-Situ).", venue: "Invention Disclosure No. 6633TEES25, Texas A&M Innovation, Oct. 2024 (ARPA-E funded)", url: "" },
    ],
  },
];

