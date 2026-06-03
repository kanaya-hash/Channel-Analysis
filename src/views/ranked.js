// Ranked recommendations view

import { html } from "htm/react";
import { useAssumptions } from "../store.js";
import { ORGS, RECOMMENDATIONS } from "../data.js";
import { allMetrics, portfolioTotals, fmtCurrency, fmtNumber, fmtRatio } from "../calc.js";
import { Card, KpiTile, EngagementBadge, TierBadge, RecBadge, Section } from "../components/shared.js";

const TIER_ORDER = ['PURSUE', 'REACTIVATE', 'ENGAGE', 'MAINTAIN', 'DEPRIORITIZE', 'DECLINED'];

export function Ranked({ setView, setSelectedOrgId }) {
  const a = useAssumptions();
  const metrics = allMetrics(ORGS, a);
  const totals = portfolioTotals(metrics);

  // Group by recommendation tier
  const grouped = {};
  metrics.forEach(m => {
    const rec = RECOMMENDATIONS[m.org.id] || { tier: 'MAINTAIN', text: '—' };
    if (!grouped[rec.tier]) grouped[rec.tier] = [];
    grouped[rec.tier].push({ m, rec });
  });
  // Sort within each group by composite score
  Object.values(grouped).forEach(arr => arr.sort((x, y) => y.m.scores.total - x.m.scores.total));

  // Compute top-6 spend ceiling
  const sortedByProfit = [...metrics].sort((x, y) => y.profitContribution - x.profitContribution);
  const top6Profit = sortedByProfit.slice(0, 6).reduce((s, m) => s + m.profitContribution, 0);
  const top6Cost = sortedByProfit.slice(0, 6).reduce((s, m) => s + m.totalCost, 0);

  return html`
    <div>
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Ranked recommendations</h1>
        <p className="mt-1 text-sm text-gray-500">Per-org action with addressable spend ceiling.</p>
      </header>

      <!-- Spend ceiling -->
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-7">
        ${KpiTile({ label: "Portfolio 3-yr profit", value: fmtCurrency(totals.totalProfit, { compact: true }), hint: "All 24 orgs combined", accent: totals.totalProfit > 0 ? "green" : "rose" })}
        ${KpiTile({ label: "Top-6 profit", value: fmtCurrency(top6Profit, { compact: true }), hint: "By 3-yr profit", accent: "green" })}
        ${KpiTile({ label: "Top-6 cost", value: fmtCurrency(top6Cost, { compact: true }), hint: "Setup + 3yr ongoing", accent: "amber" })}
        ${KpiTile({ label: "Spend ceiling", value: fmtCurrency(top6Profit + top6Cost, { compact: true }), hint: "Max profitable annual spend", accent: "teal" })}
      </div>

      <!-- Tier groups -->
      ${TIER_ORDER.map(tier => {
        const items = grouped[tier] || [];
        if (items.length === 0) return null;
        const tierColor = {
          'PURSUE': 'border-green-300 bg-green-50/30',
          'REACTIVATE': 'border-amber-300 bg-amber-50/30',
          'MAINTAIN': 'border-blue-300 bg-blue-50/30',
          'ENGAGE': 'border-indigo-300 bg-indigo-50/30',
          'DEPRIORITIZE': 'border-gray-300 bg-gray-50/30',
          'DECLINED': 'border-rose-300 bg-rose-50/30',
        }[tier];
        return html`
          <section key=${tier} className="mb-7">
            <div className="flex items-center gap-3 mb-3">
              <${RecBadge} recTier=${tier} />
              <span className="text-sm text-gray-500">${items.length} org${items.length === 1 ? '' : 's'}</span>
            </div>
            <div className="space-y-2">
              ${items.map(({ m, rec }) => html`
                <div key=${m.org.id} className=${`bg-white rounded-lg border-l-4 ${tierColor} border-y border-r border-gray-200 p-4 hover:shadow-md transition-shadow cursor-pointer`}
                     onClick=${() => { setSelectedOrgId(m.org.id); setView('channel-detail'); }}>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        ${rec.emphasis ? html`<span className="inline-block px-1.5 py-0.5 bg-arul-700 text-white text-[10px] font-bold rounded">${rec.emphasis}</span>` : null}
                        <h3 className="font-semibold text-gray-900">${m.org.name}</h3>
                        <${TierBadge} tier=${m.tier} />
                        <${EngagementBadge} level=${m.org.engagement} />
                      </div>
                      <p className="text-sm text-gray-700">${rec.text}</p>
                      <p className="text-xs text-gray-500 mt-1">${m.org.status}</p>
                    </div>
                    <div className="text-right text-xs space-y-0.5 shrink-0">
                      <div><span className="text-gray-500">Score</span> <span className="font-semibold tabular-nums">${m.scores.total}</span></div>
                      <div><span className="text-gray-500">3yr patients</span> <span className="font-semibold tabular-nums">${fmtNumber(m.patientsCumulative)}</span></div>
                      <div><span className="text-gray-500">LTV/CAC</span> <span className="font-semibold tabular-nums ${m.ltvCacRatio >= 3 ? 'text-green-700' : ''}">${m.ltvCacRatio ? fmtRatio(m.ltvCacRatio) : '—'}</span></div>
                      <div><span className="text-gray-500">3yr profit</span> <span className="font-semibold tabular-nums ${m.profitContribution > 0 ? 'text-gray-900' : 'text-rose-700'}">${fmtCurrency(m.profitContribution, { compact: true })}</span></div>
                    </div>
                  </div>
                </div>
              `)}
            </div>
          </section>
        `;
      })}
    </div>
  `;
}
