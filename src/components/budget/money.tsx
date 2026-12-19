import { CURRENCIES, usePreferences } from "@/lib/budget/preferences";
import { cn } from "@/lib/utils";

type MoneyProps = {
  cents: number;
  signed?: boolean;
  className?: string;
  fractionClassName?: string;
};

export function Money({ cents, signed = false, className, fractionClassName }: MoneyProps) {
  const currency = usePreferences((s) => s.currency);
  const money = CURRENCIES[currency];
  const negative = cents < 0;
  const abs = Math.abs(cents);
  const major = Math.floor(abs / 100);
  const rest = abs % 100;
  const prefix = signed ? (negative ? "−" : "+") : negative ? "−" : "";

  return (
    <span className={cn("tabular-nums", className)}>
      {prefix}
      {money.symbol}
      {major.toLocaleString(money.locale)}
      {rest > 0 ? (
        <span className={cn("tracking-tight", fractionClassName)}>
          .{String(rest).padStart(2, "0")}
        </span>
      ) : null}
    </span>
  );
}