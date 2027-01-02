import { Settings } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { CURRENCIES, THEMES, usePreferences, type CurrencyCode, type ThemeId } from "@/lib/budget/preferences";
import { cn } from "@/lib/utils";

const SWATCH: Record<ThemeId, [string, string, string]> = {
  paper: ["#f3f0e8", "#1a1915", "#3d6b52"],
  night: ["#141311", "#f4f0e6", "#8fbfa3"],
  sea: ["#e7eef2", "#13262e", "#1f6f78"],
  clay: ["#f6ebe3", "#3a241c", "#b5523a"],
};

export function SettingsButton() {
  const [open, setOpen] = useState(false);
  const theme = usePreferences((s) => s.theme);
  const currency = usePreferences((s) => s.currency);
  const gmail = usePreferences((s) => s.gmail);
  const googleClientId = usePreferences((s) => s.googleClientId);
  const setGmail = usePreferences((s) => s.setGmail);
  const setGoogleClientId = usePreferences((s) => s.setGoogleClientId);
  const setTheme = usePreferences((s) => s.setTheme);
  const setCurrency = usePreferences((s) => s.setCurrency);

  return (
    <>
      <Button variant="ghost" size="icon-sm" aria-label="Settings" onClick={() => setOpen(true)}>
        <Settings className="size-4" />
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Settings</DialogTitle>
            <DialogDescription>
              Theme and currency stay on this browser. Changing currency only swaps the symbol.
              Amounts are not converted.
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-3">
            <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Theme</p>
            <div className="grid grid-cols-2 gap-2">
              {THEMES.map((item) => {
                const [bg, ink, accent] = SWATCH[item.id];
                const active = theme === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTheme(item.id)}
                    className={cn(
                      "flex min-h-11 items-center gap-3 rounded-xl px-3 py-2 text-left shadow-[var(--shadow-border)]",
                      active ? "ring-2 ring-ink" : "hover:bg-surface-2",
                    )}
                  >
                    <span className="flex shrink-0" aria-hidden>
                      <span className="size-6 rounded-full" style={{ background: bg, boxShadow: `inset 0 0 0 1px ${ink}` }} />
                      <span className="-ml-2 size-6 rounded-full" style={{ background: ink }} />
                      <span className="-ml-2 size-6 rounded-full" style={{ background: accent }} />
                    </span>
                    <span>
                      <span className="block text-sm font-medium text-ink">{item.name}</span>
                      <span className="block text-xs text-muted-foreground">{item.hint}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-3">
            <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Currency</p>
            <div className="grid grid-cols-2 gap-2">
              {(Object.keys(CURRENCIES) as CurrencyCode[]).map((code) => {
                const item = CURRENCIES[code];
                const active = currency === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setCurrency(code)}
                    className={cn(
                      "flex min-h-11 items-center justify-between rounded-xl px-3 text-left shadow-[var(--shadow-border)]",
                      active ? "bg-ink text-primary-foreground" : "hover:bg-surface-2",
                    )}
                  >
                    <span className="text-sm font-medium">{item.name}</span>
                    <span className="text-sm tabular-nums">{item.symbol}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-3">
            <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Google Drive</p>
            <label className="grid gap-1 text-sm">
              <span className="text-muted-foreground">Gmail</span>
              <input
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="you@gmail.com"
                value={gmail}
                onChange={(event) => setGmail(event.target.value)}
                className="min-h-11 rounded-xl bg-surface px-3 shadow-[var(--shadow-border)] outline-none"
              />
            </label>
            <label className="grid gap-1 text-sm">
              <span className="text-muted-foreground">Google client ID</span>
              <input
                type="text"
                autoComplete="off"
                spellCheck={false}
                placeholder="\u2026.apps.googleusercontent.com"
                value={googleClientId}
                onChange={(event) => setGoogleClientId(event.target.value)}
                className="min-h-11 rounded-xl bg-surface px-3 shadow-[var(--shadow-border)] outline-none"
              />
            </label>
            <p className="text-xs text-pretty text-muted-foreground">
              Typing a Gmail address does not grant access. In Google Cloud, enable the Drive API,
              create a Web OAuth client, and add https://matastro1.github.io as an allowed origin.
              Sync save then writes tally-ledger.json, the same file as Save all.
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
