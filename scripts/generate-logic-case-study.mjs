import fs from "node:fs";
import path from "node:path";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";

const outputDir = path.join(process.cwd(), "public", "docs");
const outputPath = path.join(
  outputDir,
  "italian-net-salary-calculator-logic-case-study.pdf"
);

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
    doc.text("NetPay Italia / Calcolo Stipendio - Logic Case Study", margin, pageHeight - 24);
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
  doc.setFontSize(24);
  doc.setTextColor(...colors.dark);
  const lines = doc.splitTextToSize(text, contentWidth);
  doc.text(lines, margin, y);
  y += lines.length * 30 + 12;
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
  ensureSpace(54);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10.5);
  doc.setTextColor(...colors.dark);
  const lines = doc.splitTextToSize(text, contentWidth);
  doc.text(lines, margin, y);
  y += lines.length * 14 + 10;
}

function bullet(items) {
  for (const item of items) {
    ensureSpace(28);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(...colors.dark);
    const lines = doc.splitTextToSize(item, contentWidth - 16);
    doc.text("-", margin, y);
    doc.text(lines, margin + 16, y);
    y += lines.length * 14 + 7;
  }
}

function callout(heading, body) {
  ensureSpace(92);
  doc.setFillColor(...colors.light);
  doc.setDrawColor(...colors.border);
  const bodyLines = doc.splitTextToSize(body, contentWidth - 28);
  const boxHeight = 36 + bodyLines.length * 14;
  doc.roundedRect(margin, y, contentWidth, boxHeight, 8, 8, "FD");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(...colors.teal);
  doc.text(heading, margin + 14, y + 20);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(...colors.dark);
  doc.text(bodyLines, margin + 14, y + 38);
  y += boxHeight + 16;
}

