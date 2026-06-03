// Dashboard view — KPIs + top orgs + revenue/profit charts

import { html } from "htm/react";
import { useAssumptions } from "../store.js";
import { ORGS, channelTypeOf } from "../data.js";
import { allMetrics, portfolioTotals, fmtCurrency, fmtNumber, fmtRatio } from "../calc.js";
import { Card, KpiTile, Section, TierBadge, RecBadge, EngagementBadge } from "../components/shared.js";
import { RECOMMENDATIONS } from "../data.js";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, CartesianGrid, ScatterChart, Scatter
} from "recharts";

export function Dashboard({ setView, setSelectedOrgId }) {
  const a = useAssumptions();
  const metrics = allMetrics(ORGS, a);
  const totals = portfolioTotals(metrics);

  const ranked = [...metrics].sort((x, y) => y.scores.total - x.scores.total).slice(0, 8);
  const profitable = [...metrics].sort((x, y) => y.profitContribution - x.profitContribution).slice(0, 10);

  // Tier breakdown
  const tierBreakdown = metrics.reduce((acc, m) => {
    acc[m.tier] = (acc[m.tier] || 0) + 1;
    return acc;
  }, {});

  // Channel-type split
  const nonprofitMetrics = metrics.filter(m => channelTypeOf(m.org) === 'nonprofit');
  const hospitalMetrics = metrics.filter(m => channelTypeOf(m.org) === 'hospital');
  const npProfit = nonprofitMetrics.reduce((s, m) => s + m.profitContribution, 0);
  const hospProfit = hospitalMetrics.reduce((s, m) => s + m.profitContribution, 0);
  const npPatients = nonprofitMetrics.reduce((s, m) => s + m.patientsCumulative, 0);
  const hospPatients = hospitalMetrics.reduce((s, m) => s + m.patientsCumulative, 0);

  return html`
    <div>
      <header className="mb-7">
        <h1 className="text-2xl font-bold text-gray-900">Channel Portfolio</h1>
        <p className="mt-1 text-sm text-gray-500">
          ${`${metrics.length} channels evaluated as patient-acquisition pathways (${nonprofitMetrics.length} non-profits + ${hospitalMetrics.length} hospital service lines). All numbers recompute live from the`}
          <button className="text-arul-600 underline hover:no-underline ml-1" onClick=${() => setView('assumptions')}>Assumptions</button> tab.
        </p>
      </header>

      <!-- KPI row -->
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        ${KpiTile({ label: "3-yr patients", value: fmtNumber(totals.totalPatientsCum, { compact: true }), hint: `Yr 1: ${fmtNumber(totals.totalPatientsYr1)}`, accent: "teal" })}
        ${KpiTile({ label: "3-yr revenue", value: fmtCurrency(totals.totalRevenue, { compact: true }), hint: `Across active channels`, accent: "green" })}
        ${KpiTile({ label: "3-yr profit", value: fmtCurrency(totals.totalProfit, { compact: true }), hint: `Revenue × GM − costs`, accent: totals.totalProfit > 0 ? "green" : "rose" })}
        ${KpiTile({ label: "Portfolio LTV/CAC", value: fmtRatio(totals.totalRevenue * a.grossMarginPct / Math.max(totals.totalCost, 1)), hint: `Blended across channels`, accent: "amber" })}
      </div>

      <!-- Two-column section: top scores + tier mix -->
      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2">
          ${Section({
            title: "Top 10 channels by projected 3-yr profit",
            subtitle: "Click a bar for org detail",
            children: html`
              ${Card({
                children: html`
                  <div style=${{ width: '100%', height: 320 }}>
                    <${ResponsiveContainer}>
                      <${BarChart} data=${profitable.map(m => ({
                        name: m.org.name.length > 18 ? m.org.name.substring(0, 18) + '…' : m.org.name,
                        fullName: m.org.name,
                        profit: Math.round(m.profitContribution),
                        id: m.org.id,
                      }))} margin=${{ top: 6, right: 16, bottom: 70, left: 0 }}>
                        <${CartesianGrid} strokeDasharray="3 3" stroke="#E5E7EB" vertical=${false} />
                        <${XAxis} dataKey="name" angle=${-30} textAnchor="end" interval=${0} tick=${{ fontSize: 11 }} />
                        <${YAxis} tickFormatter=${(v) => fmtCurrency(v, { compact: true })} tick=${{ fontSize: 11 }} />
                        <${Tooltip} formatter=${(v) => fmtCurrency(v)} labelFormatter=${(_, payload) => payload?.[0]?.payload?.fullName || ''} />
                        <${Bar} dataKey="profit" radius=${[4, 4, 0, 0]} onClick=${(d) => { setSelectedOrgId(d.id); setView('channel-detail'); }}>
                          ${profitable.map((m, idx) => html`
                            <${Cell} key=${idx} fill=${m.profitContribution > 0 ? '#185958' : '#EF9A9A'} />
                          `)}
                        </${Bar}>
                      </${BarChart}>
                    </${ResponsiveContainer}>
                  </div>
                `
              })}
            `
          })}
        </div>

        <div>
          ${Section({
            title: "Tier mix",
            subtitle: "By composite score",
            children: html`
              ${Card({
                children: html`
                  <ul className="space-y-3">
                    <li className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2"><${TierBadge} tier="Tier 1" /> Tier 1</span>
                      <span className="font-bold text-gray-900">${tierBreakdown['Tier 1'] || 0}</span>
                    </li>
                    <li className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2"><${TierBadge} tier="Tier 2" /> Tier 2</span>
                      <span className="font-bold text-gray-900">${tierBreakdown['Tier 2'] || 0}</span>
                    </li>
                    <li className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2"><${TierBadge} tier="Tier 3" /> Tier 3</span>
                      <span className="font-bold text-gray-900">${tierBreakdown['Tier 3'] || 0}</span>
                    </li>
                  </ul>
                  <hr className="my-4 border-gray-200" />
                  <div className="text-xs text-gray-500 leading-relaxed">
                    ${`Tier 1: composite ≥ ${a.tier1Threshold}`} <br/>
                    ${`Tier 2: composite ${a.tier2Threshold}-${a.tier1Threshold - 1}`} <br/>
                    ${`Tier 3: composite < ${a.tier2Threshold}`}
                  </div>
                `
              })}
            `
          })}
        </div>
      </div>

      <!-- Channel-type split -->
      ${Section({
        title: "Channel type split",
        subtitle: "Non-profit vs hospital — distribution of pipeline value",
        action: html`<button className="text-xs text-arul-600 underline hover:no-underline" onClick=${() => setView('hospitals')}>View hospitals →</button>`,
        children: html`
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl border border-gray-200 p-5 card card-lift cursor-pointer hover:border-arul-300"
                 onClick=${() => { setView('channels'); }}>
              <div className="flex items-center gap-2 mb-3">
                <span className="inline-flex items-center px-1.5 py-0.5 bg-gray-100 text-gray-600 rounded text-[10px] font-bold uppercase tracking-wide">Non-profits</span>
                <span className="text-sm font-bold text-gray-900 tabular-nums">${nonprofitMetrics.length}</span>
                <span className="text-xs text-gray-500">channels</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-xs text-gray-500">3-yr patients</div>
                  <div className="text-lg font-bold text-gray-900 tabular-nums">${fmtNumber(npPatients, { compact: true })}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500">3-yr profit</div>
                  <div className=${`text-lg font-bold tabular-nums ${npProfit > 0 ? 'text-gray-900' : 'text-rose-700'}`}>${fmtCurrency(npProfit, { compact: true })}</div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl border border-arul-200 p-5 card card-lift cursor-pointer hover:border-arul-400"
                 onClick=${() => { setView('hospitals'); }}>
              <div className="flex items-center gap-2 mb-3">
                <span className="inline-flex items-center px-1.5 py-0.5 bg-arul-100 text-arul-800 rounded text-[10px] font-bold uppercase tracking-wide">Hospitals</span>
                <span className="text-sm font-bold text-gray-900 tabular-nums">${hospitalMetrics.length}</span>
                <span className="text-xs text-gray-500">service lines</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-xs text-gray-500">3-yr patients</div>
                  <div className="text-lg font-bold text-gray-900 tabular-nums">${fmtNumber(hospPatients, { compact: true })}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500">3-yr profit</div>
                  <div className=${`text-lg font-bold tabular-nums ${hospProfit > 0 ? 'text-gray-900' : 'text-rose-700'}`}>${fmtCurrency(hospProfit, { compact: true })}</div>
                </div>
              </div>
            </div>
          </div>
        `
      })}

      <!-- Strategic picks -->
      ${Section({
        title: "Strategic picks (top by composite score)",
        subtitle: "Click any row to see channel detail",
        children: html`
          ${Card({
            padding: "p-0",
            children: html`
              <table className="w-full text-sm">
                <thead className="bg-gray-50 text-left">
                  <tr>
                    <th className="px-4 py-2.5 font-semibold text-gray-700">#</th>
                    <th className="px-4 py-2.5 font-semibold text-gray-700">Organization</th>
                    <th className="px-4 py-2.5 font-semibold text-gray-700">Tier</th>
                    <th className="px-4 py-2.5 font-semibold text-gray-700">Engagement</th>
                    <th className="px-4 py-2.5 font-semibold text-gray-700 text-right">Score</th>
                    <th className="px-4 py-2.5 font-semibold text-gray-700 text-right">3-yr patients</th>
                    <th className="px-4 py-2.5 font-semibold text-gray-700 text-right">3-yr profit</th>
                    <th className="px-4 py-2.5 font-semibold text-gray-700 text-right">LTV/CAC</th>
                    <th className="px-4 py-2.5 font-semibold text-gray-700">Recommendation</th>
                  </tr>
                </thead>
                <tbody>
                  ${ranked.map((m, i) => {
                    const rec = RECOMMENDATIONS[m.org.id];
                    return html`
                      <tr key=${m.org.id} className="border-t border-gray-100 row-hover cursor-pointer"
                          onClick=${() => { setSelectedOrgId(m.org.id); setView('channel-detail'); }}>
                        <td className="px-4 py-2.5 text-gray-500">${i + 1}</td>
                        <td className="px-4 py-2.5 font-medium text-gray-900">${m.org.name}</td>
                        <td className="px-4 py-2.5"><${TierBadge} tier=${m.tier} /></td>
                        <td className="px-4 py-2.5"><${EngagementBadge} level=${m.org.engagement} /></td>
                        <td className="px-4 py-2.5 text-right tabular-nums font-medium">${m.scores.total}</td>
                        <td className="px-4 py-2.5 text-right tabular-nums">${fmtNumber(m.patientsCumulative)}</td>
                        <td className="px-4 py-2.5 text-right tabular-nums font-medium ${m.profitContribution > 0 ? 'text-gray-900' : 'text-rose-700'}">${fmtCurrency(m.profitContribution, { compact: true })}</td>
                        <td className="px-4 py-2.5 text-right tabular-nums">${m.ltvCacRatio ? fmtRatio(m.ltvCacRatio) : '—'}</td>
                        <td className="px-4 py-2.5">${rec ? html`<${RecBadge} recTier=${rec.tier} />` : '—'}</td>
                      </tr>
                    `;
                  })}
                </tbody>
              </table>
            `
          })}
        `
      })}

      <!-- LTV vs CAC scatter -->
      ${Section({
        title: "LTV vs CAC — find the winners",
        subtitle: "Top-right = strong unit economics. Bubble size = 3-yr patients.",
        children: html`
          ${Card({
            children: html`
              <div style=${{ width: '100%', height: 360 }}>
                <${ResponsiveContainer}>
                  <${ScatterChart} margin=${{ top: 10, right: 20, bottom: 30, left: 10 }}>
                    <${CartesianGrid} strokeDasharray="3 3" stroke="#E5E7EB" />
                    <${XAxis} type="number" dataKey="cac" name="CAC" tickFormatter=${(v) => fmtCurrency(v, { compact: true })} label=${{ value: 'CAC (3-yr, lower=better)', position: 'insideBottom', offset: -5, style: { fontSize: 11, fill: '#6B7280' } }} tick=${{ fontSize: 11 }} />
                    <${YAxis} type="number" dataKey="ltv" name="LTV" tickFormatter=${(v) => fmtCurrency(v)} label=${{ value: 'LTV per customer', angle: -90, position: 'insideLeft', style: { fontSize: 11, fill: '#6B7280' } }} tick=${{ fontSize: 11 }} />
                    <${Tooltip} content=${({ active, payload }) => {
                      if (!active || !payload?.length) return null;
                      const d = payload[0].payload;
                      return html`
                        <div className="bg-white border border-gray-200 rounded shadow-md p-3 text-xs">
                          <div className="font-semibold">${d.name}</div>
                          <div>CAC: ${fmtCurrency(d.cac)}</div>
                          <div>LTV: ${fmtCurrency(d.ltv)}</div>
                          <div>Patients: ${fmtNumber(d.patients)}</div>
                          <div>LTV/CAC: ${fmtRatio(d.ratio)}</div>
                        </div>
                      `;
                    }} />
                    <${Scatter} data=${metrics.filter(m => m.cacCum && m.patientsCumulative > 0).map(m => ({
                      name: m.org.name,
                      cac: m.cacCum,
                      ltv: m.ltvPerCustomer,
                      patients: m.patientsCumulative,
                      ratio: m.ltvCacRatio || 0,
                      id: m.org.id,
                    }))} fill="#185958" onClick=${(d) => { setSelectedOrgId(d.id); setView('channel-detail'); }} cursor="pointer">
                      ${metrics.filter(m => m.cacCum && m.patientsCumulative > 0).map((m, idx) => html`
                        <${Cell} key=${idx} fill=${m.ltvCacRatio >= 3 ? '#185958' : m.ltvCacRatio >= 1 ? '#FFC107' : '#EF5350'} />
                      `)}
                    </${Scatter}>
                  </${ScatterChart}>
                </${ResponsiveContainer}>
              </div>
              <div className="mt-3 flex items-center gap-4 text-xs text-gray-600">
                <span className="inline-flex items-center gap-1.5"><span className="w-3 h-3 rounded-full inline-block" style=${{ background: '#185958' }}></span> LTV/CAC ≥ 3x</span>
                <span className="inline-flex items-center gap-1.5"><span className="w-3 h-3 rounded-full inline-block" style=${{ background: '#FFC107' }}></span> 1-3x</span>
                <span className="inline-flex items-center gap-1.5"><span className="w-3 h-3 rounded-full inline-block" style=${{ background: '#EF5350' }}></span> ${'< 1x'}</span>
              </div>
            `
          })}
        `
      })}
    </div>
  `;
}
