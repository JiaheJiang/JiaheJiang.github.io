export const education = [
  {
    title: "Bachelor of Science in Computer Science",
    org: "University of British Columbia",
    date: "Expected Dec 2026",
    detail: "Cumulative GPA: 87.3/100"
  },
  {
    title: "Globex Julmester Program",
    org: "Peking University",
    date: "Jul 2024"
  }
];

export const huanResearch = {
  deconvolution: "Develop single-cell metabolomics pipelines with DIA deconvolution, blank correction, feature filtering, dataset-specific libraries, and visualization, tripling metabolite identifications in one dataset",
  validation: "Applied multi-evidence validation to 100+ raw single-cell LC-MS files using fragment co-elution, isotope patterns, mass accuracy, and blanks to identify weak signals likely to be cell-derived",
  metaFlow: "Lead development of META-Flow, an automated LC-MS platform for real-time monitoring, alignment, quality alerts, and recalibration, reducing mean mass error in saliva samples from ∼4 to 1.5 ppm",
  matching: "Optimized single-cell LC-MS/MS spectral-library matching by reversing the search direction between experimental and reference spectra, cutting runtime by 47%, from 38 to 20 minutes"
};

export const leleResearch = {
  platform: "Lead development of a Streamlit platform for power-grid resilience analysis in collaboration with BC Hydro, Rogers, and NRC Canada, using the weighted Cheeger constant to assess connectivity under simulated outages",
  grid: "Built an editable distance-weighted grid graph and adapted a node-importance score to prioritize substation protection; currently extending the platform to optimize switch placement under geographic and budget constraints"
};

export const xiaoResearch = {
  clustering: "Refined a high-order bipartite graph-learning model and evaluated it on eight multi-view clustering benchmarks, achieving a 5.6-point ACC improvement over ESTMC on YouTubeFace50",
  afdm: "Developed DeepEP-AFDM by unfolding expectation propagation (EP) with learned priors and damping, reducing symbol error rate (SER) by ∼10× over classical EP at the same O(LN²) complexity",
  waveform: "Investigated Doppler-resilient LEO satellite waveforms, using genetic algorithms for pilot optimization, reducing simulated ranging RMSE by 33.9 m at 0 dB SNR compared with the best-performing conventional pilot scheme",
  multispectral: "Contributed to experiments on three multispectral detection benchmarks validating LCMA, an RGB–IR object detector that addresses cross-modal misalignment and feature redundancy",
  mirna: "Evaluated a GAT-based multimodal fusion model for miRNA–disease association prediction against 11 baselines; the model outperformed the second-best method, MAMFGAT, in accuracy by 2.05 and 1.71 percentage points on HMDD v2.0 and v3.2, respectively",
  hisa: "Integrated statistical attention into HISA, weighting protein and ligand clusters separately via normalized second-order moments and reducing binding-affinity prediction RMSE by 1.2–4.6% relative to pairwise self-attention across three PDBbind test sets"
};

export type Experience = {
  title: string;
  org: string;
  date: string;
  location: string;
  bullets: string[];
  href?: string;
};

export const huanLab = {
  title: "Research Assistant",
  org: "UBC Department of Chemistry – Huan Lab",
  date: "Jan 2026 – Present",
  location: "Vancouver, Canada (On-site)",
  bullets: Object.values(huanResearch),
  href: "/research/dia-deconvolution/"
} satisfies Experience;

export const leleLab = {
  title: "Research Assistant",
  org: "UBC Department of Electrical and Computer Engineering – Lele Lab",
  date: "Jan 2026 – Present",
  location: "Vancouver, Canada (Hybrid)",
  bullets: Object.values(leleResearch),
  href: "/research/power-grid-robustness/"
} satisfies Experience;

export const xiaoLab = {
  title: "Research Assistant",
  org: "University of Surrey – Xiao Lab",
  date: "Sep 2024 – Sep 2026",
  location: "Surrey, U.K. (Remote)",
  bullets: Object.values(xiaoResearch),
  href: "/research/#lab-xiao"
} satisfies Experience;

