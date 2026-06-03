// Sensitivity analysis view — see how portfolio profit changes as you vary each assumption

import { html } from "htm/react";
import { useState } from "react";
import { useAssumptions } from "../store.js";
import { ORGS, DEFAULT_ASSUMPTIONS } from "../data.js";
import { sensitivityFor, fmtCurrency, fmtNumber, fmtRatio } from "../calc.js";
import { Card, KpiTile, Section } from "../components/shared.js";
import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, ReferenceLine, Legend
} from "recharts";

const VARS = [
  { key: 'arpuMonthly', label: 'Monthly ARPU', min: 10, max: 80, steps: 10, formatX: (v) => `$${v}` },
  { key: 'lifetimeMonths', label: 'Customer lifetime', min: 6, max: 48, steps: 10, formatX: (v) => `${v}mo` },
  { key: 'grossMarginPct', label: 'Gross margin', min: 0.30, max: 0.85, steps: 10, formatX: (v) => `${(v * 100).toFixed(0)}%` },
  { key: 'referralRateStrong', label: 'Strong-fit referral rate', min: 0.05, max: 0.40, steps: 10, formatX: (v) => `${(v * 100).toFixed(0)}%` },
  { key: 'referralRateStandard', label: 'Standard-fit referral rate', min: 0.02, max: 0.25, steps: 10, formatX: (v) => `${(v * 100).toFixed(0)}%` },
  { key: 'conversionRateBase', label: 'Base conversion', min: 0.01, max: 0.25, steps: 10, formatX: (v) => `${(v * 100).toFixed(0)}%` },
  { key: 'conversionRateBest', label: 'Best-case conversion', min: 0.05, max: 0.40, steps: 10, formatX: (v) => `${(v * 100).toFixed(0)}%` },
];

