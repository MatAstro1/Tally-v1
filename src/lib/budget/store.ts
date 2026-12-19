import { create } from "zustand";
import { persist } from "zustand/middleware";
import { CATEGORIES, currentMonth, daysInMonth, monthFromDate, shiftMonth } from "./catalog";
import type { Category, Transaction, TxType } from "./types";

export type TxDraft = Omit<Transaction, "id">;

type BudgetState = {
  transactions: Transaction[];
  customCategories: Category[];
  savingsGoalsByMonth: Record<string, number>;
  month: string;
  openedMonths: string[];
  addTransaction: (input: TxDraft) => void;
  updateTransaction: (id: string, input: TxDraft) => void;
  deleteTransaction: (id: string) => void;
  addCategory: (type: TxType, name: string) => string | null;
  removeCategory: (id: string) => void;
  setGoal: (cents: number) => void;
  setMonth: (month: string) => void;
  addMonth: (month: string) => void;
  removeMonth: (month: string) => void;
  copyPreviousMonth: () => number;
  clearMonth: (month: string) => void;
  importMonths: (
    packs: {
      month: string;
      transactions: TxDraft[];
      savingsGoalCents: number | null;
      customCategories?: Category[];
    }[],
  ) => void;
  replaceLedger: (input: {
    transactions: TxDraft[];
    savingsGoalsByMonth: Record<string, number>;
    month: string | null;
    customCategories?: Category[];
  }) => void;
};

