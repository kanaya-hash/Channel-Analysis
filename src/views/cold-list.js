// Cold list — orgs with no reply, with re-engagement hooks

import { html } from "htm/react";
import { ORGS, COLD_LIST_HOOKS } from "../data.js";
import { Card, EngagementBadge } from "../components/shared.js";
import { useAssumptions } from "../store.js";
import { metricsFor, fmtCurrency, fmtNumber } from "../calc.js";

export function ColdList({ setView, setSelectedOrgId }) {
  const a = useAssumptions();
  const coldOrgs = ORGS.filter(o => o.engagement <= 2 && o.id !== 4);  // exclude One Mission (declined)

  return html`
    <div>
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Cold list re-engagement</h1>
        <p className="mt-1 text-sm text-gray-500">${coldOrgs.length} orgs with no reply or geo-restricted decline. Hooks to try.</p>
      </header>

      <div className="grid md:grid-cols-2 gap-4">
        ${coldOrgs.map(org => {
          const m = metricsFor(org, a);
          const hook = COLD_LIST_HOOKS[org.id] || "—";
          return html`
            <div key=${org.id} className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow cursor-pointer"
                 onClick=${() => { setSelectedOrgId(org.id); setView('channel-detail'); }}>
              <div className="flex items-start justify-between gap-2 mb-2">
                <div>
                  <h3 className="font-semibold text-gray-900 leading-snug">${org.name}</h3>
                  <p className="text-xs text-gray-500 mt-0.5">${org.city}, ${org.state}</p>
                </div>
                <${EngagementBadge} level=${org.engagement} />
              </div>
              <div className="mt-2 mb-3 text-xs text-gray-500">
                <span className="inline-block mr-3">Score <span className="font-semibold text-gray-700 tabular-nums">${m.scores.total}/33</span></span>
                <span className="inline-block mr-3">Reach <span className="font-semibold text-gray-700 tabular-nums">${fmtNumber(org.reach || 0)}</span></span>
                <span className="inline-block">Potential 3yr <span className="font-semibold text-gray-700 tabular-nums">${fmtCurrency(m.profitContribution, { compact: true })}</span></span>
              </div>
              <div className="mt-3 p-3 bg-arul-50 rounded text-sm text-arul-900 border border-arul-100">
                <div className="text-xs font-semibold text-arul-700 uppercase tracking-wide mb-1">Re-engagement hook</div>
                ${hook}
              </div>
              <div className="mt-2 text-xs text-gray-500">${org.status}</div>
            </div>
          `;
        })}
      </div>
    </div>
  `;
}
