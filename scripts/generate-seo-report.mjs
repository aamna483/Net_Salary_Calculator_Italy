import fs from "node:fs";
import path from "node:path";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";

const outputDir = path.join(process.cwd(), "public", "docs");
const outputPath = path.join(outputDir, "seo-technical-report.pdf");

const doc = new jsPDF({ unit: "pt", format: "a4" });
const pageWidth = doc.internal.pageSize.getWidth();
const pageHeight = doc.internal.pageSize.getHeight();
const margin = 48;
const contentWidth = pageWidth - margin * 2;

const colors = {
  teal: [9, 127, 98],
  dark: [22, 37, 43],
  muted: [91, 105, 112],
  light: [240, 247, 244],
  border: [211, 225, 219],
  amber: [155, 108, 0],
  amberBg: [253, 246, 230],
  red: [150, 44, 39],
};

let y = margin;

function addFooter() {
  const pages = doc.getNumberOfPages();
  for (let i = 1; i <= pages; i += 1) {
    doc.setPage(i);
    doc.setDrawColor(...colors.border);
    doc.line(margin, pageHeight - 42, pageWidth - margin, pageHeight - 42);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(...colors.muted);
    doc.text("NetPay Italia / Calcolo Stipendio - SEO Technical Report", margin, pageHeight - 24);
    doc.text(`Page ${i} of ${pages}`, pageWidth - margin, pageHeight - 24, {
      align: "right",
    });
  }
}

function ensureSpace(height) {
  if (y + height <= pageHeight - 64) return;
  doc.addPage();
  y = margin;
}

function title(text) {
  doc.setFont("helvetica", "bold");
  doc.setFontSize(23);
  doc.setTextColor(...colors.dark);
  const lines = doc.splitTextToSize(text, contentWidth);
  doc.text(lines, margin, y);
  y += lines.length * 28 + 12;
}

function subtitle(text) {
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.setTextColor(...colors.muted);
  const lines = doc.splitTextToSize(text, contentWidth);
  doc.text(lines, margin, y);
  y += lines.length * 16 + 18;
}

function h2(text) {
  ensureSpace(56);
  y += 8;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(15);
  doc.setTextColor(...colors.teal);
  doc.text(text, margin, y);
  y += 20;
}

function paragraph(text) {
  ensureSpace(48);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10.5);
  doc.setTextColor(...colors.dark);
  const lines = doc.splitTextToSize(text, contentWidth);
  doc.text(lines, margin, y);
  y += lines.length * 14 + 10;
}

function callout(heading, body, variant = "teal") {
  ensureSpace(92);
  const bg = variant === "amber" ? colors.amberBg : colors.light;
  const accent = variant === "amber" ? colors.amber : colors.teal;
  doc.setFillColor(...bg);
  doc.setDrawColor(...colors.border);
  const bodyLines = doc.splitTextToSize(body, contentWidth - 28);
  const boxHeight = 36 + bodyLines.length * 14;
  doc.roundedRect(margin, y, contentWidth, boxHeight, 8, 8, "FD");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(...accent);
  doc.text(heading, margin + 14, y + 20);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(...colors.dark);
  doc.text(bodyLines, margin + 14, y + 38);
  y += boxHeight + 16;
}

function table(head, body, columnStyles) {
  ensureSpace(120);
  autoTable(doc, {
    startY: y,
    head: [head],
    body,
    theme: "grid",
    margin: { left: margin, right: margin },
    styles: {
      font: "helvetica",
      fontSize: 8.6,
      cellPadding: 5,
      lineColor: colors.border,
      lineWidth: 0.6,
      valign: "top",
    },
    headStyles: {
      fillColor: colors.teal,
      textColor: 255,
      fontStyle: "bold",
    },
    alternateRowStyles: { fillColor: [249, 252, 250] },
    columnStyles,
  });
  y = doc.lastAutoTable.finalY + 16;
}

fs.mkdirSync(outputDir, { recursive: true });

// Cover band
doc.setFillColor(...colors.teal);
doc.rect(0, 0, pageWidth, 122, "F");
doc.setFont("helvetica", "bold");
doc.setFontSize(11);
doc.setTextColor(255, 255, 255);
doc.text("SEO TECHNICAL REPORT", margin, 42);
doc.setFontSize(24);
doc.text("Italian Net Salary Calculator", margin, 74);
doc.setFontSize(13);
doc.setFont("helvetica", "normal");
doc.text("On-page and technical SEO status, remaining items, developer action block", margin, 100);

