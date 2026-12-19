import { create } from "zustand";
import { persist } from "zustand/middleware";

export type ThemeId = "paper" | "night" | "sea" | "clay";
export type CurrencyCode = "INR" | "USD" | "EUR" | "GBP";

export const THEMES: { id: ThemeId; name: string; hint: string }[] = [
  { id: "paper", name: "Paper", hint: "Warm cream and ink" },
  { id: "night", name: "Night", hint: "Dark desk lamp" },
  { id: "sea", name: "Sea", hint: "Pale water and navy" },
  { id: "clay", name: "Clay", hint: "Sand and terracotta" },
];

export const CURRENCIES: Record<
  CurrencyCode,
  { code: CurrencyCode; symbol: string; locale: string; name: string }
> = {
  INR: { code: "INR", symbol: "₹", locale: "en-IN", name: "Indian rupee" },
  USD: { code: "USD", symbol: "$", locale: "en-US", name: "US dollar" },
  EUR: { code: "EUR", symbol: "€", locale: "de-DE", name: "Euro" },
  GBP: { code: "GBP", symbol: "£", locale: "en-GB", name: "British pound" },
};

type Preferences = {
  theme: ThemeId;
  currency: CurrencyCode;
  setTheme: (theme: ThemeId) => void;
  setCurrency: (currency: CurrencyCode) => void;
};

export const usePreferences = create<Preferences>()(
  persist(
    (set) => ({
      theme: "paper",
      currency: "INR",
      setTheme: (theme) => set({ theme }),
      setCurrency: (currency) => set({ currency }),
    }),
    { name: "tally-preferences" },
  ),
);

export function applyTheme(theme: ThemeId) {
  if (typeof document === "undefined") return;
  document.documentElement.dataset.theme = theme;
  const color = theme === "night" ? "#141311" : theme === "sea" ? "#E7EEF2" : theme === "clay" ? "#F6EBE3" : "#F3F0E8";
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", color);
}
