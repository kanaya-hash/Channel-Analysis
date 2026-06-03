// Channels view — sortable, filterable table of all 24 orgs

import { html } from "htm/react";
import { useState, useMemo } from "react";
import { useAssumptions } from "../store.js";
import { ORGS, channelTypeOf } from "../data.js";
import { allMetrics, fmtCurrency, fmtNumber, fmtRatio } from "../calc.js";
import { Card, EngagementBadge, TierBadge, FitBadge } from "../components/shared.js";

const COLUMNS = [
  { key: 'channelType',      label: 'Type',         sortable: true, align: 'left' },
  { key: 'name',             label: 'Organization', sortable: true, align: 'left' },
  { key: 'city',             label: 'Location',     sortable: true, align: 'left' },
  { key: 'population',       label: 'Population',   sortable: true, align: 'left' },
  { key: 'engagement',       label: 'Engagement',   sortable: true, align: 'left' },
  { key: 'compositeScore',   label: 'Score',        sortable: true, align: 'right' },
  { key: 'tier',             label: 'Tier',         sortable: true, align: 'left' },
  { key: 'fit',              label: 'Fit',          sortable: true, align: 'left' },
  { key: 'reach',            label: 'Reach',        sortable: true, align: 'right' },
  { key: 'patientsCumulative', label: '3-yr patients', sortable: true, align: 'right' },
  { key: 'cacCum',           label: '3-yr CAC',     sortable: true, align: 'right' },
  { key: 'ltvCacRatio',      label: 'LTV/CAC',      sortable: true, align: 'right' },
  { key: 'profitContribution', label: '3-yr profit', sortable: true, align: 'right' },
];

