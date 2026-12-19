import { categoryName, isMonthOnly } from "./catalog";
import type { Category, Transaction } from "./types";

export type CategorySlice = {
  id: string;
  name: string;
  amountCents: number;
  percent: number;
};

export function monthTransactions(transactions: Transaction[], month: string): Transaction[] {
  return transactions
    .filter((t) => t.date.startsWith(month))
    .sort((a, b) => {
      const am = isMonthOnly(a);
      const bm = isMonthOnly(b);
      if (am !== bm) return am ? -1 : 1;
      if (a.date !== b.date) return a.date < b.date ? 1 : -1;
      return a.id < b.id ? 1 : -1;
    });
}

export function sumType(transactions: Transaction[], type: Transaction["type"]): number {
  return transactions.filter((t) => t.type === type).reduce((sum, t) => sum + t.amountCents, 0);
}

export function expenseBreakdown(
  transactions: Transaction[],
  extra: Category[] = [],
): CategorySlice[] {
  const expenses = transactions.filter((t) => t.type === "expense");
  const total = expenses.reduce((sum, t) => sum + t.amountCents, 0);
  const byId = new Map<string, number>();
  for (const t of expenses) {
    byId.set(t.categoryId, (byId.get(t.categoryId) ?? 0) + t.amountCents);
  }
  return [...byId.entries()]
    .map(([id, amountCents]) => ({
      id,
      name: categoryName(id, extra),
      amountCents,
      percent: total > 0 ? (amountCents / total) * 100 : 0,
    }))
    .sort((a, b) => b.amountCents - a.amountCents);
}

export function groupByDate(transactions: Transaction[]): {
  date: string;
  items: Transaction[];
}[] {
  const groups: { date: string; items: Transaction[] }[] = [];
  for (const t of transactions) {
    const key = isMonthOnly(t) ? t.date.slice(0, 7) : t.date;
    const last = groups[groups.length - 1];
    if (last && last.date === key) last.items.push(t);
    else groups.push({ date: key, items: [t] });
  }
  return groups;
}