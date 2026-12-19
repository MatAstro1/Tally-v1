import { CATEGORIES, monthFromDate } from "./catalog";
import type { TxDraft } from "./store";
import type { Category, TxType } from "./types";

export type ImportedMonth = {
  month: string;
  transactions: TxDraft[];
  savingsGoalCents: number | null;
  customCategories?: Category[];
};

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function categoryId(name: string, type: TxType, extra: Category[] = []): string {
  const needle = name.trim().toLowerCase();
  const match = [...CATEGORIES, ...extra].find(
    (c) => c.type === type && (c.name.toLowerCase() === needle || c.id === needle),
  );
  if (match) return match.id;
  return type === "income" ? "other-income" : "other-expense";
}

function asType(value: string): TxType {
  const type = value.trim().toLowerCase();
  if (type === "income" || type === "expense") return type;
  throw new Error(`Unknown type “${value}”. Use income or expense.`);
}

function asCents(value: unknown): number {
  const raw = String(value ?? "")
    .replace(/[₹,\s]/g, "")
    .trim();
  const n = Number(raw);
  if (!Number.isFinite(n) || n <= 0) {
    throw new Error("Each amount must be a number greater than zero.");
  }
  return Math.round(n * 100);
}

function asDate(value: unknown): string {
  const date = String(value ?? "").trim();
  if (/^\d{4}-\d{2}$/.test(date)) return date;
  if (!DATE_RE.test(date)) {
    throw new Error("Each row needs a date like 2026-09-01, or a month like 2026-09.");
  }
  const [year, month, day] = date.split("-").map(Number);
  const check = new Date(year, month - 1, day);
  if (
    check.getFullYear() !== year ||
    check.getMonth() !== month - 1 ||
    check.getDate() !== day
  ) {
    throw new Error(`“${date}” is not a real date.`);
  }
  return date;
}

function draftFrom(row: {
  date: unknown;
  type: unknown;
  category?: unknown;
  note?: unknown;
  amount: unknown;
  monthOnly?: unknown;
  extra?: Category[];
}): TxDraft {
  const type = asType(String(row.type ?? ""));
  const date = asDate(row.date);
  const monthOnly = row.monthOnly === true || date.length === 7;
  return {
    type,
    date,
    monthOnly: monthOnly || undefined,
    categoryId: categoryId(String(row.category ?? ""), type, row.extra),
    note: String(row.note ?? "").trim().slice(0, 80),
    amountCents: asCents(row.amount),
  };
}

function groupMonths(
  drafts: TxDraft[],
  goal: { month: string; cents: number } | null,
): ImportedMonth[] {
  if (drafts.length === 0) throw new Error("That file has no transactions.");
  const byMonth = new Map<string, TxDraft[]>();
  for (const draft of drafts) {
    const month = monthFromDate(draft.date);
    const list = byMonth.get(month) ?? [];
    list.push(draft);
    byMonth.set(month, list);
  }
  return [...byMonth.entries()]
    .sort((a, b) => (a[0] < b[0] ? 1 : -1))
    .map(([month, transactions]) => ({
      month,
      transactions,
      savingsGoalCents: goal && goal.month === month ? goal.cents : null,
    }));
}

