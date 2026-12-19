import { useRef, useState, type ChangeEvent } from "react";
import { format, isToday, isYesterday, parseISO } from "date-fns";
import { Download, Upload } from "lucide-react";
import { toast } from "sonner";
import { Money } from "@/components/budget/money";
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
import { Input } from "@/components/ui/input";
import { categoryName, formatMoney, formatMonthLabel, isMonthOnly, shiftMonth } from "@/lib/budget/catalog";
import { downloadText, transactionsToJson } from "@/lib/budget/export";
import { parseBudgetFile, type ImportedMonth } from "@/lib/budget/import";
import { groupByDate } from "@/lib/budget/selectors";
import { usePreferences } from "@/lib/budget/preferences";
import { useBudgetStore } from "@/lib/budget/store";
import type { Transaction, TxType } from "@/lib/budget/types";
import { cn } from "@/lib/utils";

type TransactionListProps = {
  transactions: Transaction[];
  onEdit: (tx: Transaction) => void;
  onAdd: () => void;
};

export function TransactionList({ transactions, onEdit, onAdd }: TransactionListProps) {
  const month = useBudgetStore((s) => s.month);
  const currency = usePreferences((s) => s.currency);
  const customCategories = useBudgetStore((s) => s.customCategories);
  const goalCents = useBudgetStore((s) => s.savingsGoalsByMonth[s.month] ?? 0);
  const clearMonth = useBudgetStore((s) => s.clearMonth);
  const copyPreviousMonth = useBudgetStore((s) => s.copyPreviousMonth);
  const allTransactions = useBudgetStore((s) => s.transactions);
  const importMonths = useBudgetStore((s) => s.importMonths);
  const fileRef = useRef<HTMLInputElement>(null);
  const [confirmClear, setConfirmClear] = useState(false);
  const [confirmCopy, setConfirmCopy] = useState(false);
  const [pendingImport, setPendingImport] = useState<ImportedMonth[] | null>(null);
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<"all" | TxType>("all");
  const needle = query.trim().toLowerCase();
  const visible = transactions.filter((tx) => {
    if (kind !== "all" && tx.type !== kind) return false;
    if (!needle) return true;
    const name = categoryName(tx.categoryId, customCategories).toLowerCase();
    return tx.note.toLowerCase().includes(needle) || name.includes(needle);
  });
  const groups = groupByDate(visible);
  const count = transactions.length;
  const monthLabel = formatMonthLabel(month);
  const previousMonth = shiftMonth(month, -1);
  const previousCount = allTransactions.filter((tx) => tx.date.startsWith(previousMonth)).length;

  function sorted() {
    return [...transactions].sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
  }

  function saveJson() {
    downloadText(
      `tally-${month}.json`,
      transactionsToJson(sorted(), month, goalCents, customCategories, currency),
      "application/json",
    );
    toast(`Saved ${monthLabel} as JSON`);
  }

  function handleCopy() {
    const copied = copyPreviousMonth();
    setConfirmCopy(false);
    toast(copied > 0 ? `Brought in ${copied} from ${formatMonthLabel(previousMonth)}` : "Nothing to copy");
  }

  function handleClear() {
    clearMonth(month);
    setConfirmClear(false);
    toast(`Cleared ${monthLabel}`);
  }

  function onFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        setPendingImport(parseBudgetFile(String(reader.result ?? "")));
      } catch (err) {
        toast(err instanceof Error ? err.message : "Could not read that file.");
      }
    };
    reader.readAsText(file);
  }

  function confirmImport() {
    if (!pendingImport) return;
    importMonths(pendingImport);
    const labels = pendingImport.map((pack) => formatMonthLabel(pack.month));
    setPendingImport(null);
    toast(labels.length === 1 ? `Loaded ${labels[0]}` : `Loaded ${labels.length} months`);
  }

  const importCount = pendingImport?.reduce((sum, pack) => sum + pack.transactions.length, 0) ?? 0;
  const importLabels = pendingImport?.map((pack) => formatMonthLabel(pack.month)) ?? [];
  const importGoal = pendingImport?.find((pack) => pack.savingsGoalCents != null);

  return (
    <section className="rounded-card bg-surface p-5 shadow-[var(--shadow-border)] sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="font-display text-xl font-medium tracking-tight text-ink">Activity</h2>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {count} {count === 1 ? "entry" : "entries"} this month. JSON only — Save month and
            Upload change {monthLabel}. Use Save all for every month.
          </p>
        </div>
        <div className="flex flex-wrap gap-1">
          <input
            ref={fileRef}
            type="file"
            id="month-file"
            accept=".json,application/json"
            className="sr-only"
            onChange={onFile}
          />
          <Button type="button" variant="secondary" className="h-11" onClick={() => fileRef.current?.click()}>
            <Upload className="size-4" />
            Upload
          </Button>
          <Button type="button" variant="secondary" className="h-11" onClick={saveJson}>
            <Download className="size-4" />
            Save month
          </Button>
          {previousCount > 0 ? (
            <Button type="button" variant="secondary" className="h-11" onClick={() => setConfirmCopy(true)}>
              Bring in {formatMonthLabel(previousMonth).split(" ")[0]}
            </Button>
          ) : null}
          {count > 0 ? (
            <button
              type="button"
              onClick={() => setConfirmClear(true)}
              className="inline-flex h-11 items-center rounded-lg px-3 text-sm font-medium text-brick transition-colors duration-150 ease-out hover:bg-brick-soft focus-visible:ring-2 focus-visible:ring-ink/20 focus-visible:outline-none"
            >
              Clear month
            </button>
          ) : null}
        </div>
      </div>

      {count > 0 ? (
        <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center">
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Find a note or category"
            aria-label="Find a note or category"
            className="sm:max-w-xs"
          />
          <div className="flex gap-1">
            {(
              [
                ["all", "All"],
                ["expense", "Expenses"],
                ["income", "Income"],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                onClick={() => setKind(value)}
                className={cn(
                  "h-11 rounded-lg px-3 text-sm font-medium",
                  kind === value ? "bg-ink text-primary-foreground" : "text-muted-foreground hover:bg-bg",
                )}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {groups.length === 0 ? (
        <div className="mt-8">
          <p className="text-sm text-muted-foreground">
            {count === 0 ? "No activity in this month yet." : "Nothing matches that search."}
          </p>
          {count === 0 ? (
          <button
            type="button"
            onClick={onAdd}
            className="mt-2 text-sm font-medium text-ink underline-offset-4 hover:underline"
          >
            Add a transaction
          </button>
          ) : null}
        </div>
      ) : (
        <div className="mt-4 divide-y divide-line">
          {groups.map((group) => (
            <div key={group.date} className="py-3 first:pt-2 last:pb-0">
              <p className="mb-1 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                {labelForDate(group.date)}
              </p>
              <ul>
                {group.items.map((tx) => (
                  <li key={tx.id}>
                    <button
                      type="button"
                      onClick={() => onEdit(tx)}
                      className="flex min-h-11 w-full items-center gap-3 rounded-lg py-2 text-left transition-colors duration-150 ease-out hover:bg-bg focus-visible:ring-2 focus-visible:ring-ink/20 focus-visible:outline-none"
                    >
                      <span
                        className={cn(
                          "size-2 shrink-0 rounded-full",
                          tx.type === "income" ? "bg-sage" : "bg-brick",
                        )}
                        aria-hidden
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-medium text-ink">
                          {tx.note.trim() || categoryName(tx.categoryId, customCategories)}
                        </span>
                        <span className="block truncate text-xs text-muted-foreground">
                          {categoryName(tx.categoryId, customCategories)}
                        </span>
                      </span>
                      <Money
                        cents={tx.type === "income" ? tx.amountCents : -tx.amountCents}
                        signed
                        className={cn(
                          "text-sm font-medium",
                          tx.type === "income" ? "text-sage" : "text-ink",
                        )}
                      />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      <AlertDialog open={confirmCopy} onOpenChange={setConfirmCopy}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Bring in {formatMonthLabel(previousMonth)}?</AlertDialogTitle>
            <AlertDialogDescription>
              {previousCount} {previousCount === 1 ? "entry" : "entries"} will be copied into{" "}
              {monthLabel}. What is already here stays.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleCopy}>Copy entries</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog open={pendingImport != null} onOpenChange={(open) => !open && setPendingImport(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {importLabels.length === 1 ? `Load ${importLabels[0]}?` : "Load these months?"}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {importCount} {importCount === 1 ? "entry" : "entries"} will replace what is already
              saved for {importLabels.join(", ") || "that month"}. Other months stay as they are.
              {importGoal?.savingsGoalCents
                ? ` The savings goal becomes ${formatMoney(importGoal.savingsGoalCents, currency)}.`
                : ""}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmImport}>Load entries</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog open={confirmClear} onOpenChange={setConfirmClear}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Clear {monthLabel}?</AlertDialogTitle>
            <AlertDialogDescription>
              This deletes all {count} {count === 1 ? "entry" : "entries"} in {monthLabel}. Other
              months stay as they are. This cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep entries</AlertDialogCancel>
            <AlertDialogAction
              className="bg-brick text-primary-foreground hover:bg-brick/90"
              onClick={handleClear}
            >
              Clear month
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </section>
  );
}

function labelForDate(iso: string): string {
  if (isMonthOnly({ date: iso })) return "Whole month";
  const date = parseISO(iso);
  if (isToday(date)) return "Today";
  if (isYesterday(date)) return "Yesterday";
  return format(date, "EEE, d MMM");
}
