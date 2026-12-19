import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";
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
import { centsToInput, formatMonthLabel, parseAmount } from "@/lib/budget/catalog";
import { CURRENCIES, usePreferences } from "@/lib/budget/preferences";
import { useBudgetStore } from "@/lib/budget/store";

type GoalDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function GoalDialog({ open, onOpenChange }: GoalDialogProps) {
  const month = useBudgetStore((s) => s.month);
  const goal = useBudgetStore((s) => s.savingsGoalsByMonth[s.month] ?? 0);
  const setGoal = useBudgetStore((s) => s.setGoal);
  const symbol = CURRENCIES[usePreferences((s) => s.currency)].symbol;
  const [amount, setAmount] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setAmount(goal > 0 ? centsToInput(goal) : "");
    setError(null);
  }, [open, goal]);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const cents = parseAmount(amount);
    if (cents === null) {
      setError("Enter a savings target greater than zero.");
      return;
    }
    setGoal(cents);
    toast("Savings goal saved");
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Savings goal</DialogTitle>
          <DialogDescription>
            How much of {formatMonthLabel(month)}’s remaining balance do you want to keep?
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid gap-4">
          <div className="grid gap-1.5">
            <Label htmlFor="goal-amount">Monthly target ({symbol})</Label>
            <div className="relative">
              <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-sm text-faint">
                {symbol}
              </span>
              <Input
                id="goal-amount"
                inputMode="decimal"
                autoComplete="off"
                placeholder="75000"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="pl-8 font-medium tabular-nums"
              />
            </div>
          </div>
          {error ? <p className="text-sm text-brick">{error}</p> : null}
          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <Button type="button" variant="secondary" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">Save goal</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
