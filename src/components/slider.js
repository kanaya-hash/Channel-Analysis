// Slider input bound to the assumptions store

import { html } from "htm/react";
import { useAssumptions, setAssumption, resetAssumptions } from "../store.js";

/**
 * Slider for a numeric assumption.
 *
 * Props:
 * - keyName: store key (e.g., 'arpuMonthly')
 * - label: display label
 * - min, max, step
 * - format: function(value) => string (display formatter, default toString)
 * - hint: short description below
 * - unit: e.g., '$', '%', 'mo'
 */
export function Slider({ keyName, label, min, max, step = 1, format, hint, unit }) {
  const a = useAssumptions();
  const value = a[keyName];
  const display = format ? format(value) : (unit === '%' ? (value * 100).toFixed(1) + '%' : value);
  return html`
    <div className="py-3 border-b border-gray-100 last:border-0">
      <div className="flex items-baseline justify-between mb-1.5">
        <label className="text-sm font-medium text-gray-700">${label}</label>
        <span className="text-sm font-bold text-arul-700 tabular-nums">${display}</span>
      </div>
      <input
        type="range"
        min=${min}
        max=${max}
        step=${step}
        value=${value}
        onChange=${(e) => setAssumption(keyName, parseFloat(e.target.value))}
        className="w-full"
      />
      ${hint ? html`<div className="mt-1 text-xs text-gray-500">${hint}</div>` : null}
    </div>
  `;
}

export function NumberInput({ keyName, label, min, max, step = 1, hint, unit }) {
  const a = useAssumptions();
  const value = a[keyName];
  return html`
    <div className="py-3 border-b border-gray-100 last:border-0">
      <label className="block text-sm font-medium text-gray-700 mb-1.5">${label}</label>
      <div className="flex items-center gap-2">
        ${unit === '$' ? html`<span className="text-gray-500 text-sm">$</span>` : null}
        <input
          type="number"
          min=${min}
          max=${max}
          step=${step}
          value=${value}
          onChange=${(e) => setAssumption(keyName, parseFloat(e.target.value) || 0)}
          className="flex-1 px-3 py-1.5 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-arul-500 focus:border-arul-500 tabular-nums"
        />
        ${unit && unit !== '$' ? html`<span className="text-gray-500 text-sm">${unit}</span>` : null}
      </div>
      ${hint ? html`<div className="mt-1 text-xs text-gray-500">${hint}</div>` : null}
    </div>
  `;
}

export function ResetButton() {
  return html`
    <button
      onClick=${() => { if (confirm("Reset all assumptions to defaults?")) resetAssumptions(); }}
      className="px-3 py-1.5 text-xs font-medium text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
    >
      Reset to defaults
    </button>
  `;
}
