import { i as __toESM } from "../_runtime.mjs";
import { _ as Slot, a as Overlay2, b as require_react, c as Title2, d as DialogContent$1, f as DialogDescription$1, h as DialogTitle$1, i as Description2, l as Dialog$1, m as DialogPortal$1, n as Cancel, o as Portal2, p as DialogOverlay$1, r as Content2, s as Root2, t as Action, u as DialogClose, y as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { a as Settings, c as Download, d as ChevronDown, f as Archive, i as Trash2, l as ChevronRight, n as Upload, o as Plus, s as Pencil, t as X, u as ChevronLeft } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { n as create, t as persist } from "../_libs/zustand.mjs";
import { i as usePreferences, n as CURRENCIES, r as THEMES } from "./router-BDon7IWx.mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { a as Tooltip, i as ResponsiveContainer, n as Pie, r as Cell, t as PieChart } from "../_libs/recharts+[...].mjs";
import { i as format, n as isYesterday, r as isToday, t as parseISO } from "../_libs/date-fns.mjs";
import { t as Root } from "../_libs/radix-ui__react-label.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-OBlIIEXO.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium outline-none transition-[background-color,color,box-shadow,transform,opacity] duration-150 ease-out focus-visible:ring-2 focus-visible:ring-ink/20 disabled:pointer-events-none disabled:opacity-40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 active:not-disabled:scale-[0.96]", {
	variants: {
		variant: {
			default: "bg-ink text-primary-foreground shadow-[var(--shadow-border)] hover:bg-ink/90",
			secondary: "bg-surface text-ink shadow-[var(--shadow-border)] hover:shadow-[var(--shadow-border-hover)]",
			ghost: "text-ink hover:bg-surface-2",
			destructive: "bg-brick text-primary-foreground hover:bg-brick/90",
			outline: "bg-transparent text-ink shadow-[var(--shadow-border)] hover:bg-surface"
		},
		size: {
			default: "h-11 rounded-lg px-4",
			sm: "h-9 rounded-md px-3 text-sm",
			lg: "h-12 rounded-lg px-5",
			icon: "size-11 rounded-lg",
			"icon-sm": "size-9 rounded-md"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
function Button({ className, variant, size, asChild = false, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		"data-slot": "button",
		className: cn(buttonVariants({
			variant,
			size,
			className
		})),
		...props
	});
}
function AlertDialog({ ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Root2, {
		"data-slot": "alert-dialog",
		...props
	});
}
function AlertDialogPortal({ ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Portal2, {
		"data-slot": "alert-dialog-portal",
		...props
	});
}
function AlertDialogOverlay({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Overlay2, {
		"data-slot": "alert-dialog-overlay",
		className: cn("fixed inset-0 z-50 bg-ink/40 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0", className),
		...props
	});
}
function AlertDialogContent({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogOverlay, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Content2, {
		"data-slot": "alert-dialog-content",
		className: cn("fixed top-1/2 left-1/2 z-50 grid w-[calc(100%-1.5rem)] max-w-md -translate-x-1/2 -translate-y-1/2 gap-5 rounded-card bg-surface p-5 text-ink shadow-[var(--shadow-border)] outline-none data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95", className),
		...props
	})] });
}
function AlertDialogHeader({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("flex flex-col gap-1", className),
		...props
	});
}
function AlertDialogFooter({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className),
		...props
	});
}
function AlertDialogTitle({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Title2, {
		className: cn("font-display text-xl font-medium tracking-tight text-ink", className),
		...props
	});
}
function AlertDialogDescription({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Description2, {
		className: cn("text-sm text-muted-foreground", className),
		...props
	});
}
function AlertDialogAction({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Action, {
		className: cn(buttonVariants(), className),
		...props
	});
}
function AlertDialogCancel({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cancel, {
		className: cn(buttonVariants({ variant: "secondary" }), className),
		...props
	});
}
var CATEGORIES = [
	{
		id: "salary",
		name: "Salary",
		type: "income"
	},
	{
		id: "freelance",
		name: "Freelance",
		type: "income"
	},
	{
		id: "interest",
		name: "Interest",
		type: "income"
	},
	{
		id: "gifts",
		name: "Gifts",
		type: "income"
	},
	{
		id: "other-income",
		name: "Other income",
		type: "income"
	},
	{
		id: "housing",
		name: "Housing",
		type: "expense"
	},
	{
		id: "groceries",
		name: "Groceries",
		type: "expense"
	},
	{
		id: "dining",
		name: "Dining",
		type: "expense"
	},
	{
		id: "transport",
		name: "Transport",
		type: "expense"
	},
	{
		id: "utilities",
		name: "Utilities",
		type: "expense"
	},
	{
		id: "health",
		name: "Health",
		type: "expense"
	},
	{
		id: "shopping",
		name: "Shopping",
		type: "expense"
	},
	{
		id: "entertainment",
		name: "Entertainment",
		type: "expense"
	},
	{
		id: "subscriptions",
		name: "Subscriptions",
		type: "expense"
	},
	{
		id: "other-expense",
		name: "Other",
		type: "expense"
	}
];
var CATEGORY_MAP = new Map(CATEGORIES.map((c) => [c.id, c]));
function categoryName(id, extra = []) {
	return CATEGORY_MAP.get(id)?.name ?? extra.find((c) => c.id === id)?.name ?? "Uncategorized";
}
function categoriesFor(type, extra = []) {
	return [...CATEGORIES.filter((c) => c.type === type), ...extra.filter((c) => c.type === type)];
}
function currentMonth() {
	const d = /* @__PURE__ */ new Date();
	return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}
function shiftMonth(month, delta) {
	const [year, m] = month.split("-").map(Number);
	const d = new Date(year, m - 1 + delta, 1);
	return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}