function newId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `tx-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function slugCategory(name: string): string {
  const slug = name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 24);
  return `custom-${slug || "category"}-${Math.random().toString(36).slice(2, 6)}`;
}

function movedDate(date: string, targetMonth: string): string {
  if (date.length === 7) return targetMonth;
  const day = Number(date.slice(8, 10));
  const clamped = Math.min(Number.isFinite(day) && day > 0 ? day : 1, daysInMonth(targetMonth));
  return `${targetMonth}-${String(clamped).padStart(2, "0")}`;
}

function withMonth(months: string[] | undefined, month: string): string[] {
  const list = months ?? [];
  if (!/^\d{4}-\d{2}$/.test(month) || list.includes(month)) return list.length ? list : [month];
  return [...list, month];
}

function mergeCategories(current: Category[], incoming: Category[] | undefined): Category[] {
  if (!incoming?.length) return current;
  const next = [...current];
  for (const category of incoming) {
    if (CATEGORIES.some((c) => c.id === category.id)) continue;
    if (
      next.some(
        (c) =>
          c.id === category.id ||
          (c.type === category.type && c.name.toLowerCase() === category.name.toLowerCase()),
      )
    ) {
      continue;
    }
    next.push(category);
  }
  return next;
}

export const useBudgetStore = create<BudgetState>()(
  persist(
    (set) => ({
      transactions: [],
      customCategories: [],
      savingsGoalsByMonth: {},
      month: currentMonth(),
      openedMonths: [currentMonth()],
      addTransaction: (input) =>
        set((s) => ({
          transactions: [{ ...input, id: newId() }, ...s.transactions],
          month: monthFromDate(input.date),
          openedMonths: withMonth(s.openedMonths, monthFromDate(input.date)),
        })),
      updateTransaction: (id, input) =>
        set((s) => ({
          transactions: s.transactions.map((t) => (t.id === id ? { ...t, ...input } : t)),
          month: monthFromDate(input.date),
          openedMonths: withMonth(s.openedMonths, monthFromDate(input.date)),
        })),
      deleteTransaction: (id) =>
        set((s) => ({
          transactions: s.transactions.filter((t) => t.id !== id),
        })),
      addCategory: (type, name) => {
        const trimmed = name.trim().replace(/\s+/g, " ").slice(0, 32);
        if (!trimmed) return null;
        let created: string | null = null;
        set((s) => {
          const all = [...CATEGORIES, ...s.customCategories];
          const existing = all.find(
            (c) => c.type === type && c.name.toLowerCase() === trimmed.toLowerCase(),
          );
          if (existing) {
            created = existing.id;
            return s;
          }
          created = slugCategory(trimmed);
          return {
            customCategories: [...s.customCategories, { id: created, name: trimmed, type }],
          };
        });
        return created;
      },
      removeCategory: (id) =>
        set((s) => ({
          customCategories: s.customCategories.filter((c) => c.id !== id),
          transactions: s.transactions.map((t) =>
            t.categoryId === id
              ? { ...t, categoryId: t.type === "income" ? "other-income" : "other-expense" }
              : t,
          ),
        })),
      setGoal: (cents) =>
        set((s) => ({
          savingsGoalsByMonth: { ...s.savingsGoalsByMonth, [s.month]: cents },
        })),
      setMonth: (month) => set({ month }),
      addMonth: (month) =>
        set((s) => ({
          openedMonths: withMonth(s.openedMonths, month),
          month,
        })),
      removeMonth: (month) =>
        set((s) => {
          const openedMonths = (s.openedMonths ?? []).filter((m) => m !== month);
          const list = openedMonths.length > 0 ? openedMonths : [currentMonth()];
          const ordered = [...list].sort();
          const fallback = ordered.find((item) => item > month) ?? ordered[ordered.length - 1];
          const savingsGoalsByMonth = { ...s.savingsGoalsByMonth };
          delete savingsGoalsByMonth[month];
          return {
            openedMonths: list,
            month: s.month === month ? fallback : s.month,
            transactions: s.transactions.filter((t) => monthFromDate(t.date) !== month),
            savingsGoalsByMonth,
          };
        }),
      copyPreviousMonth: () => {
        let copied = 0;
        set((s) => {
          const from = shiftMonth(s.month, -1);
          const source = s.transactions.filter((t) => monthFromDate(t.date) === from);
          if (source.length === 0) return s;
          copied = source.length;
          const added = source.map((t) => ({
            ...t,
            id: newId(),
            date: movedDate(t.date, s.month),
            monthOnly: t.monthOnly || t.date.length === 7 || undefined,
          }));
          return { transactions: [...added, ...s.transactions] };
        });
        return copied;
      },
      clearMonth: (month) =>
        set((s) => ({
          transactions: s.transactions.filter((t) => monthFromDate(t.date) !== month),
        })),
      importMonths: (packs) =>
        set((s) => {
          const touched = new Set(packs.map((pack) => pack.month));
          const kept = s.transactions.filter((t) => !touched.has(monthFromDate(t.date)));
          const added = packs.flatMap((pack) =>
            pack.transactions.map((draft) => ({ ...draft, id: newId() })),
          );
          const savingsGoalsByMonth = { ...s.savingsGoalsByMonth };
          for (const pack of packs) {
            if (pack.savingsGoalCents != null && pack.savingsGoalCents > 0) {
              savingsGoalsByMonth[pack.month] = pack.savingsGoalCents;
            }
          }
          return {
            transactions: [...added, ...kept],
            savingsGoalsByMonth,
            customCategories: mergeCategories(
              s.customCategories,
              packs.flatMap((pack) => pack.customCategories ?? []),
            ),
            month: packs[0]?.month ?? s.month,
            openedMonths: packs.reduce(
              (months, pack) => withMonth(months, pack.month),
              s.openedMonths,
            ),
          };
        }),
      replaceLedger: ({ transactions, savingsGoalsByMonth, month, customCategories }) =>
        set(() => {
          const selected = month && /^\d{4}-\d{2}$/.test(month) ? month : currentMonth();
          let opened = withMonth([], selected);
          for (const tx of transactions) opened = withMonth(opened, monthFromDate(tx.date));
          for (const key of Object.keys(savingsGoalsByMonth)) {
            if (savingsGoalsByMonth[key] > 0) opened = withMonth(opened, key);
          }
          return {
            transactions: transactions.map((draft) => ({ ...draft, id: newId() })),
            savingsGoalsByMonth,
            customCategories: customCategories ?? [],
            month: selected,
            openedMonths: opened,
          };
        }),
    }),
    {
      name: "tally-budget-inr-v4",
      partialize: (s) => ({
        transactions: s.transactions,
        customCategories: s.customCategories,
        savingsGoalsByMonth: s.savingsGoalsByMonth,
        month: s.month,
        openedMonths: s.openedMonths,
      }),
    },
  ),
);