function parseJson(text: string): ImportedMonth[] {
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error("That JSON file could not be read.");
  }
  const body = Array.isArray(data) ? { transactions: data } : data;
  if (!body || typeof body !== "object") throw new Error("That JSON file could not be read.");
  const record = body as Record<string, unknown>;
  if (record.kind === "ledger") {
    throw new Error("This file is a full backup. Use Load all.");
  }
  const rows = record.transactions;
  if (!Array.isArray(rows)) throw new Error("JSON needs a transactions list.");
  const customCategories = categoriesFrom(record.categories);
  const declared = typeof record.month === "string" ? record.month.trim() : "";

  let goal: { month: string; cents: number } | null = null;
  const goalRaw = record.savingsGoalInr ?? record.savings_goal_inr;
  if (goalRaw != null && goalRaw !== "" && Number(String(goalRaw).replace(/[₹,\s]/g, "")) > 0 && /^\d{4}-\d{2}$/.test(declared)) {
    goal = { month: declared, cents: asCents(goalRaw) };
  }

  if (rows.length === 0) {
    if (!/^\d{4}-\d{2}$/.test(declared)) throw new Error("That file has no transactions.");
    return [
      {
        month: declared,
        transactions: [],
        savingsGoalCents: goal?.cents ?? null,
        customCategories,
      },
    ];
  }

  const drafts = rows.map((row, index) => {
    if (!row || typeof row !== "object") {
      throw new Error(`Transaction ${index + 1} is not valid.`);
    }
    const item = row as Record<string, unknown>;
    try {
      return draftFrom({
        date: item.date,
        type: item.type,
        category: item.category ?? item.categoryId,
        note: item.note,
        amount: item.amountInr ?? item.amount_inr ?? item.amount,
        monthOnly: item.monthOnly,
        extra: customCategories,
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Invalid transaction.";
      throw new Error(`Transaction ${index + 1}: ${message}`);
    }
  });

  if (!goal) {
    const fallbackMonth = /^\d{4}-\d{2}$/.test(declared)
      ? declared
      : monthFromDate(drafts[0]?.date ?? "");
    if (goalRaw != null && goalRaw !== "" && Number(String(goalRaw).replace(/[₹,\s]/g, "")) > 0 && /^\d{4}-\d{2}$/.test(fallbackMonth)) {
      goal = { month: fallbackMonth, cents: asCents(goalRaw) };
    }
  }

  return groupMonths(drafts, goal).map((pack) => ({ ...pack, customCategories }));
}

export type ImportedLedger = {
  transactions: TxDraft[];
  savingsGoalsByMonth: Record<string, number>;
  month: string | null;
  customCategories: Category[];
};

export function parseLedgerFile(text: string): ImportedLedger {
  const trimmed = text.replace(/^\uFEFF/, "").trim();
  let data: unknown;
  try {
    data = JSON.parse(trimmed);
  } catch {
    throw new Error("That JSON file could not be read.");
  }
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    throw new Error("A full backup is the JSON file from Save all.");
  }
  const record = data as Record<string, unknown>;
  if (record.kind !== "ledger") {
    throw new Error("This is not a full backup. Use Upload for one month, or Save all to make a full file.");
  }
  const rows = record.transactions;
  if (!Array.isArray(rows)) throw new Error("The backup needs a transactions list.");
  const customCategories = categoriesFrom(record.categories);

  const transactions = rows.map((row, index) => {
    if (!row || typeof row !== "object") {
      throw new Error(`Transaction ${index + 1} is not valid.`);
    }
    const item = row as Record<string, unknown>;
    try {
      return draftFrom({
        date: item.date,
        type: item.type,
        category: item.category ?? item.categoryId,
        note: item.note,
        amount: item.amountInr ?? item.amount_inr ?? item.amount,
        monthOnly: item.monthOnly,
        extra: customCategories,
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Invalid transaction.";
      throw new Error(`Transaction ${index + 1}: ${message}`);
    }
  });

  const goalsRaw = record.savingsGoalsInr ?? record.savings_goals_inr;
  const savingsGoalsByMonth: Record<string, number> = {};
  if (goalsRaw != null) {
    if (typeof goalsRaw !== "object" || Array.isArray(goalsRaw)) {
      throw new Error("Savings goals in the backup are not valid.");
    }
    for (const [key, value] of Object.entries(goalsRaw)) {
      if (!/^\d{4}-\d{2}$/.test(key)) {
        throw new Error(`“${key}” is not a month like 2026-09.`);
      }
      if (value == null || value === "" || Number(value) === 0) continue;
      savingsGoalsByMonth[key] = asCents(value);
    }
  }

  const declared = typeof record.month === "string" ? record.month.trim() : "";
  return {
    transactions,
    savingsGoalsByMonth,
    customCategories,
    month: /^\d{4}-\d{2}$/.test(declared) ? declared : null,
  };
}

function categoriesFrom(raw: unknown): Category[] {
  if (!Array.isArray(raw)) return [];
  const out: Category[] = [];
  for (const item of raw) {
    if (!item || typeof item !== "object") continue;
    const row = item as Record<string, unknown>;
    const name = String(row.name ?? "").trim().slice(0, 32);
    const type = row.type === "income" || row.type === "expense" ? row.type : null;
    if (!name || !type) continue;
    if (CATEGORIES.some((c) => c.type === type && c.name.toLowerCase() === name.toLowerCase())) continue;
    const id = `custom-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "category"}`;
    if (out.some((c) => c.id === id)) continue;
    out.push({ id, name, type });
  }
  return out;
}

export function parseBudgetFile(text: string): ImportedMonth[] {
  const trimmed = text.replace(/^\uFEFF/, "").trim();
  if (!trimmed) throw new Error("That file is empty.");
  if (trimmed.startsWith("{") || trimmed.startsWith("[")) return parseJson(trimmed);
  throw new Error("Upload a JSON file. CSV is no longer used.");
}
