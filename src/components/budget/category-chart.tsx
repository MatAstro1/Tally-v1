import { useEffect, useState } from "react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { Money } from "@/components/budget/money";
import { CHART_COLORS, formatMoney } from "@/lib/budget/catalog";
import { usePreferences } from "@/lib/budget/preferences";
import type { CategorySlice } from "@/lib/budget/selectors";

type CategoryChartProps = {
  slices: CategorySlice[];
  totalCents: number;
};

type TooltipPayload = {
  name: string;
  value: number;
  percent: number;
};

export function CategoryChart({ slices, totalCents }: CategoryChartProps) {
  const currency = usePreferences((s) => s.currency);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const data = slices.map((s) => ({
    name: s.name,
    value: s.amountCents,
    percent: s.percent,
  }));

  return (
    <section className="rounded-card bg-surface p-5 shadow-[var(--shadow-border)] sm:p-6">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="font-display text-xl font-medium tracking-tight text-ink">Spending</h2>
        <p className="text-sm text-muted-foreground tabular-nums">{formatMoney(totalCents, currency)}</p>
      </div>

      {slices.length === 0 ? (
        <p className="mt-8 text-sm text-muted-foreground">
          No expenses this month. Add a purchase to see the breakdown.
        </p>
      ) : (
        <div className="mt-4 flex flex-col gap-6 sm:flex-row sm:items-center">
          <div className="mx-auto size-44 shrink-0 sm:mx-0">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={48}
                    outerRadius={72}
                    paddingAngle={1.5}
                    stroke="none"
                  >
                    {data.map((entry, i) => (
                      <Cell key={entry.name} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    content={<ChartTooltip />}
                    wrapperStyle={{ outline: "none" }}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="size-full" />
            )}
          </div>

          <ul className="min-w-0 flex-1 space-y-3">
            {slices.map((slice, i) => (
              <li key={slice.id}>
                <div className="flex items-baseline justify-between gap-3">
                  <span className="flex min-w-0 items-center gap-2 text-sm text-ink">
                    <span
                      className="size-2 shrink-0 rounded-full"
                      style={{ background: CHART_COLORS[i % CHART_COLORS.length] }}
                      aria-hidden
                    />
                    <span className="truncate">{slice.name}</span>
                  </span>
                  <Money cents={slice.amountCents} className="text-sm font-medium text-ink" />
                </div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-surface-2">
                  <div
                    className="h-full rounded-full bg-ink/70"
                    style={{
                      width: `${slice.percent}%`,
                      background: CHART_COLORS[i % CHART_COLORS.length],
                    }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

function ChartTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: Array<{ payload: TooltipPayload }>;
}) {
  const currency = usePreferences((s) => s.currency);
  if (!active || !payload?.[0]) return null;
  const item = payload[0].payload;
  return (
    <div className="rounded-lg bg-ink px-3 py-2 text-primary-foreground shadow-[var(--shadow-border)]">
      <p className="text-xs text-primary-foreground/70">{item.name}</p>
      <p className="text-sm font-medium tabular-nums">
        {formatMoney(item.value, currency)}
        <span className="ml-1.5 text-xs font-normal text-primary-foreground/70">
          {Math.round(item.percent)}%
        </span>
      </p>
    </div>
  );
}
