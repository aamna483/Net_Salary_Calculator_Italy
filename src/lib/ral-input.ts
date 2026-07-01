const RAL_MAX = 500_000;

export function parseRalDigits(value: string): number {
  const digits = value.replace(/\D/g, "");
  if (!digits) return 0;
  const parsed = parseInt(digits, 10);
  if (Number.isNaN(parsed)) return 0;
  return Math.min(RAL_MAX, Math.max(0, parsed));
}

export function formatRalDisplay(value: string | number): string {
  const amount = typeof value === "string" ? parseRalDigits(value) : value;
  if (!amount) return "";
  return amount.toLocaleString("it-IT");
}

export function grossMonthlyFromRal(ral: number, monthlyPayments: number): number {
  if (ral <= 0 || monthlyPayments <= 0) return 0;
  return ral / monthlyPayments;
}
