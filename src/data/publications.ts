export type Publication = {
  id: string;
  title: string;
  authors: string[];
  year: string;
  citation: string;
  doi?: string;
  arxiv?: string;
  note?: string;
};

export const afdm: Publication = {
  id: "afdm-ep-learning",
  title: "Model-driven aided expectation propagation learning for AFDM signal detection in high-mobility communications",
  authors: ["Jiang, J.", "Ding, C.", "Zheng, W.", "Zhai, X."],
  year: "2026",
  citation: "In 2026 IEEE Wireless Communications and Networking Conference Workshops (WCNCW) (pp. 1–6). IEEE.",
  doi: "10.1109/WCNCW67598.2026.11555619"
};

export const clustering: Publication = {
  id: "multi-view-tensor",
  title: "Multi-view clustering via high-order bipartite graph learning and tensor low-rank representation",
  authors: ["Tang, C.", "Li, M.", "Wang, J.", "Tang, C.", "Jiang, J.", "Wang, T.", "Zhu, E.", "Liu, X."],
  year: "2025",
  citation: "IEEE Transactions on Knowledge and Data Engineering, 37(11), 6521–6534.",
  doi: "10.1109/TKDE.2025.3603594"
};

export const mirna: Publication = {
  id: "dmfmda",
  title: "Decoupled multimodal fusion for miRNA–disease association identification",
  authors: ["Jin, Z.", "Yang, D.", "Liu, Z.", "Zheng, X.", "Jiang, J.", "Tang, C."],
  year: "2026",
  citation: "Biomedical Signal Processing and Control, 127, Article 111167.",
  doi: "10.1016/j.bspc.2026.111167"
};

export const hisa: Publication = {
  id: "hisa",
  title: "Hierarchical graph representation learning from a statistical perspective for generalizable and interpretable protein-ligand binding affinity prediction",
  authors: ["Yao, C.", "Li, S.", "Deng, S.", "Jiang, J.", "Wang, T.", "Tang, C."],
  year: "2026",
  citation: "IEEE Transactions on Computational Biology and Bioinformatics, 23(5), 2078–2090."
};

export const hrMerge: Publication = {
  id: "hr-merge",
  title: "HR-Merge: Model merging with headroom-weighted residual refinement",
  authors: ["Huang, J.", "Zhang, X.", "Cai, R.", "Niu, J.", "Li, J.", "Wang, Y.", "Zhang, J.", "Jiang, J.", "Zhao, J.", "Penn, G.", "Mirzasoleiman, B."],
  year: "2026",
  citation: "",
  arxiv: "2611.27377",
  note: "short version accepted at the NeurIPS 2026 Workshop on Neural Network Artifacts as a New Data Modality"
};

export const multispectral: Publication = {
  id: "multispectral-calibration",
  title: "Efficient layer-wise cross-view calibration and aggregation for multispectral object detection",
  authors: ["He, X.", "Yang, T.", "Yan, T.", "Li, H.", "Ge, Y.", "Ren, Z.", "Liu, Z.", "Jiang, J.", "Tang, C."],
  year: "2026",
  citation: "Electronics, 15(3), Article 498.",
  doi: "10.3390/electronics15030498"
};

export const waveform: Publication = {
  id: "zc-ofdm-leo",
  title: "ZC-OFDM-aided waveform design for LEO satellite integrated communication and navigation",
  authors: ["Duan, C.", "Xiao, L.", "Jiang, J.", "Zhou, J.", "Xiao, P.", "Jiang, T."],
  year: "2026",
  citation: "IEEE Wireless Communications Letters, 15, 36–40.",
  doi: "10.1109/LWC.2025.3620133"
};

export const publications = [afdm, clustering, mirna, hisa, hrMerge, multispectral, waveform];
