import { useEffect } from "react";
import { createRoot } from "react-dom/client";
import { Toaster } from "sonner";
import { TallyApp } from "@/budget-app";
import { applyTheme, usePreferences } from "@/lib/budget/preferences";
import "./pages.css";

function Shell() {
  const theme = usePreferences((s) => s.theme);
  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  return (
    <>
      <TallyApp />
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