export const pointQuest = "Built role-based access control for the UBC PointQuest platform using a JavaScript frontend and a MongoDB database, with separate permissions and workflows for instructors and students";

export const researchExperience: Experience[] = [huanLab, leleLab, xiaoLab];
export const workExperience: Experience[] = [
  {
    title: "Technology & Innovation Assistant",
    org: "UBC Faculty of Education – Learning Design & Digital Innovation",
    date: "Sep 2025 – Apr 2026",
    location: "Vancouver, Canada",
    bullets: [
      pointQuest,
      "Developed and delivered five workshops for over 200 participants on the capabilities and limitations of generative AI, covering responsible LLM use, AI-assisted presentations, and voice synthesis",
      "Collaborated with faculty, learning designers, and technical staff to develop generative AI and interactive learning tools for educational use"
    ],
    href: "/projects/#pointquest"
  },
  {
    title: "Digital Information Technologies & Solutions Co-op",
    org: "Sanofi",
    date: "Sep 2024 – Aug 2025",
    location: "Toronto, Canada",
    bullets: [
      "Supported manufacturing execution and process-information systems in a regulated pharmaceutical setting, working with cross-functional teams to maintain operational continuity",
      "Performed GxP-compliant qualification and validation of over 500 peripheral devices used in pharmaceutical manufacturing, producing traceable, audit-ready documentation to ensure data integrity and reproducibility",
      "Built Power BI dashboards that track operational and cybersecurity data, helping stakeholders spot unusual access patterns and data exposure risks"
    ]
  }
];

export const volunteerExperience: Experience[] = [
  {
    title: "Senior Student Mentor",
    org: "UBC Computer Science – Tri-Mentoring Program",
    date: "Sep 2025 – Apr 2026",
    location: "Vancouver, Canada",
    bullets: [
      "Mentored undergraduates in biweekly meetings on course planning and exam preparation and shared resources to support their co-op and research applications"
    ]
  },
  {
    title: "Project Lead",
    org: "Hubei Provincial Red Cross Society – Qinghe Volunteer Team",
    date: "Jul 2022 – Dec 2025",
    location: "Wuhan, China",
    bullets: [
      "Co-founded a Red Cross youth volunteer team and grew it from 12 to 78 members, organizing over 50 school and community service initiatives that reached nearly 1,400 people",
      "Led community outreach programs supporting youth and underserved populations, with a focus on CPR/AED training, health education, psychological support, and safety awareness",
      "Organized a 32-member volunteer team to deliver five public awareness campaigns on blood, stem cell, and organ donation, engaging 600 community members through face-to-face outreach"
    ]
  }
];

export const awards = [
  { title: "Work Learn International Undergraduate Research Award, UBC", session: "2026 Summer Session" },
  { title: "Dean’s List, UBC", session: "2025–2026 Winter Session" },
  { title: "Go Global International Learning Programs Award, UBC", session: "2024 Summer Session" },
  { title: "Dean’s List, UBC", session: "2022–2024 Winter Sessions" },
  { title: "Outstanding International Student Award, UBC", session: "2022–2023 Winter Session" }
];

export const skillGroups = [
  { title: "Programming Languages", detail: "Python, Java, C++, C, SQL, R, JavaScript" },
  { title: "Machine Learning", detail: "Deep learning, graph neural networks, multimodal learning, generative models (VAEs, diffusion), Bayesian inference" },
  { title: "Libraries & Frameworks", detail: "PyTorch, TensorFlow, scikit-learn, NumPy, pandas, FastAPI, React, Streamlit" },
  { title: "Tools", detail: "Git, GitHub, conda, Jupyter Notebook, MongoDB, Power BI" },
  { title: "Domains", detail: "LC-MS/MS data analysis, signal processing, network robustness" }
];

export const languages = ["English: Advanced proficiency", "Chinese: Native proficiency"];