function table(head, body, options = {}) {
  ensureSpace(120);
  autoTable(doc, {
    startY: y,
    head: [head],
    body,
    theme: "grid",
    margin: { left: margin, right: margin },
    styles: {
      font: "helvetica",
      fontSize: 8.8,
      cellPadding: 6,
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
    ...options,
  });
  y = doc.lastAutoTable.finalY + 16;
}

fs.mkdirSync(outputDir, { recursive: true });

doc.setFillColor(...colors.teal);
doc.rect(0, 0, pageWidth, 122, "F");
doc.setFont("helvetica", "bold");
doc.setFontSize(11);
doc.setTextColor(255, 255, 255);
doc.text("CASE STUDY", margin, 42);
doc.setFontSize(26);
doc.text("Italian Net Salary Calculator", margin, 76);
doc.setFontSize(14);
doc.setFont("helvetica", "normal");
doc.text("Why the tax logic is more defensible than flat competitor placeholders", margin, 102);

y = 158;
title("Statutory Logic Case Study: Family Deductions, IRPEF, INPS, Welfare Benefits and Local Taxes");
subtitle(
  "Prepared for NetPay Italia / Calcolo Stipendio. This document explains the calculation model implemented in the calculator, the reasoning behind the family-deduction logic, and why a competitor's flat EUR 1,600 family deduction is not a reliable statutory benchmark."
);

callout(
  "Executive conclusion",
  "The calculator uses a dynamic, income-sensitive model aligned with Italian payroll logic and the relevant structure of TUIR deductions. The competitor behavior observed in testing, especially a repeated flat EUR 1,600 family deduction at both EUR 30,000 and EUR 300,000 RAL, is consistent with a hardcoded or outdated placeholder rather than a statutory formula."
);

h2("1. Scope of Review");
paragraph(
  "This case study focuses on the core tax logic behind the Italian net salary calculator: INPS contributions, taxable income, gross IRPEF, employee-work deductions, family deductions, cuneo fiscale, welfare benefits, regional/municipal addizionali and final net salary output."
);
bullet([
  "Primary implementation reviewed: src/lib/salary-calculator.ts.",
  "Local tax implementation reviewed: src/lib/regional-tax.ts.",
  "UI assumptions reviewed: the calculator collects dependent children as children aged 21-30, which is important after Assegno Unico.",
  "Comparison basis: competitor outputs reported during testing, especially the flat EUR 1,600 family deduction."
]);

h2("2. Core Calculation Pipeline");
paragraph(
  "The calculator follows a payroll-style sequence: start from RAL, subtract employee INPS to obtain imponibile fiscale, calculate gross IRPEF, subtract available statutory deductions and credits, add local taxes, then derive annual and monthly net salary."
);
table(
  ["Step", "Logic", "Why it is defensible"],
  [
    ["1. RAL", "Gross annual salary entered by the user.", "Matches the standard Italian job-offer and payroll starting point."],
    ["2. INPS", "RAL x employee contribution rate; apprenticeship uses 5.84%, standard employment uses 9.19%.", "Separates contribution logic from income-tax logic and supports contract-specific rates."],
    ["3. Imponibile", "RAL - INPS.", "IRPEF and addizionali are based on taxable income, not the original RAL."],
    ["4. IRPEF lorda", "Progressive brackets are applied to taxable income.", "Reflects the progressive structure of Italian income tax."],
    ["5. Deductions", "Work, family and cuneo fiscale deductions reduce gross IRPEF.", "Keeps deductions transparent and auditable."],
    ["6. Local taxes", "Regional and municipal addizionali are calculated separately.", "Prevents local tax logic from being hidden inside IRPEF."],
    ["7. Net salary", "RAL - taxes + eligible benefits.", "Produces a complete annual and monthly take-home estimate."]
  ]
);

h2("3. Family Deductions: Why the Dynamic Formula Is Correct");
paragraph(
  "The most important discrepancy concerns Detrazioni familiari. The calculator does not apply a blanket EUR 1,600 value. It calculates the deduction from dependent type, taxable income and the statutory tapering mechanism."
);
table(
  ["Dependent type", "Implemented treatment", "Reasoning"],
  [
    ["Spouse", "Coniuge a carico is calculated with the Art. 12 structure: tapering to EUR 690, flat in the middle-income band, then tapering to zero at high income.", "A spouse deduction is income-sensitive and cannot be represented accurately by a single flat number."],
    ["Children under 21", "Excluded from IRPEF child deductions in the calculator UI because they are covered by Assegno Unico.", "Since March 2022, under-21 dependent children generally do not generate the old IRPEF child deduction."],
    ["Children 21+", "EUR 950 theoretical amount per child, tapered by income using the raised threshold formula.", "This follows the post-Assegno-Unico child-deduction structure for adult dependent children."],
    ["Disabled children 21+", "Adds EUR 400 to the theoretical amount for each disabled child, before applying the income taper.", "Reflects the disability maggiorazione under Art. 12 logic."],
    ["High income", "The deduction naturally tapers to zero once taxable income reaches the statutory threshold.", "A flat deduction at very high income is not consistent with an income-tapered statutory model."]
  ]
);

h2("4. Test Case: RAL EUR 30,000 + Welfare EUR 10,000");
paragraph(
  "The reported scenario is RAL EUR 30,000, apprenticeship contract, 13 monthly payments, Lazio region and EUR 10,000 welfare benefit. The welfare benefit does not change the family deduction because it is treated as a benefit added after tax calculation, not as taxable salary in the deduction base."
);
table(
  ["Item", "Value", "Explanation"],
  [
    ["RAL", "EUR 30,000.00", "Gross annual salary input."],
    ["INPS apprenticeship", "EUR 1,752.00", "5.84% of RAL."],
    ["Taxable income", "EUR 28,248.00", "RAL minus employee INPS."],
    ["Gross IRPEF", "EUR 6,521.84", "Progressive tax calculated on imponibile."],
    ["Work deduction", "EUR 1,953.47", "Employee-work deduction based on taxable income."],
    ["Cuneo fiscale deduction", "EUR 1,000.00", "Applied for the relevant income band."],
    ["Family deduction", "EUR 2,102.08", "EUR 690 spouse + EUR 1,412.08 for two dependent children aged 21+."],
    ["Net IRPEF", "EUR 1,466.29", "Gross IRPEF minus applicable deductions, floored at zero where needed."]
  ]
);

callout(
  "Why EUR 2,102.08 is logical",
  "At EUR 28,248 taxable income, the spouse deduction is EUR 690. Two adult dependent children produce EUR 1,412.08 after income tapering: 2 x EUR 950 x (EUR 110,000 - EUR 28,248) / EUR 110,000. Total: EUR 2,102.08."
);

h2("5. Competitor Discrepancy: Why EUR 1,600 Looks Like a Placeholder");
paragraph(
  "The competitor output applies exactly EUR 1,600 in the EUR 30,000 test case and also exactly EUR 1,600 in a very high-income EUR 300,000 test case. That pattern is not compatible with a statutory income-tapered deduction."
);
table(
  ["Observation", "Implication"],
  [
    ["Same EUR 1,600 deduction at EUR 30,000 and EUR 300,000 RAL.", "A genuine TUIR-style deduction should vary materially with taxable income."],
    ["High-income profiles should see family deductions taper down and eventually reach zero.", "A flat high-income deduction suggests hardcoding or an outdated simplified estimate."],
    ["EUR 1,600 resembles 2 x EUR 800.", "This may reflect an old/pre-simplification placeholder rather than current dependent-specific logic."],
    ["Competitor value is easier to display but less precise.", "A flat value can hide dependent age, disability and income-taper rules."]
  ]
);

h2("6. Why Welfare Benefits Are Kept Separate");
paragraph(
  "The calculator treats welfare benefits as a benefit line rather than as ordinary taxable salary. This means the benefit can raise the final take-home value without incorrectly increasing imponibile or distorting IRPEF deductions."
);
bullet([
  "Family deductions are calculated on taxable income after INPS, not on RAL plus welfare.",
  "Welfare benefits are added through the benefits side of the final net calculation.",
  "This separation keeps payroll tax logic clean: salary taxation and benefit treatment are not mixed."
]);

h2("7. Regional and Municipal Addizionali");
paragraph(
  "The calculator separates regional and municipal addizionali from national IRPEF. This matters because addizionali are local taxes and should not be blended into the gross IRPEF number shown to users."
);
table(
  ["Design choice", "Benefit"],
  [
    ["Municipal tax is calculated directly from taxable income and the selected municipal rate.", "Makes the local-tax assumption transparent."],
    ["Regional tax is calculated with a regional-rate-aware blended estimate.", "Avoids overstating local taxes at high income when using simplified calculator assumptions."],
    ["The output keeps regional and municipal components visible.", "Users can understand why the same RAL may produce different net salary by region."]
  ]
);

h2("8. Accuracy Principles Used by the Tool");
bullet([
  "The calculator favors dynamic formulas over fixed placeholders.",
  "Inputs are separated by tax meaning: salary, INPS, family status, welfare, region, municipality and monthly payments.",
  "Child deductions are limited to children aged 21+ because under-21 children are generally handled through Assegno Unico rather than IRPEF detrazioni.",
  "Disabled dependent children receive a separate statutory increment instead of being treated as ordinary children.",
  "High-income cases are allowed to taper deductions to zero where the statutory model requires it.",
  "The calculator exposes line items, making the result auditable rather than presenting only a final net number."
]);

h2("9. Professional Positioning");
paragraph(
  "For user-facing communication, the strongest position is not that every competitor is wrong in all cases, but that this calculator uses a more transparent, legally grounded and auditable method. The competitor's fixed EUR 1,600 value may be useful as a simplified estimate, but it should not be treated as a statutory benchmark."
);
callout(
  "Recommended claim",
  "NetPay Italia calculates family deductions dynamically based on taxable income and dependent type, rather than relying on a flat placeholder. This produces results that are easier to audit and more consistent with current Italian payroll logic."
);

h2("10. Conclusion");
paragraph(
  "The current calculator logic is defensible because it models the calculation chain in the same order a payroll/tax calculation requires: INPS first, taxable income second, IRPEF and deductions third, local taxes separately, and welfare benefits outside the taxable salary base. The family-deduction result of EUR 2,102.08 in the EUR 30,000 test case is not an error; it is the expected result for a spouse plus two dependent children aged 21+ under the implemented statutory assumptions."
);
paragraph(
  "The competitor's EUR 1,600 result appears to be a flat estimate or outdated placeholder because it does not react to income level in the tested scenarios. A calculator designed for professional trust should prefer the dynamic statutory method, document its assumptions clearly, and keep each calculation line visible to the user."
);

addFooter();
doc.save(outputPath);

console.log(`Generated ${outputPath}`);
