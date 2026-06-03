// Assumptions view — every editable input + live recompute summary

import { html } from "htm/react";
import { useAssumptions } from "../store.js";
import { ORGS } from "../data.js";
import { allMetrics, portfolioTotals, fmtCurrency, fmtNumber, fmtRatio } from "../calc.js";
import { Slider, ResetButton } from "../components/slider.js";
import { Card, KpiTile, Section } from "../components/shared.js";

export function Assumptions() {
  const a = useAssumptions();
  const metrics = allMetrics(ORGS, a);
  const totals = portfolioTotals(metrics);
  const ltvVal = a.arpuMonthly * 12 * (a.lifetimeMonths / 12) * a.grossMarginPct;

  return html`
    <div>
      <header className="mb-6">
        <div className="flex items-end justify-between flex-wrap gap-3">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Assumptions</h1>
            <p className="mt-1 text-sm text-gray-500">Move any slider — the entire model recalculates instantly across all views.</p>
          </div>
          <div className="flex items-center gap-2">
            ${ResetButton({})}
          </div>
        </div>
      </header>

      <!-- Live impact bar -->
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-7">
        ${KpiTile({ label: "LTV / customer", value: fmtCurrency(ltvVal), hint: `${a.arpuMonthly}/mo × ${a.lifetimeMonths}mo × ${(a.grossMarginPct * 100).toFixed(0)}% GM`, accent: "teal" })}
        ${KpiTile({ label: "Total 3-yr patients", value: fmtNumber(totals.totalPatientsCum, { compact: true }), accent: "green" })}
        ${KpiTile({ label: "Total 3-yr profit", value: fmtCurrency(totals.totalProfit, { compact: true }), accent: totals.totalProfit > 0 ? "green" : "rose" })}
        ${KpiTile({ label: "Portfolio LTV/CAC", value: fmtRatio(totals.totalRevenue * a.grossMarginPct / Math.max(totals.totalCost, 1)), accent: "amber" })}
      </div>

      <!-- 3-column slider layout -->
      <div className="grid lg:grid-cols-3 gap-6">
        ${Section({
          title: "Customer economics",
          subtitle: "Per-customer LTV and margin",
          children: html`
            ${Card({
              children: html`
                <${Slider} keyName="arpuMonthly" label="Monthly ARPU ($)" min=${10} max=${100} step=${1} format=${(v) => `$${v}`} hint="DTC price per subscriber per month" />
                <${Slider} keyName="lifetimeMonths" label="Avg customer lifetime (months)" min=${6} max=${48} step=${1} format=${(v) => `${v} mo`} hint="Chronic-care journey can extend this" />
                <${Slider} keyName="grossMarginPct" label="Gross margin (%)" min=${0.30} max=${0.85} step=${0.01} format=${(v) => `${(v * 100).toFixed(0)}%`} hint="Net of navigator time, tools, ops" />
                <${Slider} keyName="paybackTargetMonths" label="Payback target (months)" min=${1} max=${24} step=${1} format=${(v) => `${v} mo`} hint="CAC payback ceiling" />
              `
            })}
          `
        })}

        ${Section({
          title: "Partnership cost tiers",
          subtitle: "Setup + annual ongoing by tier",
          children: html`
            ${Card({
              children: html`
                <${Slider} keyName="tier1SetupCost" label="Tier 1 setup ($)" min=${0} max=${50000} step=${1000} format=${(v) => `$${v.toLocaleString()}`} hint="National / large orgs (LLS, Imerman)" />
                <${Slider} keyName="tier2SetupCost" label="Tier 2 setup ($)" min=${0} max=${30000} step=${500} format=${(v) => `$${v.toLocaleString()}`} hint="Mid-size orgs" />
                <${Slider} keyName="tier3SetupCost" label="Tier 3 setup ($)" min=${0} max=${15000} step=${500} format=${(v) => `$${v.toLocaleString()}`} hint="Small / local orgs" />
                <${Slider} keyName="tier1AnnualCost" label="Tier 1 annual ($)" min=${0} max=${30000} step=${500} format=${(v) => `$${v.toLocaleString()}`} hint="Account mgmt, reporting, events" />
                <${Slider} keyName="tier2AnnualCost" label="Tier 2 annual ($)" min=${0} max=${15000} step=${500} format=${(v) => `$${v.toLocaleString()}`} />
                <${Slider} keyName="tier3AnnualCost" label="Tier 3 annual ($)" min=${0} max=${10000} step=${250} format=${(v) => `$${v.toLocaleString()}`} />
              `
            })}
          `
        })}

        ${Section({
          title: "Conversion funnel",
          subtitle: "Reach → intros → paying customers",
          children: html`
            ${Card({
              children: html`
                <${Slider} keyName="referralRateStrong" label="Referral rate — Strong fit" min=${0.05} max=${0.50} step=${0.01} format=${(v) => `${(v * 100).toFixed(1)}%`} hint="Active partner; aligned values (e.g., peer-mentor orgs)" />
                <${Slider} keyName="referralRateStandard" label="Referral rate — Standard fit" min=${0.02} max=${0.30} step=${0.01} format=${(v) => `${(v * 100).toFixed(1)}%`} hint="Engaged partner; general patient base" />
                <${Slider} keyName="referralRateWeak" label="Referral rate — Weak fit" min=${0.005} max=${0.10} step=${0.005} format=${(v) => `${(v * 100).toFixed(1)}%`} hint="Passive partner / limited family contact" />
                <${Slider} keyName="conversionRateBase" label="Intro → paying (base)" min=${0.01} max=${0.30} step=${0.01} format=${(v) => `${(v * 100).toFixed(1)}%`} hint="DTC industry baseline 5-12%" />
                <${Slider} keyName="conversionRateBest" label="Intro → paying (best)" min=${0.05} max=${0.50} step=${0.01} format=${(v) => `${(v * 100).toFixed(1)}%`} hint="When org actively recommends Arul" />
              `
            })}
          `
        })}

        ${Section({
          title: "Time horizon",
          subtitle: "Projection window + growth",
          children: html`
            ${Card({
              children: html`
                <${Slider} keyName="projectionYears" label="Projection years" min=${1} max=${5} step=${1} format=${(v) => `${v} yr`} hint="Cumulative period for LTV-CAC analysis" />
                <${Slider} keyName="annualGrowthRate" label="Annual reach growth" min=${0} max=${0.20} step=${0.01} format=${(v) => `${(v * 100).toFixed(0)}%`} hint="Each org's reach grows by this each year" />
              `
            })}
          `
        })}

        ${Section({
          title: "Scoring thresholds",
          subtitle: "Composite score → tier",
          children: html`
            ${Card({
              children: html`
                <${Slider} keyName="tier1Threshold" label="Tier 1 threshold (composite)" min=${20} max=${33} step=${1} format=${(v) => `≥ ${v}`} hint="Highest priority orgs" />
                <${Slider} keyName="tier2Threshold" label="Tier 2 threshold (composite)" min=${10} max=${25} step=${1} format=${(v) => `≥ ${v}`} hint="Mid-priority orgs" />
              `
            })}
          `
        })}

        ${Section({
          title: "What this all means",
          children: html`
            ${Card({
              children: html`
                <div className="text-sm text-gray-700 space-y-3 leading-relaxed">
                  <p><span className="font-semibold">LTV</span> = Monthly ARPU × Lifetime (yrs) × Gross margin. Defaults give $${(ltvVal).toFixed(0)}.</p>
                  <p><span className="font-semibold">CAC</span> = Total partnership cost ÷ Patients acquired.</p>
                  <p><span className="font-semibold">Tier</span> determined by composite score (IMPACT framework + Arul-specific). Tier 1 = top priority, gets larger setup investment + faster timeline.</p>
                  <p><span className="font-semibold">Fit strength</span> — combo of composite score and peer-model alignment. Strong-fit orgs get higher assumed referral and conversion rates.</p>
                  <p className="text-xs text-gray-500 pt-2 border-t border-gray-100">Assumptions persist to localStorage. Reset to defaults anytime.</p>
                </div>
              `
            })}
          `
        })}
      </div>
    </div>
  `;
}
