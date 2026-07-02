const ACRONYMS = new Set([
  "IRPEF",
  "INPS",
  "IVA",
  "IVAFE",
  "IVIE",
  "TUIR",
  "CCNL",
  "RAL",
  "TFR",
  "PA",
  "EDR",
  "NASPI",
  "INAIL",
  "CUD",
  "ISTAT",
  "HMRC",
  "RENZI",
  "INPS",
  "GDP",
  "GDPR",
]);

function capitalizeCore(core: string): string {
  if (!core) return core;

  const upper = core.toUpperCase();
  if (ACRONYMS.has(upper)) return upper;
  if (/^€?\d/.test(core)) return core;
  if (core === upper && core.length > 1) return core;

  const apostropheIndex = core.search(/['’]/);
  if (apostropheIndex >= 0) {
    const before = core.slice(0, apostropheIndex + 1);
    const after = core.slice(apostropheIndex + 1);
    const cappedBefore = before.charAt(0).toUpperCase() + before.slice(1);
    const cappedAfter = after ? capitalizeCore(after) : "";
    return cappedBefore + cappedAfter;
  }

  return core.charAt(0).toUpperCase() + core.slice(1);
}

function capitalizeToken(token: string): string {
  if (!token) return token;

  if (token.includes("-")) {
    return token
      .split("-")
      .map((part) => capitalizeToken(part))
      .join("-");
  }

  let index = 0;
  let prefix = "";

  while (index < token.length && !/[\p{L}]/u.test(token[index])) {
    index += 1;
  }

  if (index > 0) {
    prefix = token.slice(0, index);
  }

  const rest = token.slice(index);
  if (!rest) return token;

  const trailingMatch = rest.match(/^(.+?)([,:;?!.]+)?$/u);
  if (!trailingMatch) return prefix + capitalizeCore(rest);

  const [, core, punctuation = ""] = trailingMatch;
  return prefix + capitalizeCore(core) + punctuation;
}

/** Capitalizes the first letter of each word in a heading. */
export function toHeadingCase(text: string): string {
  return text.trim().split(/\s+/).map(capitalizeToken).join(" ");
}

/** Strip editorial numbering and render FAQ questions in Italian sentence case. */
export function formatFaqQuestion(text: string): string {
  const cleaned = text.trim().replace(/^D\d+:\s*/i, "");
  if (!cleaned) return cleaned;
  return cleaned.charAt(0).toLocaleUpperCase("it-IT") + cleaned.slice(1);
}
