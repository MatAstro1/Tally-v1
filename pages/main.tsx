import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { toast, Toaster } from "sonner";
import { TallyApp } from "@/budget-app";
import { applyTheme, usePreferences } from "@/lib/budget/preferences";
import "./pages.css";

type InstallPrompt = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

function InstallApp() {
  const [promptEvent, setPromptEvent] = useState<InstallPrompt | null>(null);
  const [installed, setInstalled] = useState(() =>
    window.matchMedia("(display-mode: standalone)").matches,
  );

  useEffect(() => {
    const onPrompt = (event: Event) => {
      event.preventDefault();
      setPromptEvent(event as InstallPrompt);
    };
    const onInstalled = () => {
      setInstalled(true);
      setPromptEvent(null);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  if (installed) return null;

  return (
    <button
      type="button"
      className="fixed right-4 bottom-4 z-40 min-h-11 rounded-xl bg-ink px-4 text-sm font-medium text-primary-foreground shadow-[var(--shadow-border)]"
      onClick={async () => {
        if (!promptEvent) {
          toast("In Chrome, use the install icon in the address bar, or the menu and choose Install page.");
          return;
        }
        await promptEvent.prompt();
        const choice = await promptEvent.userChoice;
        setPromptEvent(null);
        if (choice.outcome === "accepted") setInstalled(true);
      }}
    >
      Install app
    </button>
  );
}

function Shell() {
  const theme = usePreferences((s) => s.theme);
  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  return (
    <>
      <TallyApp />
      <InstallApp />
      <Toaster
        position="bottom-center"
        toastOptions={{
          className:
            "bg-surface text-ink shadow-[var(--shadow-border)] border-0 font-[Figtree,ui-sans-serif,system-ui,sans-serif]",
        }}
      />
    </>
  );
}

const root = document.getElementById("root");
if (root) createRoot(root).render(<Shell />);

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}
