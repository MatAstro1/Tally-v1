import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  categoriesFor,
  centsToInput,
  defaultDateForMonth,
  formatMonthLabel,
  isMonthOnly,
  monthFromDate,
  parseAmount,
} from "@/lib/budget/catalog";
import { CURRENCIES, usePreferences } from "@/lib/budget/preferences";
import { useBudgetStore } from "@/lib/budget/store";
import type { Transaction, TxType } from "@/lib/budget/types";
import { cn } from "@/lib/utils";

const lastCategory: Partial<Record<TxType, string>> = {};

type TransactionDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  transaction: Transaction | null;
};

export function TransactionDialog({
  open,
  onOpenChange,
  transaction,
}: TransactionDialogProps) {
  const month = useBudgetStore((s) => s.month);
  const symbol = CURRENCIES[usePreferences((s) => s.currency)].symbol;
  const customCategories = useBudgetStore((s) => s.customCategories);
  const addTransaction = useBudgetStore((s) => s.addTransaction);
  const updateTransaction = useBudgetStore((s) => s.updateTransaction);
  const deleteTransaction = useBudgetStore((s) => s.deleteTransaction);
  const addCategory = useBudgetStore((s) => s.addCategory);
  const removeCategory = useBudgetStore((s) => s.removeCategory);

  const [type, setType] = useState<TxType>("expense");
  const [amount, setAmount] = useState("");
  const [categoryId, setCategoryId] = useState(categoriesFor("expense")[0]?.id ?? "");
  const [newCategory, setNewCategory] = useState("");
  const [monthOnly, setMonthOnly] = useState(false);
  const [date, setDate] = useState(defaultDateForMonth(month));
  const [note, setNote] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const categories = useMemo(
    () => categoriesFor(type, customCategories),
    [type, customCategories],
  );
  const editing = Boolean(transaction);
  const selectedIsCustom = customCategories.some((c) => c.id === categoryId);

  useEffect(() => {
    if (!open) return;
    if (transaction) {
      setType(transaction.type);
      setAmount(centsToInput(transaction.amountCents));
      setCategoryId(transaction.categoryId);
      setNewCategory("");
      setMonthOnly(isMonthOnly(transaction));
      setDate(isMonthOnly(transaction) ? defaultDateForMonth(monthFromDate(transaction.date)) : transaction.date);
      setNote(transaction.note);
    } else {
      const nextType: TxType = "expense";
      const options = categoriesFor(nextType, customCategories);
      const remembered = lastCategory[nextType];
      setType(nextType);
      setAmount("");
      setCategoryId(
        remembered && options.some((c) => c.id === remembered) ? remembered : (options[0]?.id ?? ""),
      );
      setNewCategory("");
      setMonthOnly(false);
      setDate(defaultDateForMonth(month));
      setNote("");
    }
    setError(null);
    setConfirmDelete(false);
    // customCategories is read when the dialog opens; adding one must not reset the form.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, transaction, month]);

  function handleType(next: TxType) {
    setType(next);
    const options = categoriesFor(next, customCategories);
    if (!options.some((c) => c.id === categoryId)) {
      setCategoryId(options[0]?.id ?? "");
    }
  }

  function createCategory() {
    const id = addCategory(type, newCategory);
    if (!id) {
      setError("Name the new category.");
      return;
    }
    setCategoryId(id);
    setNewCategory("");
    setError(null);
    toast("Category added");
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const cents = parseAmount(amount);
    if (cents === null) {
      setError("Enter an amount greater than zero.");
      return;
    }
    if (!categoryId) {
      setError("Choose a category.");
      return;
    }
    if (!monthOnly && !date) {
      setError("Choose a date, or count it for the whole month.");
      return;
    }

    const draft = {
      type,
      amountCents: cents,
      categoryId,
      note: note.trim(),
      date: monthOnly ? month : date,
      monthOnly,
    };
    lastCategory[type] = categoryId;

    if (transaction) {
      updateTransaction(transaction.id, draft);
      toast("Transaction updated");
    } else {
      addTransaction(draft);
      toast("Transaction added");
    }
    onOpenChange(false);
  }

  function handleDuplicate() {
    const cents = parseAmount(amount);
    if (cents === null || !categoryId || (!monthOnly && !date)) {
      setError("Fill in the entry before copying it.");
      return;
    }
    addTransaction({
      type,
      amountCents: cents,
      categoryId,
      note: note.trim(),
      date: monthOnly ? month : date,
      monthOnly,
    });
    lastCategory[type] = categoryId;
    onOpenChange(false);
    toast("Copied as a new entry");
  }

  function handleDelete() {
    if (!transaction) return;
    const snapshot = {
      type: transaction.type,
      amountCents: transaction.amountCents,
      categoryId: transaction.categoryId,
      note: transaction.note,
      date: transaction.date,
      monthOnly: transaction.monthOnly,
    };
    deleteTransaction(transaction.id);
    setConfirmDelete(false);
    onOpenChange(false);
    toast("Transaction deleted", {
      action: {
        label: "Undo",
        onClick: () => addTransaction(snapshot),
      },
    });
  }

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editing ? "Edit transaction" : "Add transaction"}</DialogTitle>
            <DialogDescription>
              {editing
                ? "Update the amount, category, or date. Changing the date moves it to that month."
                : "Log an amount in any month. Leave the day off for a lump sum, like the month’s lunches."}
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="grid gap-4">
            <div className="grid grid-cols-2 gap-1 rounded-xl bg-surface-2 p-1">
              <TypeButton active={type === "expense"} onClick={() => handleType("expense")}>
                Expense
              </TypeButton>
              <TypeButton active={type === "income"} onClick={() => handleType("income")}>
                Income
              </TypeButton>
            </div>

            <div className="grid gap-1.5">
              <Label htmlFor="tx-amount">Amount</Label>
              <div className="relative">
                <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-sm text-faint">
                  {symbol}
                </span>
                <Input
                  autoFocus
                  id="tx-amount"
                  inputMode="decimal"
                  autoComplete="off"
                  placeholder="0"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="pl-8 font-medium tabular-nums"
                />
              </div>
            </div>

            <div className="grid gap-1.5">
              <Label htmlFor="tx-category">Category</Label>
              <div className="relative">
                <select
                  id="tx-category"
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                  className="h-11 w-full appearance-none rounded-lg bg-surface px-3 pr-9 text-sm text-ink shadow-[var(--shadow-border)] outline-none focus-visible:ring-2 focus-visible:ring-ink/20"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-faint" />
              </div>
              <div className="flex gap-2">
                <Input
                  aria-label="New category name"
                  maxLength={32}
                  placeholder={type === "income" ? "New income category" : "New expense category"}
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    createCategory();
                  }
                }}
                />
                <Button type="button" variant="secondary" onClick={createCategory}>
                  Add
                </Button>
              </div>
              {selectedIsCustom ? (
                <button
                  type="button"
                  onClick={() => {
                    removeCategory(categoryId);
                    setCategoryId(categoriesFor(type, customCategories.filter((c) => c.id !== categoryId))[0]?.id ?? "");
                  }}
                  className="w-fit text-xs font-medium text-brick hover:underline"
                >
                  Remove this category
                </button>
              ) : null}
            </div>

            <div className="grid gap-1.5">
              <div className="flex items-center justify-between gap-3">
                <Label htmlFor="tx-date">Date</Label>
                <label className="flex min-h-11 items-center gap-2 text-sm text-ink">
                  <input
                    type="checkbox"
                    checked={monthOnly}
                    onChange={(e) => setMonthOnly(e.target.checked)}
                    className="size-4 accent-ink"
                  />
                  Whole month
                </label>
              </div>
              {monthOnly ? (
                <p className="text-sm text-muted-foreground">
                  Counted in {formatMonthLabel(month)}, with no day.
                </p>
              ) : (
                <>
                  <Input id="tx-date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
                  {date && monthFromDate(date) !== month ? (
                    <p className="text-xs text-muted-foreground">
                      Saves to {formatMonthLabel(monthFromDate(date))}.
                    </p>
                  ) : null}
                </>
              )}
            </div>

            <div className="grid gap-1.5">
              <Label htmlFor="tx-note">Note</Label>
              <Input
                id="tx-note"
                maxLength={80}
                placeholder="Optional"
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
            </div>

            {error ? <p className="text-sm text-brick">{error}</p> : null}

            <div className="flex flex-col-reverse gap-2 pt-1 sm:flex-row sm:justify-between">
              {editing ? (
                <div className="flex gap-2">
                  <Button type="button" variant="secondary" onClick={handleDuplicate}>
                    Copy
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    className="text-brick hover:bg-brick-soft hover:text-brick"
                    onClick={() => setConfirmDelete(true)}
                  >
                    Delete
                  </Button>
                </div>
              ) : (
                <span />
              )}
              <div className="flex flex-col-reverse gap-2 sm:flex-row">
                <Button type="button" variant="secondary" onClick={() => onOpenChange(false)}>
                  Cancel
                </Button>
                <Button type="submit">{editing ? "Save changes" : "Add transaction"}</Button>
              </div>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <AlertDialog open={confirmDelete} onOpenChange={setConfirmDelete}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this transaction?</AlertDialogTitle>
            <AlertDialogDescription>
              This removes it from your budget. Remaining balance and category totals will update.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep it</AlertDialogCancel>
            <AlertDialogAction
              className="bg-brick text-primary-foreground hover:bg-brick/90"
              onClick={handleDelete}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}

function TypeButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "h-10 rounded-lg text-sm font-medium transition-[background-color,color,box-shadow] duration-150 ease-out",
        active
          ? "bg-surface text-ink shadow-[var(--shadow-border)]"
          : "text-muted-foreground hover:text-ink",
      )}
    >
      {children}
    </button>
  );
}
