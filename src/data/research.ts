import {
  huanLab, huanResearch, leleLab, leleResearch, xiaoLab, xiaoResearch,
  type Experience
} from "./experience";
import { afdm, clustering, hisa, mirna, multispectral, waveform } from "./publications";

export type FigureKind =
  | "signal"
  | "spectrum"
  | "workflow"
  | "graph"
  | "grid"
  | "orbit"
  | "biofusion"
  | "deconvolution"
  | "iodine";

export type ResearchItem = {
  slug: string;
  title: string;
  shortTitle: string;
  appointment: Experience;
  statements: [string, ...string[]];
  topics: string[];
  publicationIds: string[];
  resources: { label: string; href: string }[];
  visual?: {
    label: string;
    caption: string;
    kind: FigureKind;
  };
  featured?: boolean;
  legacy?: {
    sections: { title: string; paragraphs: string[] }[];
  };
};

export const research: ResearchItem[] = [
  {
    slug: "afdm-detection",
    title: afdm.title,
    shortTitle: "AFDM detection",
    appointment: xiaoLab,
    statements: [xiaoResearch.afdm],
    topics: ["AFDM", "expectation propagation (EP)"],
    publicationIds: [afdm.id],
    resources: [{ label: "Code (outside CV)", href: "https://github.com/JiaheJiang/GNN_AFDM_detector" }],
    visual: { label: "AFDM detection illustration", caption: "AFDM signal detection", kind: "signal" },
    featured: true
  },
  {
    slug: "multispectral-detection",
    title: multispectral.title,
    shortTitle: "Multispectral detection",
    appointment: xiaoLab,
    statements: [xiaoResearch.multispectral],
    topics: ["LCMA", "RGB–IR object detector"],
    publicationIds: [multispectral.id],
    resources: [],
    visual: { label: "LCMA illustration", caption: "RGB–IR object detection", kind: "spectrum" },
    featured: true
  },
  {
    slug: "zc-ofdm-leo-ican",
    title: waveform.title,
    shortTitle: "ZC-OFDM-aided waveform design",
    appointment: xiaoLab,
    statements: [xiaoResearch.waveform],
    topics: ["LEO satellite waveforms", "pilot optimization"],
    publicationIds: [waveform.id],
    resources: [],
    visual: { label: "LEO satellite waveform illustration", caption: "Doppler-resilient LEO satellite waveforms", kind: "orbit" }
  },
  {
    slug: "dia-deconvolution",
    title: "DIA deconvolution for single-cell metabolomics",
    shortTitle: "DIA deconvolution",
    appointment: huanLab,
    statements: [huanResearch.deconvolution, huanResearch.validation, huanResearch.matching],
    topics: ["DIA deconvolution", "single-cell metabolomics"],
    publicationIds: [],
    resources: [],
    visual: { label: "DIA deconvolution illustration", caption: "DIA deconvolution", kind: "deconvolution" },
    featured: true
  },
  {
    slug: "lc-ms-automation",
    title: "META-Flow",
    shortTitle: "META-Flow",
    appointment: huanLab,
    statements: [huanResearch.metaFlow],
    topics: ["LC-MS", "real-time monitoring", "recalibration"],
    publicationIds: [],
    resources: [],
    visual: { label: "META-Flow illustration", caption: "META-Flow, an automated LC-MS platform", kind: "workflow" }
  },
  {
    slug: "multi-view-clustering",
    title: clustering.title,
    shortTitle: "Multi-view clustering",
    appointment: xiaoLab,
    statements: [xiaoResearch.clustering],
    topics: ["multi-view clustering", "bipartite graph learning"],
    publicationIds: [clustering.id],
    resources: [],
    visual: { label: "Multi-view graph illustration", caption: "High-order bipartite graph learning", kind: "graph" }
  },
  {
    slug: "decoupled-mirna-disease",
    title: mirna.title,
    shortTitle: "miRNA–disease association prediction",
    appointment: xiaoLab,
    statements: [xiaoResearch.mirna],
    topics: ["multimodal fusion", "miRNA–disease association prediction"],
    publicationIds: [mirna.id],
    resources: [{ label: "Code (outside CV)", href: "https://github.com/zixiaojin66/DMFMDA" }],
    visual: { label: "Multimodal fusion illustration", caption: "GAT-based multimodal fusion", kind: "biofusion" }
  },
  {
    slug: "hisa",
    title: hisa.title,
    shortTitle: "HISA",
    appointment: xiaoLab,
    statements: [xiaoResearch.hisa],
    topics: ["statistical attention", "protein-ligand binding affinity prediction"],
    publicationIds: [hisa.id],
    resources: []
  },
  {
    slug: "power-grid-robustness",
    title: "Streamlit platform for power-grid resilience analysis",
    shortTitle: "Power-grid resilience analysis",
    appointment: leleLab,
    statements: [leleResearch.platform, leleResearch.grid],
    topics: ["Streamlit", "weighted Cheeger constant"],
    publicationIds: [],
    resources: [],
    visual: { label: "Power-grid resilience illustration", caption: "Power-grid resilience analysis", kind: "grid" }
  },
  {
    slug: "iodofinder",
    title: "IodoFinder for Iodinated Compound Discovery",
    shortTitle: "IodoFinder",
    appointment: huanLab,
    statements: ["LC-MS/MS analysis work for detecting and annotating iodine-containing compounds, using iodine's characteristic mass behavior to flag candidate iodinated features for follow-up."],
    topics: ["Iodinated compounds", "LC-MS/MS", "Compound annotation"],
    publicationIds: [],
    resources: [],
    visual: {
      label: "Iodine signature screening",
      caption: "LC-MS/MS features carrying iodine mass signatures are flagged and matched to an iodine database.",
      kind: "iodine"
    },
    legacy: {
      sections: [
        { title: "Overview", paragraphs: ["This project targets iodinated organic compounds specifically, using the distinctive mass behavior of iodine to separate likely iodine-containing features from the broader LC-MS/MS background."] },
        {
          title: "My contribution",
          paragraphs: [
            "Developed IodoFinder analysis for flagging iodine-containing features in LC-MS/MS data.",
            "Used iodine-specific mass signatures to prioritize candidate iodinated compounds for annotation.",
            "Matched flagged features against an iodine-focused reference database to support identification."
          ]
        },
        { title: "Technical contribution", paragraphs: ["IodoFinder-style screening of LC-MS/MS data for iodine mass signatures and neutral-loss patterns, with matching against an iodine-focused reference database for candidate annotation."] },
        { title: "Approach", paragraphs: ["IodoFinder exploits the characteristic mass behavior of iodine so that iodinated compounds can be picked out of complex LC-MS/MS data and cross-referenced against a dedicated iodine database, rather than screened with a generic untargeted pipeline."] },
        {
          title: "Evidence",
          paragraphs: [
            "The repository previously linked here is unavailable to public visitors.",
            "The site describes the identification approach without publishing restricted datasets."
          ]
        },
        {
          title: "Limitations",
          paragraphs: [
            "Annotations are candidate-level and depend on database coverage of iodinated compounds.",
            "The page describes the screening method rather than confirmed structural identifications."
          ]
        }
      ]
    }
  }
];
