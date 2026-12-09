import assert from "node:assert/strict";
import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import test from "node:test";

const root = process.cwd();
const dist = path.join(root, "dist");

async function readBuiltPage(route) {
  const file =
    route === "/404"
      ? path.join(dist, "404.html")
      : path.join(dist, route.replace(/^\//, ""), "index.html");
  return readFile(file, "utf8");
}

async function pathExists(filePath) {
  try {
    await stat(filePath);
    return true;
  } catch {
    return false;
  }
}

async function listHtmlFiles(dir = dist) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = await Promise.all(
    entries.map((entry) => {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) return listHtmlFiles(fullPath);
      return entry.name.endsWith(".html") ? [fullPath] : [];
    }),
  );
  return files.flat();
}

test("build emits the expected visitor routes", async () => {
  const routes = [
    "index.html",
    "research/index.html",
    "research/afdm-detection/index.html",
    "research/multispectral-detection/index.html",
    "research/zc-ofdm-leo-ican/index.html",
    "research/multi-view-clustering/index.html",
    "research/decoupled-mirna-disease/index.html",
    "research/dia-deconvolution/index.html",
    "research/iodofinder/index.html",
    "research/lc-ms-automation/index.html",
    "research/power-grid-robustness/index.html",
    "research/hisa/index.html",
    "publications/index.html",
    "projects/index.html",
    "projects/quant-trader/index.html",
    "projects/w-network/index.html",
    "projects/cosmetic-warehouse/index.html",
    "about/index.html",
    "experience/index.html",
    "404.html"
  ];

  for (const route of routes) {
    assert.equal(await pathExists(path.join(dist, route)), true, `${route} missing`);
  }
  assert.equal(await pathExists(path.join(dist, "contact/index.html")), false, "contact route should not be built");
});

test("homepage presents the planned positioning and primary journeys", async () => {
  const html = await readBuiltPage("/");
  assert.match(html, /Jiahe Jiang/);
  assert.match(html, /Bachelor of Science in Computer Science/);
  assert.match(html, /multimodal and graph representation learning/);
  assert.match(html, /href="\/files\/Jiahe_Fall_2026_CV\.pdf"/);
  assert.match(html, /Explore research/);
  assert.match(html, /View CV/);
  assert.match(html, /AFDM detection/);
  assert.match(html, /DIA deconvolution/);
});

