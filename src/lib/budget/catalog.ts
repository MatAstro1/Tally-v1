import type { CurrencyCode } from "./preferences";
import { CURRENCIES } from "./preferences";
import type { Category } from "./types";

export const CATEGORIES: Category[] = [
  { id: "salary", name: "Salary", type: "income" },
  { id: "freelance", name: "Freelance", type: "income" },
  { id: "interest", name: "Interest", type: "income" },
  { id: "gifts", name: "Gifts", type: "income" },
  { id: "other-income", name: "Other income", type: "income" },
  { id: "housing", name: "Housing", type: "expense" },
  { id: "groceries", name: "Groceries", type: "expense" },
  { id: "dining", name: "Dining", type: "expense" },
  { id: "transport", name: "Transport", type: "expense" },
  { id: "utilities", name: "Utilities", type: "expense" },
  { id: "health", name: "Health", type: "expense" },
  { id: "shopping", name: "Shopping", type: "expense" },
  { id: "entertainment", name: "Entertainment", type: "expense" },
  { id: "subscriptions", name: "Subscriptions", type: "expense" },
  { id: "other-expense", name: "Other", type: "expense" },
];

export const CATEGORY_MAP = new Map(CATEGORIES.map((c) => [c.id, c]));

export function categoryName(id: string, extra: Category[] = []): string {
  return CATEGORY_MAP.get(id)?.name ?? extra.find((c) => c.id === id)?.name ?? "Uncategorized";
}

export function categoriesFor(type: Category["type"], extra: Category[] = []): Category[] {
  return [...CATEGORIES.filter((c) => c.type === type), ...extra.filter((c) => c.type === type)];
}

export function currentMonth(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

export function shiftMonth(month: string, delta: number): string {
  const [year, m] = month.split("-").map(Number);
  const d = new Date(year, m - 1 + delta, 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

export function monthFromDate(iso: string): string {
  return iso.slice(0, 7);
}

export function isMonthOnly(tx: { date: string; monthOnly?: boolean }): boolean {
  return Boolean(tx.monthOnly) || tx.date.length === 7;
}

export function formatMonthShort(month: string): string {
  const [year, m] = month.split("-").map(Number);
  return new Date(year, m - 1, 1).toLocaleDateString("en-IN", { month: "short" });
}

export function formatMonthLabel(month: string): string {
  const [year, m] = month.split("-").map(Number);
  return new Date(year, m - 1, 1).toLocaleDateString("en-IN", {
    month: "long",
    year: "numeric",
  });
}

export function daysInMonth(month: string): number {
  const [year, m] = month.split("-").map(Number);
  return new Date(year, m, 0).getDate();
}

export function defaultDateForMonth(month: string): string {
  const today = new Date();
  const todayMonth = currentMonth();
  if (month === todayMonth) return toIsoDate(today);
  return day(month, daysInMonth(month));
}

export function toIsoDate(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function listMonthChoices(extra: string[] = []): string[] {
  const set = new Set(extra);
  const now = currentMonth();
  for (let i = -24; i <= 6; i++) set.add(shiftMonth(now, i));
  return [...set].sort((a, b) => (a < b ? 1 : -1));
}

export function formatInteger(rupees: number, locale = "en-IN"): string {
  return rupees.toLocaleString(locale);
}

export function formatMoney(cents: number, code: CurrencyCode = "INR"): string {
  const money = CURRENCIES[code];
  const sign = cents < 0 ? "−" : "";
  const abs = Math.abs(cents);
  const major = Math.floor(abs / 100);
  const rest = abs % 100;
  const body = `${sign}${money.symbol}${formatInteger(major, money.locale)}`;
  if (rest === 0) return body;
  return `${body}.${String(rest).padStart(2, "0")}`;
}

export function parseAmount(raw: string): number | null {
  const cleaned = raw.replace(/[^0-9.]/g, "");
  if (!cleaned) return null;
  const n = Number(cleaned);
  if (!Number.isFinite(n) || n <= 0) return null;
  return Math.round(n * 100);
}

export function centsToInput(cents: number): string {
  const abs = Math.abs(cents);
  const rupees = Math.floor(abs / 100);
  const rest = abs % 100;
  if (rest === 0) return String(rupees);
  return `${rupees}.${String(rest).padStart(2, "0")}`;
}

function day(month: string, n: number): string {
  return `${month}-${String(Math.min(n, daysInMonth(month))).padStart(2, "0")}`;
}

export const CHART_COLORS = [
  "var(--color-chart-1)",
  "var(--color-chart-2)",
  "var(--color-chart-3)",
  "var(--color-chart-4)",
  "var(--color-chart-5)",
  "var(--color-chart-6)",
];