y = 158;
title("SEO Status Report: Completed Work, Remaining Items and Developer Action Plan");
subtitle(
  "Prepared for NetPay Italia / Calcolo Stipendio (icalcolostipendionetto.it). This report documents the current SEO status against the working checklist, lists what still remains, and separates developer-fixable items from non-development (content, off-site and validation) tasks."
);

callout(
  "How to read this report",
  "Section 2 lists items already implemented in code. Section 3 lists all remaining items. Section 4 is the dedicated developer block: only the items a developer resolves inside the codebase. Section 5 lists items that are NOT developer tasks (content, off-site, external validation)."
);

// 1. Scope
h2("1. Scope and Method");
paragraph(
  "The audit reviewed metadata, headings, routes, structured data, images, internal linking and rendering, based on repository inspection. Items that require live tools (Rich Results Test, CLS field data), editorial judgement or off-site presence are reported but flagged as non-development."
);

// 2. Completed
h2("2. Completed (Already Implemented in Code)");
table(
  ["ID", "Item", "Where"],
  [
    ["A3/A5", "Unique title and meta description per page", "Per-page metadata + src/lib/constants.ts"],
    ["B1", "Single H1 per page", "Page heroes and legal/layout pages"],
    ["B2", "H1 differentiated from title tag", "BustaPaga/CCNL heroes, legal H1s updated"],
    ["B4/B6", "Footer headings de-decorated; hierarchy cleaned", "Footer.tsx uses styled paragraph titles"],
    ["E1/E2", "All images WebP and under size limits", "public/images, public/og"],
    ["E3/E6", "Descriptive alt text + lazy loading", "site-image.ts, SectionMediaLayout, components"],
    ["E7", "OG images 1200x630", "src/lib/og-images.ts, public/og"],
    ["G1", "FAQ schema on FAQ pages", "FaqSection.tsx"],
    ["G2", "Breadcrumb schema sitewide", "structured-data.ts + PageStructuredData"],
    ["G3/G7", "WebApplication schema limited to home only", "Home page injects it; removed from root layout"],
    ["G4", "Organization schema with sameAs socials", "buildOrganizationSchema()"],
    ["G5", "Article schema on pillar pages", "IRPEF, CCNL, tredicesima, busta paga"],
    ["H1", "Self-referencing canonical", "Per-page metadata alternates.canonical"],
    ["H5", "Thin/utility pages noindex", "author, privacy, terms, disclaimer"],
    ["I2/I3/I6", "About, legal and contact pages live and linked", "Footer + routes"],
    ["J6", "No layout shift (CLS) on result load", "Calculator: reserved min-height for results/output"],
  ],
  { 0: { cellWidth: 48 }, 2: { cellWidth: 190 } }
);

// 3. Remaining (all)
h2("3. Remaining Items (Full List)");
paragraph(
  "The following items are still open. The Owner column separates Developer work from Content and Off-site/Validation work."
);
table(
  ["ID", "Item", "Owner"],
  [
    ["A1/A2", "Title length 50-60 chars, keyword near start", "Developer"],
    ["A4", "Meta description trimmed to 140-160 chars", "Developer"],
    ["C3", "Shorten long URL slugs (optional, high risk)", "Developer"],
    ["D8", "Answer-first opening sentence per H2 section", "Content"],
    ["D9", "Visible last-updated date on content pages", "Developer"],
    ["D10", "Bold key answer phrases (not decorative)", "Content"],
    ["F5", "Reduce exact-match internal anchor overuse", "Content"],
    ["F10", "Related tool links block at bottom of pages", "Developer"],
    ["G8", "Validate schema in Rich Results Test", "Validation"],
    ["I1", "Author byline on content pages", "Developer"],
    ["I4", "External citations to official sources", "Content"],
    ["J1", "Table of contents on long pages", "Developer"],
    ["J2", "Calculator closer to above the fold", "Developer"],
    ["J8", "Social share buttons on pillar pages", "Developer"],
    ["K1", "40-60 word direct answer block at top", "Content"],
    ["K5", "Speakable schema on key answers", "Developer"],
    ["K8", "Key Takeaways summary box near top", "Content"],
    ["K10", "Citation-friendly phrasing", "Content"],
    ["K12", "Consistent brand + tool naming", "Content"],
    ["K13", "Remove hedging language from key facts", "Content"],
    ["K15", "Static crawlable text for tool result context", "Developer"],
    ["D2/D5/D6", "Keyword density, word count, originality QA", "Content"],
    ["K11/K14", "Wikipedia/Wikidata presence, AI-citation tests", "Off-site"],
  ],
  { 0: { cellWidth: 56 }, 2: { cellWidth: 92 } }
);

