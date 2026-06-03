// Shared UI components: Card, KPI tile, badges, etc.

import { html } from "htm/react";

export function Card({ children, className = "", padding = "p-6" }) {
  return html`
    <div className=${`bg-white rounded-xl border border-gray-200 shadow-sm card card-lift ${padding} ${className}`}>
      ${children}
    </div>
  `;
}

export function KpiTile({ label, value, hint, accent = "teal", trend = null }) {
  const accents = {
    teal: "border-arul-700 text-arul-700",
    green: "border-green-600 text-green-700",
    amber: "border-amber-500 text-amber-700",
    rose: "border-rose-500 text-rose-700",
    gray: "border-gray-400 text-gray-700",
  };
  return html`
    <div className="bg-white rounded-xl border-l-4 ${accents[accent]} border-y border-r border-gray-200 shadow-sm p-5 card card-lift">
      <div className="text-xs uppercase tracking-wide text-gray-500 font-medium">${label}</div>
      <div className="mt-1 text-2xl font-bold text-gray-900">${value}</div>
      ${hint ? html`<div className="mt-1 text-xs text-gray-500">${hint}</div>` : null}
      ${trend != null ? html`
        <div className="mt-2 inline-flex items-center text-xs ${trend > 0 ? 'text-green-700' : 'text-rose-700'}">
          ${trend > 0 ? '↑' : '↓'} ${Math.abs(trend).toFixed(1)}%
        </div>
      ` : null}
    </div>
  `;
}

export function EngagementBadge({ level }) {
  const labels = { 5: "Met", 4: "Replied+", 3: "Email active", 2: "Replied/declined", 1: "Cold" };
  return html`
    <span className=${`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium eng-${level}`}>
      ${labels[level] || "—"}
    </span>
  `;
}

export function TierBadge({ tier }) {
  if (!tier) return null;
  const cls = tier === "Tier 1" ? "tier-1" : tier === "Tier 2" ? "tier-2" : "tier-3";
  return html`
    <span className=${`inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold ${cls}`}>
      ${tier}
    </span>
  `;
}

export function FitBadge({ fit }) {
  const cls = fit === "Strong" ? "bg-green-100 text-green-800"
            : fit === "Standard" ? "bg-blue-100 text-blue-800"
            : "bg-gray-100 text-gray-600";
  return html`
    <span className=${`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${cls}`}>
      ${fit}
    </span>
  `;
}

export function RecBadge({ recTier }) {
  const styles = {
    'PURSUE':       "bg-green-100 text-green-800 ring-1 ring-green-200",
    'REACTIVATE':   "bg-amber-100 text-amber-800 ring-1 ring-amber-200",
    'MAINTAIN':     "bg-blue-100 text-blue-800 ring-1 ring-blue-200",
    'ENGAGE':       "bg-indigo-100 text-indigo-800 ring-1 ring-indigo-200",
    'DEPRIORITIZE': "bg-gray-100 text-gray-600 ring-1 ring-gray-200",
    'DECLINED':     "bg-rose-100 text-rose-800 ring-1 ring-rose-200",
  };
  return html`
    <span className=${`inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold ${styles[recTier] || 'bg-gray-100 text-gray-600'}`}>
      ${recTier}
    </span>
  `;
}

export function Section({ title, subtitle, action, children }) {
  return html`
    <section className="mb-8">
      <div className="flex items-end justify-between mb-3">
        <div>
          <h2 className="text-lg font-bold text-gray-900">${title}</h2>
          ${subtitle ? html`<p className="text-sm text-gray-500 mt-0.5">${subtitle}</p>` : null}
        </div>
        ${action || null}
      </div>
      ${children}
    </section>
  `;
}

export function Empty({ children }) {
  return html`<div className="text-center text-gray-500 py-12 text-sm">${children}</div>`;
}
