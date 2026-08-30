import { Badge, Button, Card, Input } from "@bankng/ui";
import type { ReactNode } from "react";

export function AdminPage({
  badge,
  title,
  description,
  feedback,
  children,
}: {
  badge: string;
  title: string;
  description: string;
  feedback?: {
    tone: "success" | "warning" | "danger" | "neutral";
    title: string;
    description: string;
  } | null;
  children: ReactNode;
}) {
  return (
    <main className="min-h-screen bg-[var(--bankng-background)] text-[var(--bankng-text-primary)]">
      <section className="mx-auto flex max-w-7xl flex-col gap-6 p-6 lg:p-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-emerald-500/15 pb-6">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-black uppercase tracking-wider text-emerald-800 border border-emerald-300/40 mb-2">
              <span>🛡️</span>
              <span>{badge}</span>
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">{title}</h1>
            <p className="mt-1 text-sm text-slate-500 max-w-3xl font-medium">{description}</p>
          </div>
        </div>

        {feedback ? (
          <div
            className={`rounded-2xl border p-4 shadow-xs text-sm font-semibold transition-all ${
              feedback.tone === "success"
                ? "border-emerald-300 bg-emerald-50 text-emerald-900"
                : feedback.tone === "warning"
                ? "border-amber-300 bg-amber-50 text-amber-900"
                : feedback.tone === "danger"
                ? "border-rose-300 bg-rose-50 text-rose-900"
                : "border-slate-200 bg-white text-slate-800"
            }`}
            data-feedback-tone={feedback.tone}
          >
            <div className="font-bold">{feedback.title}</div>
            <div className="mt-0.5 text-xs opacity-90">{feedback.description}</div>
          </div>
        ) : null}

        {children}
      </section>
    </main>
  );
}

export function SectionCard({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-4">
      <div>
        <h2 className="text-lg font-black text-slate-900 tracking-tight">{title}</h2>
        {description ? (
          <p className="mt-0.5 text-xs text-slate-500 font-medium">{description}</p>
        ) : null}
      </div>
      <div className="grid gap-4">{children}</div>
    </div>
  );
}

export function FieldGrid({ children }: { children: ReactNode }) {
  return <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{children}</div>;
}

export function TextAreaField({
  label,
  name,
  defaultValue,
  rows = 4,
}: {
  label: string;
  name: string;
  defaultValue?: string | null;
  rows?: number;
}) {
  return (
    <label className="grid gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600">
      <span>{label}</span>
      <textarea
        className="min-h-24 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-normal text-slate-900 outline-none transition-all focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
        defaultValue={defaultValue ?? ""}
        name={name}
        rows={rows}
      />
    </label>
  );
}

export function SelectField({
  label,
  name,
  defaultValue,
  options,
}: {
  label: string;
  name: string;
  defaultValue?: string;
  options: Array<{ label: string; value: string }>;
}) {
  return (
    <label className="grid gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600">
      <span>{label}</span>
      <select
        className="min-h-11 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-900 outline-none transition-all focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 cursor-pointer"
        defaultValue={defaultValue}
        name={name}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export function CheckboxField({
  label,
  name,
  defaultChecked,
}: {
  label: string;
  name: string;
  defaultChecked?: boolean;
}) {
  return (
    <label className="inline-flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs font-bold text-slate-700 cursor-pointer hover:bg-slate-50 transition-colors">
      <input
        defaultChecked={defaultChecked}
        name={name}
        type="checkbox"
        className="h-4 w-4 rounded text-emerald-600 focus:ring-emerald-500 accent-emerald-600 cursor-pointer"
      />
      <span>{label}</span>
    </label>
  );
}

export function FormActions({
  primaryLabel,
  secondary,
}: {
  primaryLabel: string;
  secondary?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-center gap-3 pt-2">
      <button
        type="submit"
        className="rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-5 py-2.5 text-xs font-black text-white shadow-md shadow-emerald-600/20 hover:from-emerald-700 hover:to-teal-700 active:scale-95 transition-all cursor-pointer"
      >
        {primaryLabel}
      </button>
      {secondary}
    </div>
  );
}

export function DataTable({
  headers,
  rows,
}: {
  headers: string[];
  rows: ReactNode;
}) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-emerald-500/20 bg-white shadow-sm custom-scrollbar">
      <table className="min-w-full border-collapse text-left text-sm">
        <thead className="bg-slate-50/80 text-xs font-black uppercase tracking-wider text-slate-500 border-b border-slate-200">
          <tr>
            {headers.map((header) => (
              <th key={header} className="px-4 py-3.5">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">{rows}</tbody>
      </table>
    </div>
  );
}

export function TableCell({ children }: { children: ReactNode }) {
  return <td className="px-4 py-3.5 align-top text-xs md:text-sm">{children}</td>;
}

export function SummaryTile({
  label,
  value,
  hint,
}: {
  label: string;
  value: string | number;
  hint: string;
}) {
  return (
    <div className="glass-panel rounded-2xl p-6 transition-all hover:scale-[1.02] hover:border-emerald-500/40">
      <div className="text-xs font-bold uppercase tracking-wider text-slate-400">{label}</div>
      <p className="mt-2 text-3xl font-black text-slate-900 tracking-tight">{value}</p>
      <p className="mt-1 text-xs text-slate-500 font-medium">{hint}</p>
    </div>
  );
}

export { Button, Input, Badge, Card };
