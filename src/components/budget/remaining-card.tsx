import { Money } from "@/components/budget/money";
import { currentMonth, formatMoney, formatMonthLabel } from "@/lib/budget/catalog";
import { usePreferences } from "@/lib/budget/preferences";
import { cn } from "@/lib/utils";

type RemainingCardProps = {
  incomeCents: number;
  expenseCents: number;
  remainingCents: number;
  month: string;
};

export function RemainingCard({
  incomeCents,
  expenseCents,
  remainingCents,
  month,
}: RemainingCardProps) {
  const currency = usePreferences((s) => s.currency);
  const overspent = remainingCents < 0;
  const max = Math.max(incomeCents, expenseCents, 1);
  const spentPct = Math.min(100, (expenseCents / max) * 100);
  const incomePct = Math.min(100, (incomeCents / max) * 100);
  const period = month === currentMonth() ? "this month" : formatMonthLabel(month);

  return (
    <section className="rounded-card bg-surface p-5 shadow-[var(--shadow-border)] sm:p-6">
      <p className="text-xs font-medium tracking-[0.16em] text-muted-foreground uppercase">
        {overspent ? "Overspent" : "Remaining"}
      </p>
      <p
        className={cn(
          "mt-2 font-display text-5xl leading-none font-medium tracking-tight sm:text-6xl",
          overspent ? "text-brick" : "text-ink",
        )}
        aria-live="polite"
        aria-atomic="true"
      >
        <Money
          cents={remainingCents}
          fractionClassName="text-[0.42em] text-muted-foreground"
        />
      </p>
      <p className="mt-3 max-w-xl text-sm text-muted-foreground">
        {incomeCents === 0 && expenseCents === 0
          ? `Add income and expenses to see what’s left ${period}.`
          : `Brought in ${formatMoney(incomeCents, currency)} and spent ${formatMoney(expenseCents, currency)}.`}
      </p>

      <div className="mt-6 space-y-3">
        <FlowRow
          label="Income"
          cents={incomeCents}
          width={incomePct}
          barClass="bg-sage"
          trackClass="bg-sage-soft"
          valueClass="text-sage"
        />
        <FlowRow
          label="Spent"
          cents={expenseCents}
          width={spentPct}
          barClass={overspent ? "bg-brick" : "bg-ink"}
          trackClass={overspent ? "bg-brick-soft" : "bg-surface-2"}
          valueClass={overspent ? "text-brick" : "text-ink"}
        />
      </div>
    </section>
  );
}

function FlowRow({
  label,
  cents,
  width,
  barClass,
  trackClass,
  valueClass,
}: {
  label: string;
  cents: number;
  width: number;
  barClass: string;
  trackClass: string;
  valueClass: string;
}) {
  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between gap-3">
        <span className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
          {label}
        </span>
        <Money cents={cents} className={cn("text-sm font-medium", valueClass)} />
      </div>
      <div className={cn("h-2 overflow-hidden rounded-full", trackClass)}>
        <div
          className={cn(
            "h-full rounded-full transition-[width] duration-200 ease-[var(--ease-smooth-out)]",
            barClass,
          )}
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
}
