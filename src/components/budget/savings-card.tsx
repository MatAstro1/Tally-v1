import { Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Money } from "@/components/budget/money";
import { currentMonth, formatMonthLabel, formatMoney } from "@/lib/budget/catalog";
import { usePreferences } from "@/lib/budget/preferences";
import { useBudgetStore } from "@/lib/budget/store";
import { cn } from "@/lib/utils";

type SavingsCardProps = {
  remainingCents: number;
  goalCents: number;
  onEdit: () => void;
};

export function SavingsCard({ remainingCents, goalCents, onEdit }: SavingsCardProps) {
  const month = useBudgetStore((s) => s.month);
  const currency = usePreferences((s) => s.currency);
  const period = month === currentMonth() ? "this month" : formatMonthLabel(month);
  const progress =
    goalCents <= 0 ? 0 : Math.max(0, Math.min(100, (remainingCents / goalCents) * 100));
  const onTrack = remainingCents >= goalCents && goalCents > 0;
  const gap = goalCents - remainingCents;

  return (
    <section className="flex h-full flex-col rounded-card bg-surface p-5 shadow-[var(--shadow-border)] sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium tracking-[0.16em] text-muted-foreground uppercase">
            Savings goal
          </p>
          <p className="mt-2 font-display text-3xl leading-none font-medium tracking-tight text-ink">
            {goalCents > 0 ? (
              <Money cents={goalCents} fractionClassName="text-[0.5em] text-muted-foreground" />
            ) : (
              "Not set"
            )}
          </p>
        </div>
        <Button variant="ghost" size="icon-sm" onClick={onEdit} aria-label="Edit savings goal">
          <Pencil className="size-4" />
        </Button>
      </div>

      {goalCents <= 0 ? (
        <p className="mt-4 text-sm text-muted-foreground">
          Set a target for {period} to track how much of your remaining balance you plan to keep.
        </p>
      ) : (
        <>
          <div className="mt-6 h-2.5 overflow-hidden rounded-full bg-surface-2">
            <div
              className={cn(
                "h-full rounded-full transition-[width] duration-200 ease-[var(--ease-smooth-out)]",
                onTrack ? "bg-sage" : "bg-ink",
              )}
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="mt-3 flex items-baseline justify-between gap-3">
            <p className="text-sm text-muted-foreground">
              {onTrack
                ? `${formatMoney(remainingCents - goalCents, currency)} past the goal`
                : `${formatMoney(Math.max(gap, 0), currency)} to go`}
            </p>
            <p
              className={cn(
                "text-sm font-medium tabular-nums",
                onTrack ? "text-sage" : "text-ink",
              )}
            >
              {Math.round(progress)}%
            </p>
          </div>
        </>
      )}

      <p className="mt-auto pt-6 text-xs leading-relaxed text-faint">
        Each month has its own goal. Progress is remaining balance — income minus spending.
      </p>
    </section>
  );
}
