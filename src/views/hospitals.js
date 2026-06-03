// Hospitals view — grouped by parent health system, showing service-line channels

import { html } from "htm/react";
import { useAssumptions } from "../store.js";
import { ORGS, RECOMMENDATIONS, channelTypeOf } from "../data.js";
import { allMetrics, fmtCurrency, fmtNumber, fmtRatio } from "../calc.js";
import { Card, KpiTile, EngagementBadge, TierBadge, RecBadge, Section } from "../components/shared.js";

export function Hospitals({ setView, setSelectedOrgId }) {
  const a = useAssumptions();
  const metrics = allMetrics(ORGS, a);
  const hospitalMetrics = metrics.filter(m => channelTypeOf(m.org) === 'hospital');

  // Group by parentSystem
  const grouped = {};
  hospitalMetrics.forEach(m => {
    const sys = m.org.parentSystem || 'Other';
    if (!grouped[sys]) grouped[sys] = [];
    grouped[sys].push(m);
  });
  // Sort each group by composite score
  Object.values(grouped).forEach(arr => arr.sort((x, y) => y.scores.total - x.scores.total));

  // Totals
  const totalPatients = hospitalMetrics.reduce((s, m) => s + m.patientsCumulative, 0);
  const totalProfit = hospitalMetrics.reduce((s, m) => s + m.profitContribution, 0);
  const totalCost = hospitalMetrics.reduce((s, m) => s + m.totalCost, 0);
  const activeChannels = hospitalMetrics.filter(m => m.org.reach > 0).length;

  // Contract-type breakdown
  const contractTypes = hospitalMetrics.reduce((acc, m) => {
    const ct = m.org.contractType || 'unknown';
    acc[ct] = (acc[ct] || 0) + 1;
    return acc;
  }, {});

  return html`
    <div>
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Hospital channels</h1>
        <p className="mt-1 text-sm text-gray-500">${hospitalMetrics.length} service-line channels across ${Object.keys(grouped).length} health system(s). Grouped by parent system.</p>
      </header>

      <!-- KPI row -->
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-7">
        ${KpiTile({ label: "Hospital channels", value: hospitalMetrics.length, hint: `${activeChannels} active referral channels`, accent: "teal" })}
        ${KpiTile({ label: "3-yr hospital patients", value: fmtNumber(totalPatients, { compact: true }), accent: "green" })}
        ${KpiTile({ label: "3-yr hospital profit", value: fmtCurrency(totalProfit, { compact: true }), accent: totalProfit > 0 ? "green" : "rose" })}
        ${KpiTile({ label: "3-yr cost", value: fmtCurrency(totalCost, { compact: true }), hint: "Setup + ongoing", accent: "amber" })}
      </div>

      <!-- Contract type breakdown -->
      ${Section({
        title: "Contract type mix",
        children: html`
          ${Card({
            children: html`
              <div className="flex flex-wrap gap-3">
                ${Object.entries(contractTypes).map(([ct, count]) => html`
                  <div key=${ct} className="flex items-center gap-2 px-3 py-2 bg-gray-50 rounded-lg border border-gray-200">
                    <span className="text-xs font-semibold uppercase tracking-wide text-gray-600">${ct}</span>
                    <span className="text-sm font-bold text-arul-700 tabular-nums">${count}</span>
                  </div>
                `)}
              </div>
              <p className="mt-3 text-xs text-gray-500 leading-relaxed">
                ${`Pilot = scoping/active deployment. Referral = patient routing arrangement. Data-partnership = tech/EHR integration (not direct patient flow). Contract = signed commercial relationship.`}
              </p>
            `
          })}
        `
      })}

      <!-- Health systems -->
      ${Object.entries(grouped).map(([systemName, channels]) => html`
        <section key=${systemName} className="mb-8">
          <div className="flex items-baseline gap-3 mb-3">
            <h2 className="text-lg font-bold text-gray-900">${systemName}</h2>
            <span className="text-sm text-gray-500">${channels.length} service line${channels.length === 1 ? '' : 's'}</span>
          </div>

          <div className="space-y-3">
            ${channels.map(m => {
              const rec = RECOMMENDATIONS[m.org.id];
              return html`
                <div key=${m.org.id}
                     className="bg-white rounded-lg border-l-4 border-arul-700 border-y border-r border-gray-200 p-4 hover:shadow-md transition-shadow cursor-pointer"
                     onClick=${() => { setSelectedOrgId(m.org.id); setView('channel-detail'); }}>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        ${rec?.emphasis ? html`<span className="inline-block px-1.5 py-0.5 bg-arul-700 text-white text-[10px] font-bold rounded">${rec.emphasis}</span>` : null}
                        <h3 className="font-semibold text-gray-900">${m.org.name}</h3>
                        <${TierBadge} tier=${m.tier} />
                        <${EngagementBadge} level=${m.org.engagement} />
                        ${rec ? html`<${RecBadge} recTier=${rec.tier} />` : null}
                      </div>
                      <p className="text-xs text-gray-600 mb-1.5"><span className="text-gray-400">Service line:</span> ${m.org.serviceLine || '—'} · <span className="text-gray-400">Contract:</span> ${m.org.contractType || '—'} · <span className="text-gray-400">Stage:</span> ${m.org.pilotStage || '—'}</p>
                      <p className="text-sm text-gray-700 leading-relaxed">${rec?.text || m.org.rationale}</p>
                      <p className="text-xs text-gray-500 mt-1.5">${m.org.status}</p>
                      ${m.org.contacts && m.org.contacts.length > 0 ? html`
                        <div className="mt-2 text-xs text-gray-500">
                          <span className="text-gray-400">Contacts:</span> ${m.org.contacts.slice(0, 3).map(c => c.name).join(', ')}${m.org.contacts.length > 3 ? ` +${m.org.contacts.length - 3} more` : ''}
                        </div>
                      ` : null}
                    </div>
                    <div className="text-right text-xs space-y-0.5 shrink-0">
                      <div><span className="text-gray-500">Score</span> <span className="font-semibold tabular-nums">${m.scores.total}</span></div>
                      <div><span className="text-gray-500">Reach</span> <span className="font-semibold tabular-nums">${fmtNumber(m.org.reach || 0)}</span></div>
                      <div><span className="text-gray-500">3yr patients</span> <span className="font-semibold tabular-nums">${fmtNumber(m.patientsCumulative)}</span></div>
                      <div><span className="text-gray-500">LTV/CAC</span> <span className="font-semibold tabular-nums ${m.ltvCacRatio >= 3 ? 'text-green-700' : ''}">${m.ltvCacRatio ? fmtRatio(m.ltvCacRatio) : '—'}</span></div>
                      <div><span className="text-gray-500">3yr profit</span> <span className="font-semibold tabular-nums ${m.profitContribution > 0 ? 'text-gray-900' : 'text-rose-700'}">${fmtCurrency(m.profitContribution, { compact: true })}</span></div>
                    </div>
                  </div>
                </div>
              `;
            })}
          </div>
        </section>
      `)}

      ${hospitalMetrics.length === 0 ? html`
        <div className="text-center py-12 text-gray-500">
          No hospital channels yet. Add hospital entries to <code className="bg-gray-100 px-1.5 py-0.5 rounded text-xs">src/data.js</code> with <code className="bg-gray-100 px-1.5 py-0.5 rounded text-xs">channelType: 'hospital'</code>.
        </div>
      ` : null}
    </div>
  `;
}