function monthFromDate(iso) {
	return iso.slice(0, 7);
}
function isMonthOnly(tx) {
	return Boolean(tx.monthOnly) || tx.date.length === 7;
}
function formatMonthShort(month) {
	const [year, m] = month.split("-").map(Number);
	return new Date(year, m - 1, 1).toLocaleDateString("en-IN", { month: "short" });
}
function formatMonthLabel(month) {
	const [year, m] = month.split("-").map(Number);
	return new Date(year, m - 1, 1).toLocaleDateString("en-IN", {
		month: "long",
		year: "numeric"
	});
}
function daysInMonth(month) {
	const [year, m] = month.split("-").map(Number);
	return new Date(year, m, 0).getDate();
}
function defaultDateForMonth(month) {
	const today = /* @__PURE__ */ new Date();
	if (month === currentMonth()) return toIsoDate(today);
	return day(month, daysInMonth(month));
}
function toIsoDate(d) {
	return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function formatInteger(rupees, locale = "en-IN") {
	return rupees.toLocaleString(locale);
}
function formatMoney(cents, code = "INR") {
	const money = CURRENCIES[code];
	const sign = cents < 0 ? "−" : "";
	const abs = Math.abs(cents);
	const major = Math.floor(abs / 100);
	const rest = abs % 100;
	const body = `${sign}${money.symbol}${formatInteger(major, money.locale)}`;
	if (rest === 0) return body;
	return `${body}.${String(rest).padStart(2, "0")}`;
}
function parseAmount(raw) {
	const cleaned = raw.replace(/[^0-9.]/g, "");
	if (!cleaned) return null;
	const n = Number(cleaned);
	if (!Number.isFinite(n) || n <= 0) return null;
	return Math.round(n * 100);
}
function centsToInput(cents) {
	const abs = Math.abs(cents);
	const rupees = Math.floor(abs / 100);
	const rest = abs % 100;
	if (rest === 0) return String(rupees);
	return `${rupees}.${String(rest).padStart(2, "0")}`;
}
function day(month, n) {
	return `${month}-${String(Math.min(n, daysInMonth(month))).padStart(2, "0")}`;
}
var CHART_COLORS = [
	"var(--color-chart-1)",
	"var(--color-chart-2)",
	"var(--color-chart-3)",
	"var(--color-chart-4)",
	"var(--color-chart-5)",
	"var(--color-chart-6)"
];
function newId() {
	if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") return crypto.randomUUID();
	return `tx-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
function slugCategory(name) {
	return `custom-${name.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 24) || "category"}-${Math.random().toString(36).slice(2, 6)}`;
}
function movedDate(date, targetMonth) {
	if (date.length === 7) return targetMonth;
	const day = Number(date.slice(8, 10));
	const clamped = Math.min(Number.isFinite(day) && day > 0 ? day : 1, daysInMonth(targetMonth));
	return `${targetMonth}-${String(clamped).padStart(2, "0")}`;
}
function withMonth(months, month) {
	const list = months ?? [];
	if (!/^\d{4}-\d{2}$/.test(month) || list.includes(month)) return list.length ? list : [month];
	return [...list, month];
}
function mergeCategories(current, incoming) {
	if (!incoming?.length) return current;
	const next = [...current];
	for (const category of incoming) {
		if (CATEGORIES.some((c) => c.id === category.id)) continue;
		if (next.some((c) => c.id === category.id || c.type === category.type && c.name.toLowerCase() === category.name.toLowerCase())) continue;
		next.push(category);
	}
	return next;
}
var useBudgetStore = create()(persist((set) => ({
	transactions: [],
	customCategories: [],
	savingsGoalsByMonth: {},
	month: currentMonth(),
	openedMonths: [currentMonth()],
	addTransaction: (input) => set((s) => ({
		transactions: [{
			...input,
			id: newId()
		}, ...s.transactions],
		month: monthFromDate(input.date),
		openedMonths: withMonth(s.openedMonths, monthFromDate(input.date))
	})),
	updateTransaction: (id, input) => set((s) => ({
		transactions: s.transactions.map((t) => t.id === id ? {
			...t,
			...input
		} : t),
		month: monthFromDate(input.date),
		openedMonths: withMonth(s.openedMonths, monthFromDate(input.date))
	})),
	deleteTransaction: (id) => set((s) => ({ transactions: s.transactions.filter((t) => t.id !== id) })),
	addCategory: (type, name) => {
		const trimmed = name.trim().replace(/\s+/g, " ").slice(0, 32);
		if (!trimmed) return null;
		let created = null;
		set((s) => {
			const existing = [...CATEGORIES, ...s.customCategories].find((c) => c.type === type && c.name.toLowerCase() === trimmed.toLowerCase());
			if (existing) {
				created = existing.id;
				return s;
			}
			created = slugCategory(trimmed);
			return { customCategories: [...s.customCategories, {
				id: created,
				name: trimmed,
				type
			}] };
		});
		return created;
	},
	removeCategory: (id) => set((s) => ({
		customCategories: s.customCategories.filter((c) => c.id !== id),
		transactions: s.transactions.map((t) => t.categoryId === id ? {
			...t,
			categoryId: t.type === "income" ? "other-income" : "other-expense"
		} : t)
	})),
	setGoal: (cents) => set((s) => ({ savingsGoalsByMonth: {
		...s.savingsGoalsByMonth,
		[s.month]: cents
	} })),
	setMonth: (month) => set({ month }),
	addMonth: (month) => set((s) => ({
		openedMonths: withMonth(s.openedMonths, month),
		month
	})),
	removeMonth: (month) => set((s) => {
		const openedMonths = (s.openedMonths ?? []).filter((m) => m !== month);
		const list = openedMonths.length > 0 ? openedMonths : [currentMonth()];
		const ordered = [...list].sort();
		const fallback = ordered.find((item) => item > month) ?? ordered[ordered.length - 1];
		const savingsGoalsByMonth = { ...s.savingsGoalsByMonth };
		delete savingsGoalsByMonth[month];
		return {
			openedMonths: list,
			month: s.month === month ? fallback : s.month,
			transactions: s.transactions.filter((t) => monthFromDate(t.date) !== month),
			savingsGoalsByMonth
		};
	}),
	copyPreviousMonth: () => {
		let copied = 0;
		set((s) => {
			const from = shiftMonth(s.month, -1);
			const source = s.transactions.filter((t) => monthFromDate(t.date) === from);
			if (source.length === 0) return s;
			copied = source.length;
			return { transactions: [...source.map((t) => ({
				...t,
				id: newId(),
				date: movedDate(t.date, s.month),
				monthOnly: t.monthOnly || t.date.length === 7 || void 0
			})), ...s.transactions] };
		});
		return copied;
	},
	clearMonth: (month) => set((s) => ({ transactions: s.transactions.filter((t) => monthFromDate(t.date) !== month) })),
	importMonths: (packs) => set((s) => {
		const touched = new Set(packs.map((pack) => pack.month));
		const kept = s.transactions.filter((t) => !touched.has(monthFromDate(t.date)));
		const added = packs.flatMap((pack) => pack.transactions.map((draft) => ({
			...draft,
			id: newId()
		})));
		const savingsGoalsByMonth = { ...s.savingsGoalsByMonth };
		for (const pack of packs) if (pack.savingsGoalCents != null && pack.savingsGoalCents > 0) savingsGoalsByMonth[pack.month] = pack.savingsGoalCents;
		return {
			transactions: [...added, ...kept],
			savingsGoalsByMonth,
			customCategories: mergeCategories(s.customCategories, packs.flatMap((pack) => pack.customCategories ?? [])),
			month: packs[0]?.month ?? s.month,
			openedMonths: packs.reduce((months, pack) => withMonth(months, pack.month), s.openedMonths)
		};
	}),
	replaceLedger: ({ transactions, savingsGoalsByMonth, month, customCategories }) => set(() => {
		const selected = month && /^\d{4}-\d{2}$/.test(month) ? month : currentMonth();
		let opened = withMonth([], selected);
		for (const tx of transactions) opened = withMonth(opened, monthFromDate(tx.date));
		for (const key of Object.keys(savingsGoalsByMonth)) if (savingsGoalsByMonth[key] > 0) opened = withMonth(opened, key);
		return {
			transactions: transactions.map((draft) => ({
				...draft,
				id: newId()
			})),
			savingsGoalsByMonth,
			customCategories: customCategories ?? [],
			month: selected,
			openedMonths: opened
		};
	})
}), {
	name: "tally-budget-inr-v4",
	partialize: (s) => ({
		transactions: s.transactions,
		customCategories: s.customCategories,
		savingsGoalsByMonth: s.savingsGoalsByMonth,
		month: s.month,
		openedMonths: s.openedMonths
	})
}));
function Dialog({ ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog$1, {
		"data-slot": "dialog",
		...props
	});
}
function DialogPortal({ ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogPortal$1, {
		"data-slot": "dialog-portal",
		...props
	});
}
function DialogOverlay({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay$1, {
		"data-slot": "dialog-overlay",
		className: cn("fixed inset-0 z-50 bg-ink/40 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0", className),
		...props
	});
}
function DialogContent({ className, children, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent$1, {
		"data-slot": "dialog-content",
		className: cn("fixed top-1/2 left-1/2 z-50 grid w-[calc(100%-1.5rem)] max-w-md -translate-x-1/2 -translate-y-1/2 gap-5 rounded-card bg-surface p-5 text-ink shadow-[var(--shadow-border)] outline-none data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95", className),
		...props,
		children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogClose, {
			className: "absolute top-3 right-3 flex size-9 items-center justify-center rounded-md text-muted-foreground transition-colors duration-150 ease-out hover:bg-surface-2 hover:text-ink focus-visible:ring-2 focus-visible:ring-ink/20",
			"aria-label": "Close",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
		})]
	})] });
}
function DialogHeader({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("flex flex-col gap-1 pr-8", className),
		...props
	});
}
function DialogTitle({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle$1, {
		className: cn("font-display text-xl font-medium tracking-tight text-ink", className),
		...props
	});
}
function DialogDescription({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription$1, {
		className: cn("text-sm text-muted-foreground", className),
		...props
	});
}
var SWATCH = {
	paper: [
		"#f3f0e8",
		"#1a1915",
		"#3d6b52"
	],
	night: [
		"#141311",
		"#f4f0e6",
		"#8fbfa3"
	],
	sea: [
		"#e7eef2",
		"#13262e",
		"#1f6f78"
	],
	clay: [
		"#f6ebe3",
		"#3a241c",
		"#b5523a"
	]
};
function SettingsButton() {
	const [open, setOpen] = (0, import_react.useState)(false);
	const theme = usePreferences((s) => s.theme);
	const currency = usePreferences((s) => s.currency);
	const setTheme = usePreferences((s) => s.setTheme);
	const setCurrency = usePreferences((s) => s.setCurrency);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
		variant: "ghost",
		size: "icon-sm",
		"aria-label": "Settings",
		onClick: () => setOpen(true),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings, { className: "size-4" })
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange: setOpen,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Settings" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Theme and currency stay on this browser. Changing currency only swaps the symbol. Amounts are not converted." })] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium tracking-wide text-muted-foreground uppercase",
					children: "Theme"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-2 gap-2",
					children: THEMES.map((item) => {
						const [bg, ink, accent] = SWATCH[item.id];
						const active = theme === item.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setTheme(item.id),
							className: cn("flex min-h-11 items-center gap-3 rounded-xl px-3 py-2 text-left shadow-[var(--shadow-border)]", active ? "ring-2 ring-ink" : "hover:bg-surface-2"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex shrink-0",
								"aria-hidden": true,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "size-6 rounded-full",
										style: {
											background: bg,
											boxShadow: `inset 0 0 0 1px ${ink}`
										}
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "-ml-2 size-6 rounded-full",
										style: { background: ink }
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "-ml-2 size-6 rounded-full",
										style: { background: accent }
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-sm font-medium text-ink",
								children: item.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-xs text-muted-foreground",
								children: item.hint
							})] })]
						}, item.id);
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium tracking-wide text-muted-foreground uppercase",
					children: "Currency"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-2 gap-2",
					children: Object.keys(CURRENCIES).map((code) => {
						const item = CURRENCIES[code];
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setCurrency(code),
							className: cn("flex min-h-11 items-center justify-between rounded-xl px-3 text-left shadow-[var(--shadow-border)]", currency === code ? "bg-ink text-primary-foreground" : "hover:bg-surface-2"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm font-medium",
								children: item.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm tabular-nums",
								children: item.symbol
							})]
						}, code);
					})
				})]
			})
		] })
	})] });
}
function AppHeader({ onAdd }) {
	const month = useBudgetStore((s) => s.month);
	const setMonth = useBudgetStore((s) => s.setMonth);
	const openedMonths = useBudgetStore((s) => s.openedMonths);
	const transactions = useBudgetStore((s) => s.transactions);
	const addMonth = useBudgetStore((s) => s.addMonth);
	const removeMonth = useBudgetStore((s) => s.removeMonth);
	const currency = usePreferences((s) => s.currency);
	const now = currentMonth();
	const [confirmRemove, setConfirmRemove] = (0, import_react.useState)(false);
	const activeChip = (0, import_react.useRef)(null);
	const months = (0, import_react.useMemo)(() => {
		const set = new Set(openedMonths?.length ? openedMonths : [now]);
		for (const tx of transactions) set.add(monthFromDate(tx.date));
		if (month) set.add(month);
		return [...set].sort((a, b) => a < b ? 1 : -1);
	}, [
		openedMonths,
		transactions,
		month,
		now
	]);
	const monthsWithData = (0, import_react.useMemo)(() => new Set(transactions.map((t) => monthFromDate(t.date))), [transactions]);
	const index = months.indexOf(month);
	const newest = months[0];
	const oldest = months[months.length - 1];
	(0, import_react.useEffect)(() => {
		activeChip.current?.scrollIntoView({
			inline: "center",
			block: "nearest",
			behavior: "smooth"
		});
	}, [month]);
	function removeCurrent() {
		const label = formatMonthLabel(month);
		removeMonth(month);
		setConfirmRemove(false);
		toast(`Removed ${label}`);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "flex flex-col gap-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-4 sm:justify-start",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase",
								children: ["Budget · ", currency]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "font-display text-3xl leading-tight font-medium tracking-tight text-ink",
								children: "Tally"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsButton, {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							onClick: onAdd,
							className: "sm:hidden",
							"aria-label": "Add transaction",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), "Add"]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex min-w-0 flex-1 items-center rounded-xl bg-surface p-1 shadow-[var(--shadow-border)] sm:flex-none",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									size: "icon-sm",
									"aria-label": "Previous month",
									disabled: index < 0 || index >= months.length - 1,
									onClick: () => setMonth(months[index + 1]),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "size-4" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "min-w-36 px-2 text-center text-sm font-medium text-ink",
									children: formatMonthLabel(month)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									size: "icon-sm",
									"aria-label": "Next month",
									disabled: index <= 0,
									onClick: () => setMonth(months[index - 1]),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-4" })
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							size: "icon-sm",
							"aria-label": "Remove this month",
							onClick: () => setConfirmRemove(true),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsButton, {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							onClick: onAdd,
							className: "hidden pl-3.5 pr-4 sm:inline-flex",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), "Add"]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
						"aria-label": "Opened months",
						className: "-mx-1 flex min-w-0 flex-1 gap-1 overflow-x-auto scroll-px-2 pb-1",
						children: months.map((m) => {
							const active = m === month;
							const hasData = monthsWithData.has(m);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								ref: active ? activeChip : void 0,
								onClick: () => setMonth(m),
								className: cn("flex h-11 min-w-14 shrink-0 flex-col items-center justify-center rounded-lg px-3 text-xs font-medium transition-[background-color,color] duration-150 ease-out", active ? "bg-ink text-primary-foreground" : "text-muted-foreground hover:bg-surface hover:text-ink"),
								children: [formatMonthShort(m), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: cn("mt-0.5 size-1 rounded-full", hasData ? active ? "bg-primary-foreground" : "bg-sage" : "bg-transparent"),
									"aria-hidden": true
								})]
							}, m);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "secondary",
						size: "sm",
						className: "shrink-0",
						onClick: () => addMonth(shiftMonth(oldest, -1)),
						children: "Earlier"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "secondary",
						size: "sm",
						className: "shrink-0",
						onClick: () => addMonth(shiftMonth(newest, 1)),
						children: "Later"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
				open: confirmRemove,
				onOpenChange: setConfirmRemove,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogTitle, { children: [
					"Remove ",
					formatMonthLabel(month),
					"?"
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogDescription, { children: "This deletes the month and every entry in it. Other months stay." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Keep month" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
					className: "bg-brick text-primary-foreground hover:bg-brick/90",
					onClick: removeCurrent,
					children: "Remove month"
				})] })] })
			})
		]
	});
}
function Money({ cents, signed = false, className, fractionClassName }) {
	const currency = usePreferences((s) => s.currency);
	const money = CURRENCIES[currency];
	const negative = cents < 0;
	const abs = Math.abs(cents);
	const major = Math.floor(abs / 100);
	const rest = abs % 100;
	const prefix = signed ? negative ? "−" : "+" : negative ? "−" : "";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: cn("tabular-nums", className),
		children: [
			prefix,
			money.symbol,
			major.toLocaleString(money.locale),
			rest > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: cn("tracking-tight", fractionClassName),
				children: [".", String(rest).padStart(2, "0")]
			}) : null
		]
	});
}
function RemainingCard({ incomeCents, expenseCents, remainingCents, month }) {
	const currency = usePreferences((s) => s.currency);
	const overspent = remainingCents < 0;
	const max = Math.max(incomeCents, expenseCents, 1);
	const spentPct = Math.min(100, expenseCents / max * 100);
	const incomePct = Math.min(100, incomeCents / max * 100);
	const period = month === currentMonth() ? "this month" : formatMonthLabel(month);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rounded-card bg-surface p-5 shadow-[var(--shadow-border)] sm:p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-medium tracking-[0.16em] text-muted-foreground uppercase",
				children: overspent ? "Overspent" : "Remaining"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: cn("mt-2 font-display text-5xl leading-none font-medium tracking-tight sm:text-6xl", overspent ? "text-brick" : "text-ink"),
				"aria-live": "polite",
				"aria-atomic": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, {
					cents: remainingCents,
					fractionClassName: "text-[0.42em] text-muted-foreground"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 max-w-xl text-sm text-muted-foreground",
				children: incomeCents === 0 && expenseCents === 0 ? `Add income and expenses to see what’s left ${period}.` : `Brought in ${formatMoney(incomeCents, currency)} and spent ${formatMoney(expenseCents, currency)}.`
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlowRow, {
					label: "Income",
					cents: incomeCents,
					width: incomePct,
					barClass: "bg-sage",
					trackClass: "bg-sage-soft",
					valueClass: "text-sage"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlowRow, {
					label: "Spent",
					cents: expenseCents,
					width: spentPct,
					barClass: overspent ? "bg-brick" : "bg-ink",
					trackClass: overspent ? "bg-brick-soft" : "bg-surface-2",
					valueClass: overspent ? "text-brick" : "text-ink"
				})]
			})
		]
	});
}
function FlowRow({ label, cents, width, barClass, trackClass, valueClass }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-1.5 flex items-baseline justify-between gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-xs font-medium tracking-wide text-muted-foreground uppercase",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, {
			cents,
			className: cn("text-sm font-medium", valueClass)
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("h-2 overflow-hidden rounded-full", trackClass),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: cn("h-full rounded-full transition-[width] duration-200 ease-[var(--ease-smooth-out)]", barClass),
			style: { width: `${width}%` }
		})
	})] });
}
function SavingsCard({ remainingCents, goalCents, onEdit }) {
	const month = useBudgetStore((s) => s.month);
	const currency = usePreferences((s) => s.currency);
	const period = month === currentMonth() ? "this month" : formatMonthLabel(month);
	const progress = goalCents <= 0 ? 0 : Math.max(0, Math.min(100, remainingCents / goalCents * 100));
	const onTrack = remainingCents >= goalCents && goalCents > 0;
	const gap = goalCents - remainingCents;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "flex h-full flex-col rounded-card bg-surface p-5 shadow-[var(--shadow-border)] sm:p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium tracking-[0.16em] text-muted-foreground uppercase",
					children: "Savings goal"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 font-display text-3xl leading-none font-medium tracking-tight text-ink",
					children: goalCents > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, {
						cents: goalCents,
						fractionClassName: "text-[0.5em] text-muted-foreground"
					}) : "Not set"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					size: "icon-sm",
					onClick: onEdit,
					"aria-label": "Edit savings goal",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "size-4" })
				})]
			}),
			goalCents <= 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-4 text-sm text-muted-foreground",
				children: [
					"Set a target for ",
					period,
					" to track how much of your remaining balance you plan to keep."
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 h-2.5 overflow-hidden rounded-full bg-surface-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: cn("h-full rounded-full transition-[width] duration-200 ease-[var(--ease-smooth-out)]", onTrack ? "bg-sage" : "bg-ink"),
					style: { width: `${progress}%` }
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 flex items-baseline justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: onTrack ? `${formatMoney(remainingCents - goalCents, currency)} past the goal` : `${formatMoney(Math.max(gap, 0), currency)} to go`
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: cn("text-sm font-medium tabular-nums", onTrack ? "text-sage" : "text-ink"),
					children: [Math.round(progress), "%"]
				})]
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-auto pt-6 text-xs leading-relaxed text-faint",
				children: "Each month has its own goal. Progress is remaining balance — income minus spending."
			})
		]
	});
}
function CategoryChart({ slices, totalCents }) {
	const currency = usePreferences((s) => s.currency);
	const [mounted, setMounted] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => setMounted(true), []);
	const data = slices.map((s) => ({
		name: s.name,
		value: s.amountCents,
		percent: s.percent
	}));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rounded-card bg-surface p-5 shadow-[var(--shadow-border)] sm:p-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-baseline justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-xl font-medium tracking-tight text-ink",
				children: "Spending"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted-foreground tabular-nums",
				children: formatMoney(totalCents, currency)
			})]
		}), slices.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-8 text-sm text-muted-foreground",
			children: "No expenses this month. Add a purchase to see the breakdown."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 flex flex-col gap-6 sm:flex-row sm:items-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mx-auto size-44 shrink-0 sm:mx-0",
				children: mounted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
					width: "100%",
					height: "100%",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PieChart, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pie, {
						data,
						dataKey: "value",
						nameKey: "name",
						innerRadius: 48,
						outerRadius: 72,
						paddingAngle: 1.5,
						stroke: "none",
						children: data.map((entry, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { fill: CHART_COLORS[i % CHART_COLORS.length] }, entry.name))
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
						content: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartTooltip, {}),
						wrapperStyle: { outline: "none" }
					})] })
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "size-full" })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "min-w-0 flex-1 space-y-3",
				children: slices.map((slice, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-baseline justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex min-w-0 items-center gap-2 text-sm text-ink",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "size-2 shrink-0 rounded-full",
							style: { background: CHART_COLORS[i % CHART_COLORS.length] },
							"aria-hidden": true
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "truncate",
							children: slice.name
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, {
						cents: slice.amountCents,
						className: "text-sm font-medium text-ink"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-1.5 h-1.5 overflow-hidden rounded-full bg-surface-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-full rounded-full bg-ink/70",
						style: {
							width: `${slice.percent}%`,
							background: CHART_COLORS[i % CHART_COLORS.length]
						}
					})
				})] }, slice.id))
			})]
		})]
	});
}
function ChartTooltip({ active, payload }) {
	const currency = usePreferences((s) => s.currency);
	if (!active || !payload?.[0]) return null;
	const item = payload[0].payload;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-lg bg-ink px-3 py-2 text-primary-foreground shadow-[var(--shadow-border)]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs text-primary-foreground/70",
			children: item.name
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "text-sm font-medium tabular-nums",
			children: [formatMoney(item.value, currency), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "ml-1.5 text-xs font-normal text-primary-foreground/70",
				children: [Math.round(item.percent), "%"]
			})]
		})]
	});
}
function Input({ className, type, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
		type,
		"data-slot": "input",
		className: cn("h-11 w-full min-w-0 rounded-lg bg-surface px-3 text-sm text-ink shadow-[var(--shadow-border)] outline-none transition-[box-shadow] duration-150 ease-out placeholder:text-faint file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:ring-2 focus-visible:ring-ink/20 disabled:cursor-not-allowed disabled:opacity-50", className),
		...props
	});
}
function rupees(cents) {
	return (cents / 100).toFixed(2);
}
function transactionsToJson(transactions, month, savingsGoalCents, extra = [], currency = "INR") {
	return `${JSON.stringify({
		app: "Tally",
		currency,
		month,
		...savingsGoalCents > 0 ? { savingsGoalInr: Number(rupees(savingsGoalCents)) } : {},
		categories: extra.map((c) => ({
			name: c.name,
			type: c.type
		})),
		transactions: transactions.map((tx) => ({
			date: isMonthOnly(tx) ? tx.date.slice(0, 7) : tx.date,
			monthOnly: isMonthOnly(tx) || void 0,
			type: tx.type,
			category: categoryName(tx.categoryId, extra),
			note: tx.note,
			amountInr: Number(rupees(tx.amountCents))
		}))
	}, null, 2)}\n`;
}
function ledgerToJson(transactions, savingsGoalsByMonth, month, extra = [], currency = "INR") {
	const sorted = [...transactions].sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : 0);
	const goals = {};
	for (const [key, cents] of Object.entries(savingsGoalsByMonth)) if (cents > 0) goals[key] = Number(rupees(cents));
	return `${JSON.stringify({
		app: "Tally",
		kind: "ledger",
		currency,
		savedAt: (/* @__PURE__ */ new Date()).toISOString(),
		month,
		savingsGoalsInr: goals,
		categories: extra.map((c) => ({
			name: c.name,
			type: c.type
		})),
		transactions: sorted.map((tx) => ({
			date: isMonthOnly(tx) ? tx.date.slice(0, 7) : tx.date,
			monthOnly: isMonthOnly(tx) || void 0,
			type: tx.type,
			category: categoryName(tx.categoryId, extra),
			note: tx.note,
			amountInr: Number(rupees(tx.amountCents))
		}))
	}, null, 2)}\n`;
}
function downloadText(filename, text, mime) {
	const blob = new Blob([text], { type: mime });
	const url = URL.createObjectURL(blob);
	const link = document.createElement("a");
	link.href = url;
	link.download = filename;
	link.rel = "noopener";
	document.body.appendChild(link);
	link.click();
	link.remove();
	URL.revokeObjectURL(url);
}
var DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
function categoryId(name, type, extra = []) {
	const needle = name.trim().toLowerCase();
	const match = [...CATEGORIES, ...extra].find((c) => c.type === type && (c.name.toLowerCase() === needle || c.id === needle));
	if (match) return match.id;
	return type === "income" ? "other-income" : "other-expense";
}
function asType(value) {
	const type = value.trim().toLowerCase();
	if (type === "income" || type === "expense") return type;
	throw new Error(`Unknown type “${value}”. Use income or expense.`);
}
function asCents(value) {
	const raw = String(value ?? "").replace(/[₹,\s]/g, "").trim();
	const n = Number(raw);
	if (!Number.isFinite(n) || n <= 0) throw new Error("Each amount must be a number greater than zero.");
	return Math.round(n * 100);
}
function asDate(value) {
	const date = String(value ?? "").trim();
	if (/^\d{4}-\d{2}$/.test(date)) return date;
	if (!DATE_RE.test(date)) throw new Error("Each row needs a date like 2026-09-01, or a month like 2026-09.");
	const [year, month, day] = date.split("-").map(Number);
	const check = new Date(year, month - 1, day);
	if (check.getFullYear() !== year || check.getMonth() !== month - 1 || check.getDate() !== day) throw new Error(`“${date}” is not a real date.`);
	return date;
}
function draftFrom(row) {
	const type = asType(String(row.type ?? ""));
	const date = asDate(row.date);
	return {
		type,
		date,
		monthOnly: row.monthOnly === true || date.length === 7 || void 0,
		categoryId: categoryId(String(row.category ?? ""), type, row.extra),
		note: String(row.note ?? "").trim().slice(0, 80),
		amountCents: asCents(row.amount)
	};
}
function groupMonths(drafts, goal) {
	if (drafts.length === 0) throw new Error("That file has no transactions.");
	const byMonth = /* @__PURE__ */ new Map();
	for (const draft of drafts) {
		const month = monthFromDate(draft.date);
		const list = byMonth.get(month) ?? [];
		list.push(draft);
		byMonth.set(month, list);
	}
	return [...byMonth.entries()].sort((a, b) => a[0] < b[0] ? 1 : -1).map(([month, transactions]) => ({
		month,
		transactions,
		savingsGoalCents: goal && goal.month === month ? goal.cents : null
	}));
}
function parseJson(text) {
	let data;
	try {
		data = JSON.parse(text);
	} catch {
		throw new Error("That JSON file could not be read.");
	}
	const body = Array.isArray(data) ? { transactions: data } : data;
	if (!body || typeof body !== "object") throw new Error("That JSON file could not be read.");
	const record = body;
	if (record.kind === "ledger") throw new Error("This file is a full backup. Use Load all.");
	const rows = record.transactions;
	if (!Array.isArray(rows)) throw new Error("JSON needs a transactions list.");
	const customCategories = categoriesFrom(record.categories);
	const declared = typeof record.month === "string" ? record.month.trim() : "";
	let goal = null;
	const goalRaw = record.savingsGoalInr ?? record.savings_goal_inr;
	if (goalRaw != null && goalRaw !== "" && Number(String(goalRaw).replace(/[₹,\s]/g, "")) > 0 && /^\d{4}-\d{2}$/.test(declared)) goal = {
		month: declared,
		cents: asCents(goalRaw)
	};
	if (rows.length === 0) {
		if (!/^\d{4}-\d{2}$/.test(declared)) throw new Error("That file has no transactions.");
		return [{
			month: declared,
			transactions: [],
			savingsGoalCents: goal?.cents ?? null,
			customCategories
		}];
	}
	const drafts = rows.map((row, index) => {
		if (!row || typeof row !== "object") throw new Error(`Transaction ${index + 1} is not valid.`);
		const item = row;
		try {
			return draftFrom({
				date: item.date,
				type: item.type,
				category: item.category ?? item.categoryId,
				note: item.note,
				amount: item.amountInr ?? item.amount_inr ?? item.amount,
				monthOnly: item.monthOnly,
				extra: customCategories
			});
		} catch (err) {
			const message = err instanceof Error ? err.message : "Invalid transaction.";
			throw new Error(`Transaction ${index + 1}: ${message}`);
		}
	});
	if (!goal) {
		const fallbackMonth = /^\d{4}-\d{2}$/.test(declared) ? declared : monthFromDate(drafts[0]?.date ?? "");
		if (goalRaw != null && goalRaw !== "" && Number(String(goalRaw).replace(/[₹,\s]/g, "")) > 0 && /^\d{4}-\d{2}$/.test(fallbackMonth)) goal = {
			month: fallbackMonth,
			cents: asCents(goalRaw)
		};
	}
	return groupMonths(drafts, goal).map((pack) => ({
		...pack,
		customCategories
	}));
}
function parseLedgerFile(text) {
	const trimmed = text.replace(/^\uFEFF/, "").trim();
	let data;
	try {
		data = JSON.parse(trimmed);
	} catch {
		throw new Error("That JSON file could not be read.");
	}
	if (!data || typeof data !== "object" || Array.isArray(data)) throw new Error("A full backup is the JSON file from Save all.");
	const record = data;
	if (record.kind !== "ledger") throw new Error("This is not a full backup. Use Upload for one month, or Save all to make a full file.");
	const rows = record.transactions;
	if (!Array.isArray(rows)) throw new Error("The backup needs a transactions list.");
	const customCategories = categoriesFrom(record.categories);
	const transactions = rows.map((row, index) => {
		if (!row || typeof row !== "object") throw new Error(`Transaction ${index + 1} is not valid.`);
		const item = row;
		try {
			return draftFrom({
				date: item.date,
				type: item.type,
				category: item.category ?? item.categoryId,
				note: item.note,
				amount: item.amountInr ?? item.amount_inr ?? item.amount,
				monthOnly: item.monthOnly,
				extra: customCategories
			});
		} catch (err) {
			const message = err instanceof Error ? err.message : "Invalid transaction.";
			throw new Error(`Transaction ${index + 1}: ${message}`);
		}
	});
	const goalsRaw = record.savingsGoalsInr ?? record.savings_goals_inr;
	const savingsGoalsByMonth = {};
	if (goalsRaw != null) {
		if (typeof goalsRaw !== "object" || Array.isArray(goalsRaw)) throw new Error("Savings goals in the backup are not valid.");
		for (const [key, value] of Object.entries(goalsRaw)) {
			if (!/^\d{4}-\d{2}$/.test(key)) throw new Error(`“${key}” is not a month like 2026-09.`);
			if (value == null || value === "" || Number(value) === 0) continue;
			savingsGoalsByMonth[key] = asCents(value);
		}
	}
	const declared = typeof record.month === "string" ? record.month.trim() : "";
	return {
		transactions,
		savingsGoalsByMonth,
		customCategories,
		month: /^\d{4}-\d{2}$/.test(declared) ? declared : null
	};
}
function categoriesFrom(raw) {
	if (!Array.isArray(raw)) return [];
	const out = [];
	for (const item of raw) {
		if (!item || typeof item !== "object") continue;
		const row = item;
		const name = String(row.name ?? "").trim().slice(0, 32);
		const type = row.type === "income" || row.type === "expense" ? row.type : null;
		if (!name || !type) continue;
		if (CATEGORIES.some((c) => c.type === type && c.name.toLowerCase() === name.toLowerCase())) continue;
		const id = `custom-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "category"}`;
		if (out.some((c) => c.id === id)) continue;
		out.push({
			id,
			name,
			type
		});
	}
	return out;
}
function parseBudgetFile(text) {
	const trimmed = text.replace(/^\uFEFF/, "").trim();
	if (!trimmed) throw new Error("That file is empty.");
	if (trimmed.startsWith("{") || trimmed.startsWith("[")) return parseJson(trimmed);
	throw new Error("Upload a JSON file. CSV is no longer used.");
}
function monthTransactions(transactions, month) {
	return transactions.filter((t) => t.date.startsWith(month)).sort((a, b) => {
		const am = isMonthOnly(a);
		if (am !== isMonthOnly(b)) return am ? -1 : 1;
		if (a.date !== b.date) return a.date < b.date ? 1 : -1;
		return a.id < b.id ? 1 : -1;
	});
}
function sumType(transactions, type) {
	return transactions.filter((t) => t.type === type).reduce((sum, t) => sum + t.amountCents, 0);
}
function expenseBreakdown(transactions, extra = []) {
	const expenses = transactions.filter((t) => t.type === "expense");
	const total = expenses.reduce((sum, t) => sum + t.amountCents, 0);
	const byId = /* @__PURE__ */ new Map();
	for (const t of expenses) byId.set(t.categoryId, (byId.get(t.categoryId) ?? 0) + t.amountCents);
	return [...byId.entries()].map(([id, amountCents]) => ({
		id,
		name: categoryName(id, extra),
		amountCents,
		percent: total > 0 ? amountCents / total * 100 : 0
	})).sort((a, b) => b.amountCents - a.amountCents);
}
function groupByDate(transactions) {
	const groups = [];
	for (const t of transactions) {
		const key = isMonthOnly(t) ? t.date.slice(0, 7) : t.date;
		const last = groups[groups.length - 1];
		if (last && last.date === key) last.items.push(t);
		else groups.push({
			date: key,
			items: [t]
		});
	}
	return groups;
}
function TransactionList({ transactions, onEdit, onAdd }) {
	const month = useBudgetStore((s) => s.month);
	const currency = usePreferences((s) => s.currency);
	const customCategories = useBudgetStore((s) => s.customCategories);
	const goalCents = useBudgetStore((s) => s.savingsGoalsByMonth[s.month] ?? 0);
	const clearMonth = useBudgetStore((s) => s.clearMonth);
	const copyPreviousMonth = useBudgetStore((s) => s.copyPreviousMonth);
	const allTransactions = useBudgetStore((s) => s.transactions);
	const importMonths = useBudgetStore((s) => s.importMonths);
	const fileRef = (0, import_react.useRef)(null);
	const [confirmClear, setConfirmClear] = (0, import_react.useState)(false);
	const [confirmCopy, setConfirmCopy] = (0, import_react.useState)(false);
	const [pendingImport, setPendingImport] = (0, import_react.useState)(null);
	const [query, setQuery] = (0, import_react.useState)("");
	const [kind, setKind] = (0, import_react.useState)("all");
	const needle = query.trim().toLowerCase();
	const groups = groupByDate(transactions.filter((tx) => {
		if (kind !== "all" && tx.type !== kind) return false;
		if (!needle) return true;
		const name = categoryName(tx.categoryId, customCategories).toLowerCase();
		return tx.note.toLowerCase().includes(needle) || name.includes(needle);
	}));
	const count = transactions.length;
	const monthLabel = formatMonthLabel(month);
	const previousMonth = shiftMonth(month, -1);
	const previousCount = allTransactions.filter((tx) => tx.date.startsWith(previousMonth)).length;
	function sorted() {
		return [...transactions].sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : 0);
	}
	function saveJson() {
		downloadText(`tally-${month}.json`, transactionsToJson(sorted(), month, goalCents, customCategories, currency), "application/json");
		toast(`Saved ${monthLabel} as JSON`);
	}
	function handleCopy() {
		const copied = copyPreviousMonth();
		setConfirmCopy(false);
		toast(copied > 0 ? `Brought in ${copied} from ${formatMonthLabel(previousMonth)}` : "Nothing to copy");
	}
	function handleClear() {
		clearMonth(month);
		setConfirmClear(false);
		toast(`Cleared ${monthLabel}`);
	}
	function onFile(event) {
		const file = event.target.files?.[0];
		event.target.value = "";
		if (!file) return;
		const reader = new FileReader();
		reader.onload = () => {
			try {
				setPendingImport(parseBudgetFile(String(reader.result ?? "")));
			} catch (err) {
				toast(err instanceof Error ? err.message : "Could not read that file.");
			}
		};
		reader.readAsText(file);
	}
	function confirmImport() {
		if (!pendingImport) return;
		importMonths(pendingImport);
		const labels = pendingImport.map((pack) => formatMonthLabel(pack.month));
		setPendingImport(null);
		toast(labels.length === 1 ? `Loaded ${labels[0]}` : `Loaded ${labels.length} months`);
	}
	const importCount = pendingImport?.reduce((sum, pack) => sum + pack.transactions.length, 0) ?? 0;
	const importLabels = pendingImport?.map((pack) => formatMonthLabel(pack.month)) ?? [];
	const importGoal = pendingImport?.find((pack) => pack.savingsGoalCents != null);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rounded-card bg-surface p-5 shadow-[var(--shadow-border)] sm:p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-xl font-medium tracking-tight text-ink",
					children: "Activity"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-0.5 text-sm text-muted-foreground",
					children: [
						count,
						" ",
						count === 1 ? "entry" : "entries",
						" this month. JSON only — Save month and Upload change ",
						monthLabel,
						". Use Save all for every month."
					]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							ref: fileRef,
							type: "file",
							id: "month-file",
							accept: ".json,application/json",
							className: "sr-only",
							onChange: onFile
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							variant: "secondary",
							className: "h-11",
							onClick: () => fileRef.current?.click(),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "size-4" }), "Upload"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							variant: "secondary",
							className: "h-11",
							onClick: saveJson,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "size-4" }), "Save month"]
						}),
						previousCount > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							variant: "secondary",
							className: "h-11",
							onClick: () => setConfirmCopy(true),
							children: ["Bring in ", formatMonthLabel(previousMonth).split(" ")[0]]
						}) : null,
						count > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setConfirmClear(true),
							className: "inline-flex h-11 items-center rounded-lg px-3 text-sm font-medium text-brick transition-colors duration-150 ease-out hover:bg-brick-soft focus-visible:ring-2 focus-visible:ring-ink/20 focus-visible:outline-none",
							children: "Clear month"
						}) : null
					]
				})]
			}),
			count > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex flex-col gap-2 sm:flex-row sm:items-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					value: query,
					onChange: (e) => setQuery(e.target.value),
					placeholder: "Find a note or category",
					"aria-label": "Find a note or category",
					className: "sm:max-w-xs"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex gap-1",
					children: [
						["all", "All"],
						["expense", "Expenses"],
						["income", "Income"]
					].map(([value, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setKind(value),
						className: cn("h-11 rounded-lg px-3 text-sm font-medium", kind === value ? "bg-ink text-primary-foreground" : "text-muted-foreground hover:bg-bg"),
						children: label
					}, value))
				})]
			}) : null,
			groups.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: count === 0 ? "No activity in this month yet." : "Nothing matches that search."
				}), count === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onAdd,
					className: "mt-2 text-sm font-medium text-ink underline-offset-4 hover:underline",
					children: "Add a transaction"
				}) : null]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 divide-y divide-line",
				children: groups.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "py-3 first:pt-2 last:pb-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mb-1 text-xs font-medium tracking-wide text-muted-foreground uppercase",
						children: labelForDate(group.date)
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: group.items.map((tx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onEdit(tx),
						className: "flex min-h-11 w-full items-center gap-3 rounded-lg py-2 text-left transition-colors duration-150 ease-out hover:bg-bg focus-visible:ring-2 focus-visible:ring-ink/20 focus-visible:outline-none",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: cn("size-2 shrink-0 rounded-full", tx.type === "income" ? "bg-sage" : "bg-brick"),
								"aria-hidden": true
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block truncate text-sm font-medium text-ink",
									children: tx.note.trim() || categoryName(tx.categoryId, customCategories)
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block truncate text-xs text-muted-foreground",
									children: categoryName(tx.categoryId, customCategories)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, {
								cents: tx.type === "income" ? tx.amountCents : -tx.amountCents,
								signed: true,
								className: cn("text-sm font-medium", tx.type === "income" ? "text-sage" : "text-ink")
							})
						]
					}) }, tx.id)) })]
				}, group.date))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
				open: confirmCopy,
				onOpenChange: setConfirmCopy,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogTitle, { children: [
					"Bring in ",
					formatMonthLabel(previousMonth),
					"?"
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogDescription, { children: [
					previousCount,
					" ",
					previousCount === 1 ? "entry" : "entries",
					" will be copied into",
					" ",
					monthLabel,
					". What is already here stays."
				] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Cancel" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
					onClick: handleCopy,
					children: "Copy entries"
				})] })] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
				open: pendingImport != null,
				onOpenChange: (open) => !open && setPendingImport(null),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTitle, { children: importLabels.length === 1 ? `Load ${importLabels[0]}?` : "Load these months?" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogDescription, { children: [
					importCount,
					" ",
					importCount === 1 ? "entry" : "entries",
					" will replace what is already saved for ",
					importLabels.join(", ") || "that month",
					". Other months stay as they are.",
					importGoal?.savingsGoalCents ? ` The savings goal becomes ${formatMoney(importGoal.savingsGoalCents, currency)}.` : ""
				] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Cancel" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
					onClick: confirmImport,
					children: "Load entries"
				})] })] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
				open: confirmClear,
				onOpenChange: setConfirmClear,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogTitle, { children: [
					"Clear ",
					monthLabel,
					"?"
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogDescription, { children: [
					"This deletes all ",
					count,
					" ",
					count === 1 ? "entry" : "entries",
					" in ",
					monthLabel,
					". Other months stay as they are. This cannot be undone."
				] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Keep entries" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
					className: "bg-brick text-primary-foreground hover:bg-brick/90",
					onClick: handleClear,
					children: "Clear month"
				})] })] })
			})
		]
	});
}
function labelForDate(iso) {
	if (isMonthOnly({ date: iso })) return "Whole month";
	const date = parseISO(iso);
	if (isToday(date)) return "Today";
	if (isYesterday(date)) return "Yesterday";
	return format(date, "EEE, d MMM");
}
function Label({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Root, {
		"data-slot": "label",
		className: cn("text-xs font-medium tracking-wide text-muted-foreground", className),
		...props
	});
}
var lastCategory = {};
function TransactionDialog({ open, onOpenChange, transaction }) {
	const month = useBudgetStore((s) => s.month);
	const symbol = CURRENCIES[usePreferences((s) => s.currency)].symbol;
	const customCategories = useBudgetStore((s) => s.customCategories);
	const addTransaction = useBudgetStore((s) => s.addTransaction);
	const updateTransaction = useBudgetStore((s) => s.updateTransaction);
	const deleteTransaction = useBudgetStore((s) => s.deleteTransaction);
	const addCategory = useBudgetStore((s) => s.addCategory);
	const removeCategory = useBudgetStore((s) => s.removeCategory);
	const [type, setType] = (0, import_react.useState)("expense");
	const [amount, setAmount] = (0, import_react.useState)("");
	const [categoryId, setCategoryId] = (0, import_react.useState)(categoriesFor("expense")[0]?.id ?? "");
	const [newCategory, setNewCategory] = (0, import_react.useState)("");
	const [monthOnly, setMonthOnly] = (0, import_react.useState)(false);
	const [date, setDate] = (0, import_react.useState)(defaultDateForMonth(month));
	const [note, setNote] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)(null);
	const [confirmDelete, setConfirmDelete] = (0, import_react.useState)(false);
	const categories = (0, import_react.useMemo)(() => categoriesFor(type, customCategories), [type, customCategories]);
	const editing = Boolean(transaction);
	const selectedIsCustom = customCategories.some((c) => c.id === categoryId);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		if (transaction) {
			setType(transaction.type);
			setAmount(centsToInput(transaction.amountCents));
			setCategoryId(transaction.categoryId);
			setNewCategory("");
			setMonthOnly(isMonthOnly(transaction));
			setDate(isMonthOnly(transaction) ? defaultDateForMonth(monthFromDate(transaction.date)) : transaction.date);
			setNote(transaction.note);
		} else {
			const nextType = "expense";
			const options = categoriesFor(nextType, customCategories);
			const remembered = lastCategory[nextType];
			setType(nextType);
			setAmount("");
			setCategoryId(remembered && options.some((c) => c.id === remembered) ? remembered : options[0]?.id ?? "");
			setNewCategory("");
			setMonthOnly(false);
			setDate(defaultDateForMonth(month));
			setNote("");
		}
		setError(null);
		setConfirmDelete(false);
	}, [
		open,
		transaction,
		month
	]);
	function handleType(next) {
		setType(next);
		const options = categoriesFor(next, customCategories);
		if (!options.some((c) => c.id === categoryId)) setCategoryId(options[0]?.id ?? "");
	}
	function createCategory() {
		const id = addCategory(type, newCategory);
		if (!id) {
			setError("Name the new category.");
			return;
		}
		setCategoryId(id);
		setNewCategory("");
		setError(null);
		toast("Category added");
	}
	function handleSubmit(e) {
		e.preventDefault();
		const cents = parseAmount(amount);
		if (cents === null) {
			setError("Enter an amount greater than zero.");
			return;
		}
		if (!categoryId) {
			setError("Choose a category.");
			return;
		}
		if (!monthOnly && !date) {
			setError("Choose a date, or count it for the whole month.");
			return;
		}
		const draft = {
			type,
			amountCents: cents,
			categoryId,
			note: note.trim(),
			date: monthOnly ? month : date,
			monthOnly
		};
		lastCategory[type] = categoryId;
		if (transaction) {
			updateTransaction(transaction.id, draft);
			toast("Transaction updated");
		} else {
			addTransaction(draft);
			toast("Transaction added");
		}
		onOpenChange(false);
	}
	function handleDuplicate() {
		const cents = parseAmount(amount);
		if (cents === null || !categoryId || !monthOnly && !date) {
			setError("Fill in the entry before copying it.");
			return;
		}
		addTransaction({
			type,
			amountCents: cents,
			categoryId,
			note: note.trim(),
			date: monthOnly ? month : date,
			monthOnly
		});
		lastCategory[type] = categoryId;
		onOpenChange(false);
		toast("Copied as a new entry");
	}
	function handleDelete() {
		if (!transaction) return;
		const snapshot = {
			type: transaction.type,
			amountCents: transaction.amountCents,
			categoryId: transaction.categoryId,
			note: transaction.note,
			date: transaction.date,
			monthOnly: transaction.monthOnly
		};
		deleteTransaction(transaction.id);
		setConfirmDelete(false);
		onOpenChange(false);
		toast("Transaction deleted", { action: {
			label: "Undo",
			onClick: () => addTransaction(snapshot)
		} });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: editing ? "Edit transaction" : "Add transaction" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: editing ? "Update the amount, category, or date. Changing the date moves it to that month." : "Log an amount in any month. Leave the day off for a lump sum, like the month’s lunches." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: handleSubmit,
			className: "grid gap-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-1 rounded-xl bg-surface-2 p-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TypeButton, {
						active: type === "expense",
						onClick: () => handleType("expense"),
						children: "Expense"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TypeButton, {
						active: type === "income",
						onClick: () => handleType("income"),
						children: "Income"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "tx-amount",
						children: "Amount"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-sm text-faint",
							children: symbol
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							autoFocus: true,
							id: "tx-amount",
							inputMode: "decimal",
							autoComplete: "off",
							placeholder: "0",
							value: amount,
							onChange: (e) => setAmount(e.target.value),
							className: "pl-8 font-medium tabular-nums"
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-1.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "tx-category",
							children: "Category"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								id: "tx-category",
								value: categoryId,
								onChange: (e) => setCategoryId(e.target.value),
								className: "h-11 w-full appearance-none rounded-lg bg-surface px-3 pr-9 text-sm text-ink shadow-[var(--shadow-border)] outline-none focus-visible:ring-2 focus-visible:ring-ink/20",
								children: categories.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: c.id,
									children: c.name
								}, c.id))
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-faint" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								"aria-label": "New category name",
								maxLength: 32,
								placeholder: type === "income" ? "New income category" : "New expense category",
								value: newCategory,
								onChange: (e) => setNewCategory(e.target.value),
								onKeyDown: (e) => {
									if (e.key === "Enter") {
										e.preventDefault();
										createCategory();
									}
								}
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "button",
								variant: "secondary",
								onClick: createCategory,
								children: "Add"
							})]
						}),
						selectedIsCustom ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								removeCategory(categoryId);
								setCategoryId(categoriesFor(type, customCategories.filter((c) => c.id !== categoryId))[0]?.id ?? "");
							},
							className: "w-fit text-xs font-medium text-brick hover:underline",
							children: "Remove this category"
						}) : null
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "tx-date",
							children: "Date"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex min-h-11 items-center gap-2 text-sm text-ink",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "checkbox",
								checked: monthOnly,
								onChange: (e) => setMonthOnly(e.target.checked),
								className: "size-4 accent-ink"
							}), "Whole month"]
						})]
					}), monthOnly ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-muted-foreground",
						children: [
							"Counted in ",
							formatMonthLabel(month),
							", with no day."
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "tx-date",
						type: "date",
						value: date,
						onChange: (e) => setDate(e.target.value)
					}), date && monthFromDate(date) !== month ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-muted-foreground",
						children: [
							"Saves to ",
							formatMonthLabel(monthFromDate(date)),
							"."
						]
					}) : null] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "tx-note",
						children: "Note"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "tx-note",
						maxLength: 80,
						placeholder: "Optional",
						value: note,
						onChange: (e) => setNote(e.target.value)
					})]
				}),
				error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-brick",
					children: error
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col-reverse gap-2 pt-1 sm:flex-row sm:justify-between",
					children: [editing ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: "secondary",
							onClick: handleDuplicate,
							children: "Copy"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: "ghost",
							className: "text-brick hover:bg-brick-soft hover:text-brick",
							onClick: () => setConfirmDelete(true),
							children: "Delete"
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col-reverse gap-2 sm:flex-row",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: "secondary",
							onClick: () => onOpenChange(false),
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "submit",
							children: editing ? "Save changes" : "Add transaction"
						})]
					})]
				})
			]
		})] })
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
		open: confirmDelete,
		onOpenChange: setConfirmDelete,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTitle, { children: "Delete this transaction?" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogDescription, { children: "This removes it from your budget. Remaining balance and category totals will update." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Keep it" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
			className: "bg-brick text-primary-foreground hover:bg-brick/90",
			onClick: handleDelete,
			children: "Delete"
		})] })] })
	})] });
}
function TypeButton({ active, onClick, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick,
		className: cn("h-10 rounded-lg text-sm font-medium transition-[background-color,color,box-shadow] duration-150 ease-out", active ? "bg-surface text-ink shadow-[var(--shadow-border)]" : "text-muted-foreground hover:text-ink"),
		children
	});
}
function GoalDialog({ open, onOpenChange }) {
	const month = useBudgetStore((s) => s.month);
	const goal = useBudgetStore((s) => s.savingsGoalsByMonth[s.month] ?? 0);
	const setGoal = useBudgetStore((s) => s.setGoal);
	const symbol = CURRENCIES[usePreferences((s) => s.currency)].symbol;
	const [amount, setAmount] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		setAmount(goal > 0 ? centsToInput(goal) : "");
		setError(null);
	}, [open, goal]);
	function handleSubmit(e) {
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Savings goal" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogDescription, { children: [
			"How much of ",
			formatMonthLabel(month),
			"’s remaining balance do you want to keep?"
		] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: handleSubmit,
			className: "grid gap-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
						htmlFor: "goal-amount",
						children: [
							"Monthly target (",
							symbol,
							")"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-sm text-faint",
							children: symbol
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "goal-amount",
							inputMode: "decimal",
							autoComplete: "off",
							placeholder: "75000",
							value: amount,
							onChange: (e) => setAmount(e.target.value),
							className: "pl-8 font-medium tabular-nums"
						})]
					})]
				}),
				error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-brick",
					children: error
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						variant: "secondary",
						onClick: () => onOpenChange(false),
						children: "Cancel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						children: "Save goal"
					})]
				})
			]
		})] })
	});
}
function LedgerBackup() {
	const transactions = useBudgetStore((s) => s.transactions);
	const customCategories = useBudgetStore((s) => s.customCategories);
	const goals = useBudgetStore((s) => s.savingsGoalsByMonth);
	const month = useBudgetStore((s) => s.month);
	const replaceLedger = useBudgetStore((s) => s.replaceLedger);
	const currency = usePreferences((s) => s.currency);
	const fileRef = (0, import_react.useRef)(null);
	const [pending, setPending] = (0, import_react.useState)(null);
	function saveAll() {
		downloadText("tally-ledger.json", ledgerToJson(transactions, goals, month, customCategories, currency), "application/json");
		toast("Saved the full backup");
	}
	function onFile(event) {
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
	const pendingMonths = new Set((pending?.transactions ?? []).map((tx) => monthFromDate(tx.date)));
	if (pending) for (const key of Object.keys(pending.savingsGoalsByMonth)) pendingMonths.add(key);
	const pendingCount = pending?.transactions.length ?? 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mt-4 flex flex-col gap-3 rounded-card bg-surface px-4 py-3 shadow-[var(--shadow-border)] sm:flex-row sm:items-center sm:justify-between sm:px-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "max-w-2xl text-sm text-pretty text-muted-foreground",
				children: [
					"On your laptop, every month stays in this browser. It is not stored in the downloaded folder, and it does not travel with the project. ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-ink",
						children: "Save all"
					}),
					" ",
					"downloads one JSON of every entry and savings goal. ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-ink",
						children: "Load all"
					}),
					" ",
					"replaces whatever is already in this browser with that file."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex shrink-0 flex-wrap gap-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						ref: fileRef,
						type: "file",
						id: "ledger-file",
						accept: ".json,application/json",
						className: "sr-only",
						onChange: onFile
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "button",
						variant: "secondary",
						className: "h-11",
						onClick: saveAll,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Archive, { className: "size-4" }), "Save all"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "button",
						variant: "secondary",
						className: "h-11",
						onClick: () => fileRef.current?.click(),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "size-4" }), "Load all"]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
				open: pending != null,
				onOpenChange: (open) => !open && setPending(null),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTitle, { children: "Replace everything in this browser?" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogDescription, { children: [
					"The backup has ",
					pendingCount,
					" ",
					pendingCount === 1 ? "entry" : "entries",
					" across",
					" ",
					pendingMonths.size,
					" ",
					pendingMonths.size === 1 ? "month" : "months",
					pendingMonths.size > 0 ? `, including ${[...pendingMonths].sort().slice(0, 3).map((item) => formatMonthLabel(item)).join(", ")}` : "",
					". Loading it removes whatever is already saved here, including months that are not in the file."
				] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Cancel" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
					onClick: confirmLoad,
					children: "Load backup"
				})] })] })
			})
		]
	});
}
function Home() {
	const month = useBudgetStore((s) => s.month);
	const transactions = useBudgetStore((s) => s.transactions);
	const goals = useBudgetStore((s) => s.savingsGoalsByMonth);
	const customCategories = useBudgetStore((s) => s.customCategories);
	const goalCents = goals[month] ?? 0;
	const [editorOpen, setEditorOpen] = (0, import_react.useState)(false);
	const [editing, setEditing] = (0, import_react.useState)(null);
	const [goalOpen, setGoalOpen] = (0, import_react.useState)(false);
	const monthTx = (0, import_react.useMemo)(() => monthTransactions(transactions, month), [transactions, month]);
	const incomeCents = (0, import_react.useMemo)(() => sumType(monthTx, "income"), [monthTx]);
	const expenseCents = (0, import_react.useMemo)(() => sumType(monthTx, "expense"), [monthTx]);
	const remainingCents = incomeCents - expenseCents;
	const slices = (0, import_react.useMemo)(() => expenseBreakdown(monthTx, customCategories), [monthTx, customCategories]);
	function openCreate() {
		setEditing(null);
		setEditorOpen(true);
	}
	function openEdit(tx) {
		setEditing(tx);
		setEditorOpen(true);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto min-h-screen w-full max-w-6xl px-4 py-6 pb-16 sm:px-6 sm:py-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppHeader, { onAdd: openCreate }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LedgerBackup, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 grid gap-4 lg:grid-cols-12 lg:gap-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "lg:col-span-8",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RemainingCard, {
							incomeCents,
							expenseCents,
							remainingCents,
							month
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "lg:col-span-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SavingsCard, {
							remainingCents,
							goalCents,
							onEdit: () => setGoalOpen(true)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "lg:col-span-5",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryChart, {
							slices,
							totalCents: expenseCents
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "lg:col-span-7",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TransactionList, {
							transactions: monthTx,
							onEdit: openEdit,
							onAdd: openCreate
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TransactionDialog, {
				open: editorOpen,
				onOpenChange: setEditorOpen,
				transaction: editing
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GoalDialog, {
				open: goalOpen,
				onOpenChange: setGoalOpen
			})
		]
	});
}
//#endregion
export { Home as component };
