// Channel detail view — per-org deep dive with all profile + economics + sources

import { html } from "htm/react";
import { useAssumptions, useTemplateOverrides, setTemplateOverride, resetTemplateOverrides } from "../store.js";
import { ORGS, RECOMMENDATIONS, channelTypeOf } from "../data.js";
import { metricsFor, fmtCurrency, fmtNumber, fmtPct, fmtRatio } from "../calc.js";
import { Card, KpiTile, EngagementBadge, TierBadge, FitBadge, RecBadge, Section } from "../components/shared.js";
import {
  ComposedChart, Bar, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  AreaChart, Area
} from "recharts";

export function ChannelDetail({ orgId, setView, setSelectedOrgId }) {
  const a = useAssumptions();
  const overrides = useTemplateOverrides();  // subscribed for re-render on template change
  const org = ORGS.find(o => o.id === orgId);
  if (!org) {
    return html`<div className="p-8 text-center text-gray-500">Org not found. <button className="text-arul-600 underline" onClick=${() => setView('channels')}>Back to channels</button></div>`;
  }
  const m = metricsFor(org, a);
  const rec = RECOMMENDATIONS[org.id];
  const isTemplate = !!org.isTemplate;

  // Year-by-year projection
  const yearData = [];
  for (let y = 0; y < a.projectionYears; y++) {
    const patients = m.patientsYr1 * Math.pow(1 + a.annualGrowthRate, y);
    const revenue = patients * m.ltvPerCustomer / a.grossMarginPct / a.projectionYears;
    const cost = y === 0 ? m.setupCost + m.annualCost : m.annualCost;
    yearData.push({
      year: `Y${y + 1}`,
      patients: Math.round(patients),
      revenue: Math.round(revenue),
      cost: Math.round(cost),
      profit: Math.round(revenue * a.grossMarginPct - cost),
    });
  }

  // Scoring radar
  const radarData = [
    { axis: 'Insights', value: org.scoring.insights, fullMark: 3 },
    { axis: 'Market dev', value: org.scoring.marketDev, fullMark: 3 },
    { axis: 'Partnerships', value: org.scoring.partnerships, fullMark: 3 },
    { axis: 'Advocacy', value: org.scoring.advocacy, fullMark: 3 },
    { axis: 'Culture', value: org.scoring.culture, fullMark: 3 },
    { axis: 'Trust', value: org.scoring.trust, fullMark: 3 },
    { axis: 'Geo', value: org.scoring.geo, fullMark: 3 },
    { axis: 'Disease', value: org.scoring.disease, fullMark: 3 },
    { axis: 'Peer fit', value: org.scoring.peerModel, fullMark: 3 },
    { axis: 'Distribution', value: org.scoring.distribution, fullMark: 3 },
    { axis: 'Velocity', value: org.scoring.velocity, fullMark: 3 },
  ];

  return html`
    <div>
      <!-- Header / back -->
      <div className="mb-5">
        <button onClick=${() => { setView('channels'); setSelectedOrgId(null); }}
          className="text-sm text-gray-500 hover:text-gray-700 inline-flex items-center gap-1">
          ← All channels
        </button>
      </div>

      <header className="mb-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 flex-wrap mb-2">
              <h1 className="text-2xl font-bold text-gray-900">${org.name}</h1>
              <span className=${`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide ${channelTypeOf(org) === 'hospital' ? 'bg-arul-100 text-arul-800' : 'bg-gray-100 text-gray-600'}`}>${channelTypeOf(org) === 'hospital' ? 'Hospital' : 'Non-profit'}</span>
              <${TierBadge} tier=${m.tier} />
              <${FitBadge} fit=${m.fit} />
              <${EngagementBadge} level=${org.engagement} />
              ${rec ? html`<${RecBadge} recTier=${rec.tier} />` : null}
            </div>
            <p className="text-sm text-gray-600">${org.focus}</p>
            <p className="text-xs text-gray-500 mt-1">${channelTypeOf(org) === 'hospital' ? `${org.parentSystem} · ${org.serviceLine || ''} · ${org.city}, ${org.state}` : `${org.city}, ${org.state} · EIN ${org.ein || '—'}`}</p>
          </div>
        </div>
        ${rec ? html`
          <div className="mt-4 p-4 bg-arul-50 border border-arul-100 rounded-lg">
            <div className="flex items-start gap-2">
              ${rec.emphasis ? html`<span className="inline-block px-2 py-0.5 bg-arul-700 text-white text-xs font-bold rounded">${rec.emphasis}</span>` : null}
              <p className="text-sm text-arul-900 flex-1">${rec.text}</p>
            </div>
          </div>
        ` : null}
      </header>

      <!-- Sandbox controls (template only) -->
      ${isTemplate ? html`
        <section className="mb-7">
          <div className="bg-amber-50 border-2 border-dashed border-amber-300 rounded-xl p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-bold text-amber-900 flex items-center gap-2">
                  <span>🧪</span>
                  <span>Sandbox controls</span>
                </h3>
                <p className="text-xs text-amber-800 mt-1">Move these to model what a hypothetical hospital partnership looks like. Combine with the global <button className="underline hover:no-underline" onClick=${() => setView('assumptions')}>Assumptions</button> sliders to flex everything.</p>
              </div>
              <button
                onClick=${() => { if (confirm("Reset sandbox to defaults?")) resetTemplateOverrides(); }}
                className="px-3 py-1.5 text-xs font-medium text-amber-900 border border-amber-400 rounded-md hover:bg-amber-100 transition-colors"
              >
                Reset sandbox
              </button>
            </div>

            <div className="grid md:grid-cols-3 gap-5">
              <!-- Reach -->
              <div className="bg-white rounded-lg p-4 border border-amber-200">
                <div className="flex items-baseline justify-between mb-1.5">
                  <label className="text-sm font-medium text-gray-700">Annual reach</label>
                  <span className="text-base font-bold text-arul-700 tabular-nums">${fmtNumber(overrides.reach)}</span>
                </div>
                <input
                  type="range"
                  min=${100}
                  max=${30000}
                  step=${100}
                  value=${overrides.reach}
                  onChange=${(e) => setTemplateOverride('reach', parseInt(e.target.value, 10))}
                  className="w-full"
                />
                <div className="mt-1 text-xs text-gray-500">Patients/families the hospital actively serves per year</div>
              </div>

              <!-- Fit override -->
              <div className="bg-white rounded-lg p-4 border border-amber-200">
                <label className="block text-sm font-medium text-gray-700 mb-2">Fit strength override</label>
                <div className="flex gap-1.5">
                  ${['auto', 'Strong', 'Standard', 'Weak'].map(opt => html`
                    <button
                      key=${opt}
                      onClick=${() => setTemplateOverride('fitOverride', opt)}
                      className=${`flex-1 px-2 py-1.5 text-xs font-medium rounded-md border transition-colors ${
                        overrides.fitOverride === opt
                          ? 'bg-arul-700 text-white border-arul-700'
                          : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      ${opt}
                    </button>
                  `)}
                </div>
                <div className="mt-1.5 text-xs text-gray-500">${overrides.fitOverride === 'auto' ? `${`Auto from scoring → ${m.fit}`}` : `Manual override → ${overrides.fitOverride}`}</div>
                <div className="mt-1 text-xs text-gray-500">${`Drives referral rate (${(m.referralRate*100).toFixed(1)}%) + conversion (${(m.conversionRate*100).toFixed(1)}%)`}</div>
              </div>

              <!-- Engagement -->
              <div className="bg-white rounded-lg p-4 border border-amber-200">
                <label className="block text-sm font-medium text-gray-700 mb-2">Engagement stage</label>
                <div className="flex gap-1.5">
                  ${[1, 2, 3, 4, 5].map(lvl => html`
                    <button
                      key=${lvl}
                      onClick=${() => setTemplateOverride('engagement', lvl)}
                      className=${`flex-1 px-2 py-1.5 text-xs font-bold rounded-md border transition-colors ${
                        overrides.engagement === lvl
                          ? 'bg-arul-700 text-white border-arul-700'
                          : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      ${lvl}
                    </button>
                  `)}
                </div>
                <div className="mt-1.5 text-xs text-gray-500">
                  ${overrides.engagement === 5 ? 'Met — strongest signal' :
                    overrides.engagement === 4 ? 'Replied+ — active' :
                    overrides.engagement === 3 ? 'Email active — warming' :
                    overrides.engagement === 2 ? 'Replied / declined' :
                    'Cold — no contact'}
                </div>
              </div>
            </div>
          </div>
        </section>
      ` : null}

      <!-- KPI row -->
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-7">
        ${KpiTile({ label: "3-yr patients", value: fmtNumber(m.patientsCumulative), hint: `Yr1: ${m.patientsYr1}`, accent: "teal" })}
        ${KpiTile({ label: "CAC (3-yr)", value: m.cacCum ? fmtCurrency(m.cacCum) : '—', hint: `Yr1: ${m.cacYr1 ? fmtCurrency(m.cacYr1) : '—'}`, accent: "amber" })}
        ${KpiTile({ label: "LTV / customer", value: fmtCurrency(m.ltvPerCustomer), hint: `${a.lifetimeMonths}mo × ${fmtPct(a.grossMarginPct, 0)} GM`, accent: "gray" })}
        ${KpiTile({ label: "LTV / CAC", value: m.ltvCacRatio ? fmtRatio(m.ltvCacRatio) : '—', hint: `Payback: ${m.paybackMonths ? m.paybackMonths.toFixed(1) + ' mo' : '—'}`, accent: m.ltvCacRatio >= 3 ? "green" : m.ltvCacRatio >= 1 ? "amber" : "rose" })}
        ${KpiTile({ label: "3-yr profit", value: fmtCurrency(m.profitContribution, { compact: true }), hint: `Cost: ${fmtCurrency(m.totalCost, { compact: true })}`, accent: m.profitContribution > 0 ? "green" : "rose" })}
      </div>

      <!-- 2 cols: profile & projection chart -->
      <div className="grid lg:grid-cols-2 gap-6 mb-7">
        ${channelTypeOf(org) === 'hospital'
          ? Section({
              title: "Hospital channel profile",
              subtitle: `${org.parentSystem || ''} · ${org.serviceLine || ''}`,
              children: html`
                ${Card({
                  children: html`
                    <dl className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
                      <dt className="text-gray-500">Parent system</dt>
                      <dd className="font-semibold text-gray-900 text-right text-xs">${org.parentSystem || '—'}</dd>
                      <dt className="text-gray-500">Service line</dt>
                      <dd className="font-semibold text-gray-900 text-right text-xs">${org.serviceLine || '—'}</dd>
                      <dt className="text-gray-500">Contract type</dt>
                      <dd className="font-semibold text-gray-900 text-right text-xs uppercase">${org.contractType || '—'}</dd>
                      <dt className="text-gray-500">Pilot stage</dt>
                      <dd className="font-semibold text-gray-900 text-right text-xs">${org.pilotStage || '—'}</dd>
                      <dt className="text-gray-500">EHR</dt>
                      <dd className="font-semibold text-gray-900 text-right text-xs">${org.ehrSystem || '—'}</dd>
                      <dt className="text-gray-500">Annual reach (est.)</dt>
                      <dd className="font-semibold text-gray-900 text-right tabular-nums">${fmtNumber(org.reach || 0)} patients</dd>
                      <dt className="text-gray-500">Site</dt>
                      <dd className="font-semibold text-gray-900 text-right text-xs">${org.hospitalTie || '—'}</dd>
                      <dt className="text-gray-500">Status</dt>
                      <dd className="font-semibold text-gray-900 text-right text-xs">${org.status || '—'}</dd>
                      <dt className="text-gray-500">Last updated</dt>
                      <dd className="font-semibold text-gray-900 text-right text-xs">${org.lastUpdatedAt || '—'}</dd>
                    </dl>
                    ${org.contacts && org.contacts.length > 0 ? html`
                      <div className="mt-4 pt-4 border-t border-gray-100">
                        <div className="text-xs font-semibold text-gray-700 uppercase tracking-wide mb-2">${`Contacts (${org.contacts.length})`}</div>
                        <ul className="space-y-1.5">
                          ${org.contacts.map((c, i) => html`
                            <li key=${i} className="text-xs">
                              <span className="font-semibold text-gray-900">${c.name}</span>
                              <span className="text-gray-500"> — ${c.role}</span>
                              ${c.email ? html`<br/><a href=${`mailto:${c.email}`} className="text-arul-600 hover:underline">${c.email}</a>` : null}
                            </li>
                          `)}
                        </ul>
                      </div>
                    ` : null}
                    <div className="mt-4 pt-4 border-t border-gray-100">
                      <div className="text-xs text-gray-500 mb-2 font-medium">Reach note</div>
                      <p className="text-xs text-gray-600 leading-relaxed">${org.reachNote || '—'}</p>
                    </div>
                  `
                })}
              `
            })
          : Section({
              title: "Org financials (most recent 990)",
              subtitle: org.fy,
              children: html`
                ${Card({
                  children: html`
                    <dl className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
                      <dt className="text-gray-500">Total revenue</dt>
                      <dd className="font-semibold text-gray-900 text-right tabular-nums">${org.revenue != null ? fmtCurrency(org.revenue) : html`<span className="text-amber-600">Not on ProPublica</span>`}</dd>
                      <dt className="text-gray-500">Total expenses</dt>
                      <dd className="font-semibold text-gray-900 text-right tabular-nums">${org.expenses != null ? fmtCurrency(org.expenses) : '—'}</dd>
                      <dt className="text-gray-500">Net assets</dt>
                      <dd className="font-semibold text-gray-900 text-right tabular-nums">${org.netAssets != null ? fmtCurrency(org.netAssets) : '—'}</dd>
                      <dt className="text-gray-500">Annual reach (est.)</dt>
                      <dd className="font-semibold text-gray-900 text-right tabular-nums">${fmtNumber(org.reach || 0)} patients/families</dd>
                      <dt className="text-gray-500">Hospital tie</dt>
                      <dd className="font-semibold text-gray-900 text-right text-xs">${org.hospitalTie}</dd>
                      <dt className="text-gray-500">Leadership</dt>
                      <dd className="font-semibold text-gray-900 text-right text-xs">${org.leadership}</dd>
                      <dt className="text-gray-500">Outreach status</dt>
                      <dd className="font-semibold text-gray-900 text-right text-xs">${org.status}</dd>
                    </dl>
                    <div className="mt-4 pt-4 border-t border-gray-100">
                      <div className="text-xs text-gray-500 mb-2 font-medium">Reach source / note</div>
                      <p className="text-xs text-gray-600 leading-relaxed">${org.reachNote}</p>
                    </div>
                    ${org.dataGap ? html`<div className="mt-3 p-2 bg-amber-50 border border-amber-200 rounded text-xs text-amber-800">⚠ Data gap: ${(org.ein || '').includes('not located') || (org.ein || '').includes('tentative') ? 'EIN not verified on ProPublica.' : 'Financials not located.'}</div>` : null}
                    ${org.pricingMismatch ? html`<div className="mt-3 p-2 bg-rose-50 border border-rose-200 rounded text-xs text-rose-800">⚠ Pricing mismatch: serves underserved/uninsured population — $25/mo DTC unlikely fit without subsidized model.</div>` : null}
                  `
                })}
              `
            })
        }

        ${Section({
          title: "3-year projection",
          subtitle: "Patients · revenue · cost · profit",
          children: html`
            ${Card({
              children: html`
                <div style=${{ width: '100%', height: 280 }}>
                  <${ResponsiveContainer}>
                    <${ComposedChart} data=${yearData} margin=${{ top: 10, right: 16, bottom: 8, left: 0 }}>
                      <${CartesianGrid} strokeDasharray="3 3" stroke="#E5E7EB" vertical=${false} />
                      <${XAxis} dataKey="year" tick=${{ fontSize: 11 }} />
                      <${YAxis} yAxisId="left" tickFormatter=${(v) => fmtCurrency(v, { compact: true })} tick=${{ fontSize: 11 }} />
                      <${YAxis} yAxisId="right" orientation="right" tick=${{ fontSize: 11 }} />
                      <${Tooltip} formatter=${(v, n) => n === 'patients' ? fmtNumber(v) : fmtCurrency(v)} />
                      <${Legend} wrapperStyle=${{ fontSize: 11 }} />
                      <${Bar} yAxisId="left" dataKey="revenue" fill="#185958" name="Revenue" radius=${[4, 4, 0, 0]} />
                      <${Bar} yAxisId="left" dataKey="cost" fill="#EF9A9A" name="Cost" radius=${[4, 4, 0, 0]} />
                      <${Line} yAxisId="left" type="monotone" dataKey="profit" stroke="#FF6B35" strokeWidth=${2.5} name="Profit" dot=${{ r: 4 }} />
                      <${Line} yAxisId="right" type="monotone" dataKey="patients" stroke="#9333EA" strokeWidth=${2} name="Patients" dot=${{ r: 3 }} strokeDasharray="3 3" />
                    </${ComposedChart}>
                  </${ResponsiveContainer}>
                </div>
              `
            })}
          `
        })}
      </div>

      <!-- Scoring radar + funnel -->
      <div className="grid lg:grid-cols-3 gap-6 mb-7">
        ${Section({
          title: "Scoring profile",
          subtitle: `Composite ${m.scores.total} / 33`,
          children: html`
            ${Card({
              children: html`
                <div style=${{ width: '100%', height: 280 }}>
                  <${ResponsiveContainer}>
                    <${RadarChart} data=${radarData}>
                      <${PolarGrid} stroke="#E5E7EB" />
                      <${PolarAngleAxis} dataKey="axis" tick=${{ fontSize: 10 }} />
                      <${PolarRadiusAxis} domain=${[0, 3]} tick=${{ fontSize: 9 }} />
                      <${Radar} dataKey="value" stroke="#185958" fill="#185958" fillOpacity=${0.45} />
                    </${RadarChart}>
                  </${ResponsiveContainer}>
                </div>
                <p className="mt-3 text-xs text-gray-600 leading-relaxed">${m.scores.impact}/18 IMPACT + ${m.scores.arul}/15 Arul-specific. <br/>${org.rationale}</p>
              `
            })}
          `
        })}

        <div className="lg:col-span-2">
          ${Section({
            title: "Conversion funnel",
            subtitle: "Reach → introductions → paying customers",
            children: html`
              ${Card({
                children: html`
                  <div className="space-y-4">
                    ${[
                      { label: 'Annual reach', value: org.reach || 0, max: org.reach || 1, color: '#185958' },
                      { label: 'Annual intros (referral)', value: Math.round((org.reach || 0) * m.referralRate), max: org.reach || 1, color: '#4DB6AC', sub: `× ${fmtPct(m.referralRate)} referral rate (${m.fit.toLowerCase()} fit)` },
                      { label: 'Annual paying customers', value: m.patientsYr1, max: org.reach || 1, color: '#FFC107', sub: `× ${fmtPct(m.conversionRate)} conversion` },
                      { label: '3-yr cumulative customers', value: m.patientsCumulative, max: org.reach || 1, color: '#FF6B35', sub: `over ${a.projectionYears} years with ${fmtPct(a.annualGrowthRate)} growth/yr` },
                    ].map(row => html`
                      <div>
                        <div className="flex justify-between items-baseline text-sm">
                          <span className="text-gray-700">${row.label}</span>
                          <span className="font-bold text-gray-900 tabular-nums">${fmtNumber(row.value)}</span>
                        </div>
                        <div className="mt-1 h-2.5 bg-gray-100 rounded-full overflow-hidden">
                          <div className="h-full rounded-full" style=${{
                            width: `${Math.min(100, (row.value / row.max) * 100)}%`,
                            backgroundColor: row.color,
                            transition: 'width 0.3s ease'
                          }}></div>
                        </div>
                        ${row.sub ? html`<div className="mt-0.5 text-xs text-gray-500">${row.sub}</div>` : null}
                      </div>
                    `)}
                  </div>
                `
              })}
            `
          })}
        </div>
      </div>

      <!-- Sources -->
      ${Section({
        title: "Sources",
        children: html`
          ${Card({
            children: html`
              <ul className="space-y-2 text-sm">
                ${org.sources.map((s, i) => html`
                  <li key=${i}>
                    <a href=${s.url} target="_blank" rel="noopener noreferrer"
                       className="text-arul-600 hover:underline inline-flex items-center gap-1">
                      ${s.label} <span className="text-xs opacity-60">↗</span>
                    </a>
                  </li>
                `)}
              </ul>
            `
          })}
        `
      })}
    </div>
  `;
}