export function Sensitivity() {
  const a = useAssumptions();
  const [selectedVar, setSelectedVar] = useState('arpuMonthly');

  const v = VARS.find(x => x.key === selectedVar);
  const values = [];
  const step = (v.max - v.min) / v.steps;
  for (let i = 0; i <= v.steps; i++) {
    values.push(v.min + step * i);
  }
  const data = sensitivityFor(ORGS, a, selectedVar, values).map(d => ({
    x: v.formatX(d.value),
    rawX: d.value,
    profit: Math.round(d.profit),
    patients: d.patients,
    revenue: Math.round(d.revenue),
  }));

  // Current value index for reference line
  const currentVal = a[selectedVar];

  // Tornado data — sensitivity of profit to ±20% on each var
  const tornado = VARS.map(vv => {
    const base = a[vv.key];
    const lo = Math.max(vv.min, base * 0.8);
    const hi = Math.min(vv.max, base * 1.2);
    const [lowMet] = sensitivityFor(ORGS, a, vv.key, [lo]);
    const [hiMet] = sensitivityFor(ORGS, a, vv.key, [hi]);
    const [baseMet] = sensitivityFor(ORGS, a, vv.key, [base]);
    return {
      label: vv.label,
      low: lowMet.profit - baseMet.profit,
      high: hiMet.profit - baseMet.profit,
      range: Math.max(Math.abs(hiMet.profit - baseMet.profit), Math.abs(lowMet.profit - baseMet.profit)),
    };
  }).sort((a, b) => b.range - a.range);

  return html`
    <div>
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Sensitivity analysis</h1>
        <p className="mt-1 text-sm text-gray-500">How portfolio profit changes when you flex a single input.</p>
      </header>

      <!-- Variable selector -->
      <div className="flex flex-wrap gap-2 mb-5">
        ${VARS.map(vv => html`
          <button
            key=${vv.key}
            onClick=${() => setSelectedVar(vv.key)}
            className=${`px-3 py-1.5 text-sm rounded-md border transition-colors ${
              selectedVar === vv.key
                ? 'bg-arul-700 text-white border-arul-700'
                : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
            }`}
          >
            ${vv.label}
          </button>
        `)}
      </div>

      ${Section({
        title: `Profit / patients / revenue vs ${v.label}`,
        subtitle: `Solid line = current value (${v.formatX(currentVal)})`,
        children: html`
          ${Card({
            children: html`
              <div style=${{ width: '100%', height: 360 }}>
                <${ResponsiveContainer}>
                  <${LineChart} data=${data} margin=${{ top: 10, right: 16, bottom: 10, left: 10 }}>
                    <${CartesianGrid} strokeDasharray="3 3" stroke="#E5E7EB" />
                    <${XAxis} dataKey="x" tick=${{ fontSize: 11 }} />
                    <${YAxis} yAxisId="left" tickFormatter=${(v) => fmtCurrency(v, { compact: true })} tick=${{ fontSize: 11 }} />
                    <${YAxis} yAxisId="right" orientation="right" tickFormatter=${fmtNumber} tick=${{ fontSize: 11 }} />
                    <${Tooltip} formatter=${(v, n) => n === 'patients' ? fmtNumber(v) : fmtCurrency(v)} />
                    <${Legend} wrapperStyle=${{ fontSize: 11 }} />
                    <${Line} yAxisId="left" type="monotone" dataKey="profit" stroke="#FF6B35" strokeWidth=${2.5} name="3-yr profit" dot=${{ r: 3 }} />
                    <${Line} yAxisId="left" type="monotone" dataKey="revenue" stroke="#185958" strokeWidth=${2} name="3-yr revenue" dot=${{ r: 3 }} />
                    <${Line} yAxisId="right" type="monotone" dataKey="patients" stroke="#9333EA" strokeWidth=${2} name="3-yr patients" dot=${{ r: 3 }} strokeDasharray="3 3" />
                    <${ReferenceLine} x=${v.formatX(currentVal)} yAxisId="left" stroke="#374151" strokeDasharray="3 3" label=${{ value: "current", fontSize: 10, fill: '#374151', position: 'insideTopRight' }} />
                  </${LineChart}>
                </${ResponsiveContainer}>
              </div>
            `
          })}
        `
      })}

      ${Section({
        title: "Tornado — what moves profit the most?",
        subtitle: "Impact on 3-yr portfolio profit from ±20% change in each input",
        children: html`
          ${Card({
            children: html`
              <div className="space-y-2.5">
                ${tornado.map(t => {
                  const maxAbs = tornado[0].range;
                  const lowPct = (Math.abs(t.low) / maxAbs) * 50;
                  const highPct = (Math.abs(t.high) / maxAbs) * 50;
                  return html`
                    <div key=${t.label} className="grid grid-cols-12 items-center gap-2 text-xs">
                      <div className="col-span-3 text-right text-gray-700 font-medium">${t.label}</div>
                      <div className="col-span-7 relative h-7 flex items-center">
                        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gray-300"></div>
                        <div className="absolute h-5 flex items-center justify-end pr-2 rounded-l text-white tabular-nums"
                             style=${{
                               background: '#EF5350',
                               right: '50%',
                               width: `${lowPct}%`,
                             }}>
                          ${fmtCurrency(t.low, { compact: true })}
                        </div>
                        <div className="absolute h-5 flex items-center justify-start pl-2 rounded-r text-white tabular-nums"
                             style=${{
                               background: '#185958',
                               left: '50%',
                               width: `${highPct}%`,
                             }}>
                          +${fmtCurrency(t.high, { compact: true })}
                        </div>
                      </div>
                      <div className="col-span-2 text-right text-gray-500 tabular-nums">${fmtCurrency(t.range, { compact: true })}</div>
                    </div>
                  `;
                })}
              </div>
              <div className="mt-4 pt-4 border-t border-gray-100 flex items-center gap-4 text-xs">
                <span className="inline-flex items-center gap-1.5"><span className="w-3 h-3 rounded inline-block" style=${{ background: '#EF5350' }}></span> -20%</span>
                <span className="inline-flex items-center gap-1.5"><span className="w-3 h-3 rounded inline-block" style=${{ background: '#185958' }}></span> +20%</span>
                <span className="text-gray-500 ml-auto">Tip: focus tuning on inputs at the top — they move the needle most.</span>
              </div>
            `
          })}
        `
      })}
    </div>
  `;
}
