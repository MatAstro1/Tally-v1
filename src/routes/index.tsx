import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { AppHeader } from "@/components/budget/header";
import { RemainingCard } from "@/components/budget/remaining-card";
import { SavingsCard } from "@/components/budget/savings-card";
import { CategoryChart } from "@/components/budget/category-chart";
import { TransactionList } from "@/components/budget/transaction-list";
import { TransactionDialog } from "@/components/budget/transaction-dialog";
import { GoalDialog } from "@/components/budget/goal-dialog";
import { LedgerBackup } from "@/components/budget/ledger-backup";
import {
  expenseBreakdown,
  monthTransactions,
  sumType,
} from "@/lib/budget/selectors";
import { useBudgetStore } from "@/lib/budget/store";
import type { Transaction } from "@/lib/budget/types";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const month = useBudgetStore((s) => s.month);
  const transactions = useBudgetStore((s) => s.transactions);
  const goals = useBudgetStore((s) => s.savingsGoalsByMonth);
  const customCategories = useBudgetStore((s) => s.customCategories);
  const goalCents = goals[month] ?? 0;

  const [editorOpen, setEditorOpen] = useState(false);
  const [editing, setEditing] = useState<Transaction | null>(null);
  const [goalOpen, setGoalOpen] = useState(false);

  const monthTx = useMemo(
    () => monthTransactions(transactions, month),
    [transactions, month],
  );
  const incomeCents = useMemo(() => sumType(monthTx, "income"), [monthTx]);
  const expenseCents = useMemo(() => sumType(monthTx, "expense"), [monthTx]);
  const remainingCents = incomeCents - expenseCents;
  const slices = useMemo(
    () => expenseBreakdown(monthTx, customCategories),
    [monthTx, customCategories],
  );

  function openCreate() {
    setEditing(null);
    setEditorOpen(true);
  }

  function openEdit(tx: Transaction) {
    setEditing(tx);
    setEditorOpen(true);
  }

  return (
    <main className="mx-auto min-h-screen w-full max-w-6xl px-4 py-6 pb-16 sm:px-6 sm:py-8">
      <AppHeader onAdd={openCreate} />
      <LedgerBackup />

      <div className="mt-6 grid gap-4 lg:grid-cols-12 lg:gap-5">
        <div className="lg:col-span-8">
          <RemainingCard
            incomeCents={incomeCents}
            expenseCents={expenseCents}
            remainingCents={remainingCents}
            month={month}
          />
        </div>
        <div className="lg:col-span-4">
          <SavingsCard
            remainingCents={remainingCents}
            goalCents={goalCents}
            onEdit={() => setGoalOpen(true)}
          />
        </div>
        <div className="lg:col-span-5">
          <CategoryChart slices={slices} totalCents={expenseCents} />
        </div>
        <div className="lg:col-span-7">
          <TransactionList
            transactions={monthTx}
            onEdit={openEdit}
            onAdd={openCreate}
          />
        </div>
      </div>

      <TransactionDialog
        open={editorOpen}
        onOpenChange={setEditorOpen}
        transaction={editing}
      />
      <GoalDialog open={goalOpen} onOpenChange={setGoalOpen} />
    </main>
  );
}