test("homepage keeps contact and profile links as accessible icons only", async () => {
  const html = await readBuiltPage("/");
  assert.match(html, /aria-label="Email"/);
  assert.match(html, /aria-label="GitHub"/);
  assert.match(html, /aria-label="ORCID"/);
  assert.match(html, /aria-label="LinkedIn"/);
  assert.match(html, /mailto:jiahe72@student\.ubc\.ca/);
  assert.match(html, /https:\/\/github\.com\/JiaheJiang/);
  assert.match(html, /https:\/\/orcid\.org\/0009-0000-6879-9320/);
  assert.match(html, /https:\/\/www\.linkedin\.com\/in\/jiahecrystaljiang\//);
  assert.match(html, /class="scholar-links icon-links"/);
  assert.doesNotMatch(html, />Email<\/a>/);
  assert.doesNotMatch(html, />GitHub<\/a>/);
  assert.doesNotMatch(html, />ORCID<\/a>/);
  assert.doesNotMatch(html, /href="\/contact\//);
  assert.doesNotMatch(html, /Contact Jiahe/);
});

test("contact page and navigation are removed", async () => {
  const htmlFiles = await listHtmlFiles();
  for (const file of htmlFiles) {
    const html = await readFile(file, "utf8");
    assert.doesNotMatch(html, /href="\/contact\//, `${file} still links to contact page`);
    assert.doesNotMatch(html, />\s*Contact\s*</, `${file} still renders Contact navigation`);
  }
});

test("homepage follows the compact academic section structure", async () => {
  const html = await readBuiltPage("/");
  assert.doesNotMatch(html, /site-footer|Footer navigation/);
  assert.doesNotMatch(html, />News</);
  assert.doesNotMatch(html, />Honors</);
  assert.match(html, /<h2>Publications<\/h2>/);
  assert.match(html, /<h2>Projects<\/h2>/);

  const publicationsIndex = html.indexOf("<h2>Publications</h2>");
  const projectsIndex = html.indexOf("<h2>Projects</h2>");
  assert.ok(publicationsIndex > -1, "homepage is missing Publications section");
  assert.ok(projectsIndex > -1, "homepage is missing Projects section");
  assert.ok(
    publicationsIndex < projectsIndex,
    "Projects should appear directly after Publications in the homepage hierarchy",
  );
});

test("publication page presents source-backed citation metadata", async () => {
  const html = await readBuiltPage("/publications");
  assert.doesNotMatch(html, /Scholarly records/);
  assert.doesNotMatch(html, /Metadata note/);
  assert.match(html, /Biomedical Signal Processing and Control, 127, Article 111167/);
  assert.match(html, /IEEE Wireless Communications and Networking Conference Workshops \(WCNCW\)/);
  assert.match(html, /Article 498/);
  assert.match(html, /2078–2090/);
  assert.match(html, /short version accepted at the NeurIPS 2026 Workshop on Neural Network Artifacts as a New Data Modality/);
  assert.match(html, /10\.1109\/LWC\.2025\.3620133/);
  assert.match(html, /10\.1109\/TKDE\.2025\.3603594/);
  assert.doesNotMatch(html, /et al\.\s*,\s*et al\./i);
});

test("about page presents awards and leadership with launch-ready wording", async () => {
  const html = await readBuiltPage("/about");
  assert.match(html, /<h2>Awards<\/h2>/);
  assert.match(html, /Cumulative GPA: 87\.3\/100/);
  assert.match(html, /Work Learn International Undergraduate Research Award, UBC/);
  assert.match(html, /2025–2026 Winter Session/);
  assert.match(html, /2022–2024 Winter Sessions/);
  assert.match(html, /Go Global International Learning Programs Award, UBC/);
  assert.match(html, /Outstanding International Student Award, UBC/);
  assert.match(html, /Senior Student Mentor/);
  assert.match(html, /Hubei Provincial Red Cross Society/);
  assert.match(html, /generative models \(VAEs, diffusion\), Bayesian inference/);
  assert.match(html, /Chinese: Native proficiency/);
  assert.doesNotMatch(html, /Personal interests outside the CV/);
});

test("research pages include document-grounded technical details and polished visuals", async () => {
  const researchHtml = await readBuiltPage("/research");
  assert.match(researchHtml, /Decoupled multimodal fusion/);
  assert.match(researchHtml, /ZC-OFDM/);
  assert.doesNotMatch(researchHtml, /placeholder/i);

  const afdmHtml = await readBuiltPage("/research/afdm-detection");
  assert.match(afdmHtml, /learned priors and damping/);
  assert.match(afdmHtml, /∼10× over classical EP/);

  const multispectralHtml = await readBuiltPage("/research/multispectral-detection");
  assert.match(multispectralHtml, /Contributed to experiments on three multispectral detection benchmarks/);
  assert.doesNotMatch(multispectralHtml, /corresponding author/);

  const clusteringHtml = await readBuiltPage("/research/multi-view-clustering");
  assert.match(clusteringHtml, /5\.6-point ACC improvement over ESTMC on YouTubeFace50/);

  const mirnaHtml = await readBuiltPage("/research/decoupled-mirna-disease");
  assert.match(mirnaHtml, /2\.05 and 1\.71 percentage points/);

  const hisaHtml = await readBuiltPage("/research/hisa");
  assert.match(hisaHtml, /1\.2–4\.6% relative to pairwise self-attention/);
});

test("publication presentation preserves the author order and citation wording from the CV", async () => {
  const htmlFiles = await listHtmlFiles();
  const publicationsHtml = await readBuiltPage("/publications");

  assert.match(publicationsHtml, /Jiang, J\..*Ding, C\..*Zheng, W\..*Zhai, X\./);
  assert.match(publicationsHtml, /ZC-OFDM-aided waveform design/);
  assert.doesNotMatch(publicationsHtml, /Jin, Zixiao|Proposes DMFMDA|Introduces DeepEP-AFDM|Presents LCMA/);
  assert.doesNotMatch(publicationsHtml, /Research case/i);

  for (const file of htmlFiles) {
    const html = await readFile(file, "utf8");
    assert.doesNotMatch(html, /case stud/i, `${file} still contains case-study wording`);
  }
});

test("built pages include metadata and valid internal links", async () => {
  const htmlFiles = await listHtmlFiles();
  assert.ok(htmlFiles.length > 0, "no built HTML files found");

  for (const file of htmlFiles) {
    const html = await readFile(file, "utf8");
    assert.match(html, /<title>.+<\/title>/, `${file} missing title`);
    assert.match(html, /<meta name="description"/, `${file} missing description`);

    const internalLinks = html.matchAll(/href="(\/[^"#?]*)?(?:\?[^"#]*)?(?:#([^"]+))?"/g);
    for (const [, href, fragment] of internalLinks) {
      if (!href && !fragment) continue;
      if (!href) {
        assert.ok(html.includes(`id="${fragment}"`), `${file} links to missing #${fragment}`);
        continue;
      }
      const target = path.extname(href)
        ? path.join(dist, href.replace(/^\//, ""))
        : href === "/"
          ? path.join(dist, "index.html")
          : path.join(dist, href.replace(/^\//, ""), "index.html");
      assert.equal(await pathExists(target), true, `${file} links to missing ${href}`);
      if (fragment && target.endsWith(".html")) {
        assert.ok((await readFile(target, "utf8")).includes(`id="${fragment}"`), `${file} links to missing ${href}#${fragment}`);
      }
    }
  }
});

test("all CV links refer to the bundled PDF and About offers a download", async () => {
  const pdfPath = "/files/Jiahe_Fall_2026_CV.pdf";
  const pdf = await readFile(path.join(dist, pdfPath.slice(1)));
  assert.equal(pdf.subarray(0, 5).toString(), "%PDF-");
  for (const file of await listHtmlFiles()) {
    const html = await readFile(file, "utf8");
    const pdfLinks = [...html.matchAll(/href="([^"]+\.pdf)"/gi)].map((match) => match[1]);
    assert.ok(pdfLinks.length >= 2, `${file} is missing CV links in the navigation`);
    assert.ok(pdfLinks.every((href) => href === pdfPath), `${file} has a stale PDF link`);
  }
  assert.match(await readBuiltPage("/about"), /href="\/files\/Jiahe_Fall_2026_CV\.pdf" download/);
});