export function Channels({ setView, setSelectedOrgId }) {
  const a = useAssumptions();
  const allRows = useMemo(() => allMetrics(ORGS, a), [a]);

  const [sortKey, setSortKey] = useState('compositeScore');
  const [sortDir, setSortDir] = useState('desc');
  const [filterType, setFilterType] = useState('all');
  const [filterRegion, setFilterRegion] = useState('all');
  const [filterEngagement, setFilterEngagement] = useState('all');
  const [filterTier, setFilterTier] = useState('all');
  const [query, setQuery] = useState('');

  const rows = useMemo(() => {
    let filtered = allRows.filter(m => {
      if (filterType !== 'all' && channelTypeOf(m.org) !== filterType) return false;
      if (filterRegion !== 'all' && m.org.region !== filterRegion) return false;
      if (filterEngagement !== 'all' && m.org.engagement !== parseInt(filterEngagement)) return false;
      if (filterTier !== 'all' && m.tier !== filterTier) return false;
      if (query && !m.org.name.toLowerCase().includes(query.toLowerCase())) return false;
      return true;
    });
    filtered.sort((x, y) => {
      const va = sortValue(x, sortKey);
      const vb = sortValue(y, sortKey);
      if (va == null && vb == null) return 0;
      if (va == null) return 1;
      if (vb == null) return -1;
      if (va < vb) return sortDir === 'asc' ? -1 : 1;
      if (va > vb) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });
    return filtered;
  }, [allRows, sortKey, sortDir, filterType, filterRegion, filterEngagement, filterTier, query]);

  function toggleSort(key) {
    if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortKey(key); setSortDir('desc'); }
  }

  return html`
    <div>
      <header className="mb-5">
        <h1 className="text-2xl font-bold text-gray-900">Channels</h1>
        <p className="mt-1 text-sm text-gray-500">${allRows.length} channels total. Click any row for full detail.</p>
      </header>

      <!-- Filters -->
      <div className="flex flex-wrap gap-3 items-center mb-4">
        <input
          type="text"
          placeholder="Search org..."
          value=${query}
          onChange=${(e) => setQuery(e.target.value)}
          className="px-3 py-1.5 border border-gray-300 rounded-md text-sm w-56 focus:ring-2 focus:ring-arul-500 focus:border-arul-500"
        />
        <select value=${filterType} onChange=${(e) => setFilterType(e.target.value)}
          className="px-3 py-1.5 border border-gray-300 rounded-md text-sm bg-white">
          <option value="all">All types</option>
          <option value="nonprofit">Non-profits</option>
          <option value="hospital">Hospitals</option>
        </select>
        <select value=${filterRegion} onChange=${(e) => setFilterRegion(e.target.value)}
          className="px-3 py-1.5 border border-gray-300 rounded-md text-sm bg-white">
          <option value="all">All regions</option>
          <option value="Boston Area">Boston Area</option>
          <option value="Chicago Area">Chicago Area</option>
          <option value="National">National</option>
        </select>
        <select value=${filterEngagement} onChange=${(e) => setFilterEngagement(e.target.value)}
          className="px-3 py-1.5 border border-gray-300 rounded-md text-sm bg-white">
          <option value="all">All engagement</option>
          <option value="5">Met</option>
          <option value="4">Replied+</option>
          <option value="3">Email active</option>
          <option value="2">Replied/declined</option>
          <option value="1">Cold</option>
        </select>
        <select value=${filterTier} onChange=${(e) => setFilterTier(e.target.value)}
          className="px-3 py-1.5 border border-gray-300 rounded-md text-sm bg-white">
          <option value="all">All tiers</option>
          <option value="Tier 1">Tier 1</option>
          <option value="Tier 2">Tier 2</option>
          <option value="Tier 3">Tier 3</option>
        </select>
        <div className="text-xs text-gray-500 ml-auto">${`${rows.length} of ${allRows.length} channels`}</div>
      </div>

      ${Card({
        padding: "p-0",
        className: "overflow-x-auto",
        children: html`
          <table className="w-full text-sm">
            <thead className="bg-gray-50 sticky top-0">
              <tr>
                ${COLUMNS.map(col => html`
                  <th
                    key=${col.key}
                    className=${`px-3 py-2.5 font-semibold text-gray-700 cursor-pointer hover:bg-gray-100 transition-colors text-${col.align}`}
                    onClick=${() => col.sortable && toggleSort(col.key)}
                  >
                    <span className="inline-flex items-center gap-1">
                      ${col.label}
                      ${col.sortable && sortKey === col.key ? html`<span className="text-arul-600">${sortDir === 'asc' ? '↑' : '↓'}</span>` : null}
                    </span>
                  </th>
                `)}
              </tr>
            </thead>
            <tbody>
              ${rows.map(m => html`
                <tr key=${m.org.id} className="border-t border-gray-100 row-hover cursor-pointer"
                    onClick=${() => { setSelectedOrgId(m.org.id); setView('channel-detail'); }}>
                  <td className="px-3 py-2">
                    <span className=${`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide ${channelTypeOf(m.org) === 'hospital' ? 'bg-arul-100 text-arul-800' : 'bg-gray-100 text-gray-600'}`}>${channelTypeOf(m.org) === 'hospital' ? 'Hosp' : 'Non-prof'}</span>
                  </td>
                  <td className="px-3 py-2 font-medium text-gray-900">${m.org.name}</td>
                  <td className="px-3 py-2 text-gray-600">${m.org.city}, ${m.org.state}</td>
                  <td className="px-3 py-2 text-gray-600">${m.org.population}</td>
                  <td className="px-3 py-2"><${EngagementBadge} level=${m.org.engagement} /></td>
                  <td className="px-3 py-2 text-right tabular-nums font-medium">${m.scores.total}</td>
                  <td className="px-3 py-2"><${TierBadge} tier=${m.tier} /></td>
                  <td className="px-3 py-2"><${FitBadge} fit=${m.fit} /></td>
                  <td className="px-3 py-2 text-right tabular-nums">${fmtNumber(m.org.reach || 0)}</td>
                  <td className="px-3 py-2 text-right tabular-nums">${fmtNumber(m.patientsCumulative)}</td>
                  <td className="px-3 py-2 text-right tabular-nums">${m.cacCum ? fmtCurrency(m.cacCum) : '—'}</td>
                  <td className="px-3 py-2 text-right tabular-nums ${m.ltvCacRatio >= 3 ? 'text-green-700 font-medium' : m.ltvCacRatio >= 1 ? '' : 'text-rose-700'}">${m.ltvCacRatio ? fmtRatio(m.ltvCacRatio) : '—'}</td>
                  <td className="px-3 py-2 text-right tabular-nums font-medium ${m.profitContribution > 0 ? 'text-gray-900' : 'text-rose-700'}">${fmtCurrency(m.profitContribution, { compact: true })}</td>
                </tr>
              `)}
            </tbody>
          </table>
        `
      })}
    </div>
  `;
}

function sortValue(m, key) {
  switch (key) {
    case 'channelType': return channelTypeOf(m.org);
    case 'name': return m.org.name;
    case 'city': return m.org.city + ', ' + m.org.state;
    case 'population': return m.org.population;
    case 'engagement': return m.org.engagement;
    case 'compositeScore': return m.scores.total;
    case 'tier': return m.tier;
    case 'fit': return m.fit;
    case 'reach': return m.org.reach || 0;
    case 'patientsCumulative': return m.patientsCumulative;
    case 'cacCum': return m.cacCum;
    case 'ltvCacRatio': return m.ltvCacRatio;
    case 'profitContribution': return m.profitContribution;
    default: return null;
  }
}
