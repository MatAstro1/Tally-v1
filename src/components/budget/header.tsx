import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Plus, Trash2 } from "lucide-react";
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
  currentMonth,
  formatMonthLabel,
  formatMonthShort,
  monthFromDate,
  shiftMonth,
} from "@/lib/budget/catalog";
import { useBudgetStore } from "@/lib/budget/store";
import { SettingsButton } from "@/components/budget/settings-dialog";
import { InstallButton } from "@/components/budget/install-button";
import { usePreferences } from "@/lib/budget/preferences";
import { cn } from "@/lib/utils";

type HeaderProps = {
  onAdd: () => void;
};

export function AppHeader({ onAdd }: HeaderProps) {
  const month = useBudgetStore((s) => s.month);
  const setMonth = useBudgetStore((s) => s.setMonth);
  const openedMonths = useBudgetStore((s) => s.openedMonths);
  const transactions = useBudgetStore((s) => s.transactions);
  const addMonth = useBudgetStore((s) => s.addMonth);
  const removeMonth = useBudgetStore((s) => s.removeMonth);
  const currency = usePreferences((s) => s.currency);
  const now = currentMonth();
  const [confirmRemove, setConfirmRemove] = useState(false);

  const activeChip = useRef<HTMLButtonElement>(null);

  const months = useMemo(() => {
    const set = new Set(openedMonths?.length ? openedMonths : [now]);
    for (const tx of transactions) set.add(monthFromDate(tx.date));
    if (month) set.add(month);
    return [...set].sort((a, b) => (a < b ? 1 : -1));
  }, [openedMonths, transactions, month, now]);

  const monthsWithData = useMemo(
    () => new Set(transactions.map((t) => monthFromDate(t.date))),
    [transactions],
  );

  const index = months.indexOf(month);
  const newest = months[0];
  const oldest = months[months.length - 1];

  useEffect(() => {
    activeChip.current?.scrollIntoView({
      inline: "center",
      block: "nearest",
      behavior: "smooth",
    });
  }, [month]);

  function removeCurrent() {
    const label = formatMonthLabel(month);
    removeMonth(month);
    setConfirmRemove(false);
    toast(`Removed ${label}`);
  }

  return (
    <header className="flex flex-col gap-4">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center justify-between gap-4 sm:justify-start">
          <div className="min-w-0">
            <p className="text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase">
              Budget · {currency}
            </p>
            <h1 className="font-display text-3xl leading-tight font-medium tracking-tight text-ink">
              Tally
            </h1>
          </div>
          <SettingsButton />
          <Button onClick={onAdd} className="sm:hidden" aria-label="Add transaction">
            <Plus className="size-4" />
            Add
          </Button>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex min-w-0 flex-1 items-center rounded-xl bg-surface p-1 shadow-[var(--shadow-border)] sm:flex-none">
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Previous month"
              disabled={index < 0 || index >= months.length - 1}
              onClick={() => setMonth(months[index + 1])}
            >
              <ChevronLeft className="size-4" />
            </Button>
            <p className="min-w-36 px-2 text-center text-sm font-medium text-ink">
              {formatMonthLabel(month)}
            </p>
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Next month"
              disabled={index <= 0}
              onClick={() => setMonth(months[index - 1])}
            >
              <ChevronRight className="size-4" />
            </Button>
          </div>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Remove this month"
            onClick={() => setConfirmRemove(true)}
          >
            <Trash2 className="size-4" />
          </Button>
          <SettingsButton />
          <InstallButton />
          <Button onClick={onAdd} className="hidden pl-3.5 pr-4 sm:inline-flex">
            <Plus className="size-4" />
            Add
          </Button>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <nav aria-label="Opened months" className="-mx-1 flex min-w-0 flex-1 gap-1 overflow-x-auto scroll-px-2 pb-1">
          {months.map((m) => {
            const active = m === month;
            const hasData = monthsWithData.has(m);
            return (
              <button
                key={m}
                type="button"
                ref={active ? activeChip : undefined}
                onClick={() => setMonth(m)}
                className={cn(
                  "flex h-11 min-w-14 shrink-0 flex-col items-center justify-center rounded-lg px-3 text-xs font-medium transition-[background-color,color] duration-150 ease-out",
                  active
                    ? "bg-ink text-primary-foreground"
                    : "text-muted-foreground hover:bg-surface hover:text-ink",
                )}
              >
                {formatMonthShort(m)}
                <span
                  className={cn(
                    "mt-0.5 size-1 rounded-full",
                    hasData ? (active ? "bg-primary-foreground" : "bg-sage") : "bg-transparent",
                  )}
                  aria-hidden
                />
              </button>
            );
          })}
        </nav>
        <Button
          variant="secondary"
          size="sm"
          className="shrink-0"
          onClick={() => addMonth(shiftMonth(oldest, -1))}
        >
          Earlier
        </Button>
        <Button
          variant="secondary"
          size="sm"
          className="shrink-0"
          onClick={() => addMonth(shiftMonth(newest, 1))}
        >
          Later
        </Button>
      </div>

      <AlertDialog open={confirmRemove} onOpenChange={setConfirmRemove}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Remove {formatMonthLabel(month)}?</AlertDialogTitle>
            <AlertDialogDescription>
              This deletes the month and every entry in it. Other months stay.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep month</AlertDialogCancel>
            <AlertDialogAction
              className="bg-brick text-primary-foreground hover:bg-brick/90"
              onClick={removeCurrent}
            >
              Remove month
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </header>
  );
}
