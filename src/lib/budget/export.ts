import { categoryName, isMonthOnly } from "./catalog";
import type { Category, Transaction } from "./types";

function rupees(cents: number): string {
  return (cents / 100).toFixed(2);
}

export function transactionsToJson(
  transactions: Transaction[],
  month: string,
  savingsGoalCents: number,
  extra: Category[] = [],
  currency = "INR",
): string {
  return `${JSON.stringify(
    {
      app: "Tally",
      currency,
      month,
      ...(savingsGoalCents > 0 ? { savingsGoalInr: Number(rupees(savingsGoalCents)) } : {}),
      categories: extra.map((c) => ({ name: c.name, type: c.type })),
      transactions: transactions.map((tx) => ({
        date: isMonthOnly(tx) ? tx.date.slice(0, 7) : tx.date,
        monthOnly: isMonthOnly(tx) || undefined,
        type: tx.type,
        category: categoryName(tx.categoryId, extra),
        note: tx.note,
        amountInr: Number(rupees(tx.amountCents)),
      })),
    },
    null,
    2,
  )}\n`;
}

export function ledgerToJson(
  transactions: Transaction[],
  savingsGoalsByMonth: Record<string, number>,
  month: string,
  extra: Category[] = [],
  currency = "INR",
): string {
  const sorted = [...transactions].sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
  const goals: Record<string, number> = {};
  for (const [key, cents] of Object.entries(savingsGoalsByMonth)) {
    if (cents > 0) goals[key] = Number(rupees(cents));
  }
  return `${JSON.stringify(
    {
      app: "Tally",
      kind: "ledger",
      currency,
      savedAt: new Date().toISOString(),
      month,
      savingsGoalsInr: goals,
      categories: extra.map((c) => ({ name: c.name, type: c.type })),
      transactions: sorted.map((tx) => ({
        date: isMonthOnly(tx) ? tx.date.slice(0, 7) : tx.date,
        monthOnly: isMonthOnly(tx) || undefined,
        type: tx.type,
        category: categoryName(tx.categoryId, extra),
        note: tx.note,
        amountInr: Number(rupees(tx.amountCents)),
      })),
    },
    null,
    2,
  )}\n`;
}

export function downloadText(filename: string, text: string, mime: string) {
  const blob = new Blob([text], { type: mime });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.rel = "noopener";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
