import { useRef, useState, type ChangeEvent } from "react";
import { Archive, CloudDownload, CloudUpload, Upload } from "lucide-react";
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
import { formatMonthLabel, monthFromDate } from "@/lib/budget/catalog";
import { downloadText, ledgerToJson } from "@/lib/budget/export";
import { loadLedgerFromDrive, syncLedgerToDrive } from "@/lib/budget/drive";
import { parseLedgerFile, type ImportedLedger } from "@/lib/budget/import";
import { usePreferences } from "@/lib/budget/preferences";
import { useBudgetStore } from "@/lib/budget/store";

export function LedgerBackup() {
  const transactions = useBudgetStore((s) => s.transactions);
  const customCategories = useBudgetStore((s) => s.customCategories);
  const goals = useBudgetStore((s) => s.savingsGoalsByMonth);
  const month = useBudgetStore((s) => s.month);
  const replaceLedger = useBudgetStore((s) => s.replaceLedger);
  const currency = usePreferences((s) => s.currency);
  const gmail = usePreferences((s) => s.gmail);
  const googleClientId = usePreferences((s) => s.googleClientId);
  const fileRef = useRef<HTMLInputElement>(null);
  const [pending, setPending] = useState<ImportedLedger | null>(null);
  const [syncing, setSyncing] = useState<"save" | "load" | null>(null);

  function saveAll() {
    downloadText(
      "tally-ledger.json",
      ledgerToJson(transactions, goals, month, customCategories, currency),
      "application/json",
    );
    toast("Saved the full backup");
  }

  async function syncSave() {
    setSyncing("save");
    try {
      await syncLedgerToDrive(
        ledgerToJson(transactions, goals, month, customCategories, currency),
        googleClientId,
        gmail,
      );
      toast("Saved the full backup to Google Drive");
    } catch (err) {
      toast(err instanceof Error ? err.message : "Could not save to Google Drive.");
    } finally {
      setSyncing(null);
    }
  }

  async function syncLoad() {
    setSyncing("load");
    try {
      const text = await loadLedgerFromDrive(googleClientId, gmail);
      setPending(parseLedgerFile(text));
    } catch (err) {
      toast(err instanceof Error ? err.message : "Could not load from Google Drive.");
    } finally {
      setSyncing(null);
    }
  }

  function onFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        setPending(parseLedgerFile(String(reader.result ?? "")));
      } catch (err) {
        toast(err instanceof Error ? err.message : "Could not read that file.");
      }
    };
    reader.readAsText(file);
  }

  function confirmLoad() {
    if (!pending) return;
    replaceLedger(pending);
    setPending(null);
    toast("Loaded the full backup");
  }

  const pendingMonths = new Set(
    (pending?.transactions ?? []).map((tx) => monthFromDate(tx.date)),
  );
  if (pending) {
    for (const key of Object.keys(pending.savingsGoalsByMonth)) pendingMonths.add(key);
  }
  const pendingCount = pending?.transactions.length ?? 0;

  return (
    <section className="mt-4 flex flex-col gap-3 rounded-card bg-surface px-4 py-3 shadow-[var(--shadow-border)] sm:flex-row sm:items-center sm:justify-between sm:px-5">
      <p className="max-w-2xl text-sm text-pretty text-muted-foreground">
        On your laptop, every month stays in this browser. It is not stored in the downloaded
        folder, and it does not travel with the project. <span className="text-ink">Save all</span>{" "}
        downloads one JSON of every entry and savings goal. <span className="text-ink">Load all</span>{" "}
        replaces whatever is already in this browser with that file.
      </p>
      <div className="flex shrink-0 flex-wrap gap-1">
        <input
          ref={fileRef}
          type="file"
          id="ledger-file"
          accept=".json,application/json"
          className="sr-only"
          onChange={onFile}
        />
        <Button type="button" variant="secondary" className="h-11" onClick={saveAll}>
          <Archive className="size-4" />
          Save all
        </Button>
        <Button
          type="button"
          variant="secondary"
          className="h-11"
          onClick={() => fileRef.current?.click()}
        >
          <Upload className="size-4" />
          Load all
        </Button>
        <Button type="button" variant="secondary" className="h-11" disabled={syncing != null} onClick={syncSave}>
          <CloudUpload className="size-4" />
          {syncing === "save" ? "Saving\u2026" : "Sync save"}
        </Button>
        <Button type="button" variant="secondary" className="h-11" disabled={syncing != null} onClick={syncLoad}>
          <CloudDownload className="size-4" />
          {syncing === "load" ? "Loading\u2026" : "Sync load"}
        </Button>
      </div>

      <AlertDialog open={pending != null} onOpenChange={(open) => !open && setPending(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Replace everything in this browser?</AlertDialogTitle>
            <AlertDialogDescription>
              The backup has {pendingCount} {pendingCount === 1 ? "entry" : "entries"} across{" "}
              {pendingMonths.size} {pendingMonths.size === 1 ? "month" : "months"}
              {pendingMonths.size > 0
                ? `, including ${[...pendingMonths]
                    .sort()
                    .slice(0, 3)
                    .map((item) => formatMonthLabel(item))
                    .join(", ")}`
                : ""}
              . Loading it removes whatever is already saved here, including months that are not in
              the file.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmLoad}>Load backup</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </section>
  );
}