// 4. Developer block
doc.addPage();
y = margin;
h2("4. Developer Action Block (Codebase Fixes Only)");
paragraph(
  "This is the focused list for a developer. Each item can be resolved directly in the repository without editorial or off-site work."
);
table(
  ["ID", "Task", "Suggested implementation"],
  [
    ["A1/A2", "Bring meta titles into 50-60 chars and move primary keyword closer to the start.", "Edit title constants in src/lib/constants.ts (home, IRPEF, tredicesima, busta paga)."],
    ["A4", "Trim meta descriptions to 140-160 characters.", "Edit description constants in src/lib/constants.ts and page-level metadata."],
    ["D9", "Show a visible last-updated date on content/pillar pages.", "Add a dateModified constant and render it in page heroes or section headers."],
    ["F10", "Add a Related pages block at the bottom of pillar/tool pages.", "New component listing cross-links (IRPEF, CCNL, tredicesima, busta paga, calculator)."],
    ["I1", "Add an author byline on content pages.", "Reusable byline component linking to /autore, placed under each pillar H1."],
    ["J1", "Add a table of contents on long pages.", "Anchor-based TOC component using existing section ids."],
    ["J2", "Improve above-the-fold access to the calculator.", "Add a strong hero CTA/anchor or reorder above-the-fold blocks on home."],
    ["J8", "Add social share buttons on pillar pages.", "Share component (X, Facebook, WhatsApp, copy-link) using page canonical URL."],
    ["K5", "Add Speakable schema for key answer text.", "Extend structured-data.ts and target FAQ/answer selectors via speakable."],
    ["K15", "Ensure crawlable static text explains tool results.", "Server-render an explanatory static section near the calculator (not only client output)."],
    ["C3", "Optional: shorten long URL slugs.", "High risk: requires 301 redirects and canonical/sitemap updates. Do only if planned."],
  ],
  { 0: { cellWidth: 52 }, 2: { cellWidth: 210 } }
);

callout(
  "Recommended developer order",
  "1) Quick metadata edits (A1, A2, A4). 2) Byline and last-updated (I1, D9). 3) Related links and TOC (F10, J1). 4) UX and rendering (J2, J8, K15). 5) Speakable schema (K5). 6) Only if planned: URL shortening (C3).",
  "amber"
);

callout(
  "J6 resolved - layout shift (CLS) on result load",
  "The calculator now reserves a stable min-height for the results container (min-height 420px) and for the output panel (min-height 360px, matching the loading skeleton). This prevents the skeleton -> result swap from changing height. The result entrance animation uses only opacity and transform (translateY), which are compositor-only and do not trigger layout shift. The single -> split shell change is triggered by the user's click and resolves within the interaction window, so it is excluded from CLS."
);

// 5. Non-dev
h2("5. Non-Development Items (Not a Developer Fix)");
paragraph(
  "These require content editing, editorial judgement, or off-site actions. They are listed so they are tracked, but they should not be assigned to code work."
);
table(
  ["ID", "Item", "Owner"],
  [
    ["D8/D10", "Answer-first sections, highlight answer phrases", "Content"],
    ["F5", "Vary internal anchor text", "Content"],
    ["I4", "Add citations to Agenzia Entrate / INPS etc.", "Content"],
    ["K1/K8", "Direct-answer and Key Takeaways copy blocks", "Content"],
    ["K10/K13", "Citation-friendly, non-hedging wording", "Content"],
    ["K12", "Consistent brand + tool naming in copy", "Content"],
    ["D2/D5/D6", "Keyword density, word count, originality review", "Content"],
    ["G8", "Rich Results Test validation run", "Validation"],
    ["K11/K14", "Wikipedia/Wikidata, AI-citation testing", "Off-site"],
  ],
  { 0: { cellWidth: 60 }, 2: { cellWidth: 92 } }
);

callout(
  "Summary",
  "Most high-impact technical SEO (structured data, canonicals, headings, images, metadata framework) is already implemented. The remaining developer work is a short, well-scoped list. The rest is content and off-site work that should be handled by an editor/marketing owner, not development."
);

addFooter();
doc.save(outputPath);

console.log(`Generated ${outputPath}`);
