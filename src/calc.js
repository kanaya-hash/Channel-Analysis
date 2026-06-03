// Calculation engine — mirrors the formulas in Arul Non-Profit Channel Analysis.xlsx
// All functions are pure: same inputs always produce same outputs.

import { applyTemplateOverrides } from "./store.js";

/**
 * Compute the composite score (IMPACT framework + Arul-specific) for an org.
 * Range: 11 (lowest) to 33 (highest).
 */
export function compositeScore(scoring) {
  const impactTotal = scoring.insights + scoring.marketDev + scoring.partnerships +
                      scoring.advocacy + scoring.culture + scoring.trust;
  const arulTotal = scoring.geo + scoring.disease + scoring.peerModel +
                    scoring.distribution + scoring.velocity;
  return {
    impact: impactTotal,
    arul: arulTotal,
    total: impactTotal + arulTotal
  };
}

/**
 * Assign a tier (Tier 1/2/3) based on composite score and thresholds.
 */
export function tierFor(compositeTotal, a) {
  if (compositeTotal >= a.tier1Threshold) return "Tier 1";
  if (compositeTotal >= a.tier2Threshold) return "Tier 2";
  return "Tier 3";
}

/**
 * Determine fit strength from composite score and peer-model fit.
 * Strong = composite >= 24 AND peerModel >= 2
 * Standard = composite >= 18
 * Weak = otherwise
 */
export function fitStrengthFor(compositeTotal, peerModel) {
  if (compositeTotal >= 24 && peerModel >= 2) return "Strong";
  if (compositeTotal >= 18) return "Standard";
  return "Weak";
}

/**
 * Get referral rate from fit strength.
 */
export function referralRateFor(fit, a) {
  if (fit === "Strong") return a.referralRateStrong;
  if (fit === "Standard") return a.referralRateStandard;
  return a.referralRateWeak;
}

/**
 * Get conversion rate based on fit strength.
 */
export function conversionRateFor(fit, a) {
  if (fit === "Strong") return a.conversionRateBest;
  return a.conversionRateBase;
}

/**
 * Get setup + annual cost from tier.
 */
export function costsFor(tier, a) {
  if (tier === "Tier 1") return { setup: a.tier1SetupCost, annual: a.tier1AnnualCost };
  if (tier === "Tier 2") return { setup: a.tier2SetupCost, annual: a.tier2AnnualCost };
  return { setup: a.tier3SetupCost, annual: a.tier3AnnualCost };
}

/**
 * Compute LTV per customer.
 * LTV = ARPU annual × lifetime years × GM
 */
export function ltv(a) {
  return a.arpuMonthly * 12 * (a.lifetimeMonths / 12) * a.grossMarginPct;
}

/**
 * Compute all economics for a single org given assumptions.
 * Returns the full metrics bundle used across the UI.
 * Applies template overrides (id 999 sandbox) if the org is a template.
 */
export function metricsFor(rawOrg, a) {
  const org = applyTemplateOverrides(rawOrg);
  const scores = compositeScore(org.scoring);
  const tier = tierFor(scores.total, a);
  // For templates, allow fit override; otherwise compute from scores
  const fit = org._fitOverride || fitStrengthFor(scores.total, org.scoring.peerModel);
  const referralRate = referralRateFor(fit, a);
  const conversionRate = conversionRateFor(fit, a);
  const costs = costsFor(tier, a);

  const reach = org.reach || 0;
  const patientsYr1 = Math.round(reach * referralRate * conversionRate);

  // Cumulative patients over projectionYears with growth
  let patientsCumulative = 0;
  for (let i = 0; i < a.projectionYears; i++) {
    patientsCumulative += patientsYr1 * Math.pow(1 + a.annualGrowthRate, i);
  }
  patientsCumulative = Math.round(patientsCumulative);

  const totalCost = costs.setup + costs.annual * a.projectionYears;
  const cacYr1 = patientsYr1 > 0 ? (costs.setup + costs.annual) / patientsYr1 : null;
  const cacCum = patientsCumulative > 0 ? totalCost / patientsCumulative : null;

  const ltvPerCustomer = ltv(a);
  const ltvCacRatio = cacCum !== null && cacCum > 0 ? ltvPerCustomer / cacCum : null;
  const paybackMonths = cacCum !== null
    ? cacCum / (a.arpuMonthly * a.grossMarginPct)
    : null;

  // Revenue contribution = patients × (LTV ÷ GM) ... since LTV is already net of GM
  // 3yr revenue = patients_cumulative × annual_revenue × avg_years_of_service
  // Simpler: revenue = patients × LTV / GM (because LTV = revenue × GM × years already baked in)
  const revenueContribution = patientsCumulative * (ltvPerCustomer / a.grossMarginPct);
  const profitContribution = revenueContribution * a.grossMarginPct - totalCost;

  return {
    org,
    scores,
    tier,
    fit,
    referralRate,
    conversionRate,
    setupCost: costs.setup,
    annualCost: costs.annual,
    totalCost,
    patientsYr1,
    patientsCumulative,
    cacYr1,
    cacCum,
    ltvPerCustomer,
    ltvCacRatio,
    paybackMonths,
    revenueContribution,
    profitContribution,
  };
}

/**
 * Compute metrics for all orgs.
 */
export function allMetrics(orgs, a) {
  return orgs.map((org) => metricsFor(org, a));
}

/**
 * Portfolio totals.
 */
export function portfolioTotals(metrics) {
  const filtered = metrics.filter(m => m.patientsCumulative > 0);
  return {
    totalPatientsYr1: filtered.reduce((s, m) => s + m.patientsYr1, 0),
    totalPatientsCum: filtered.reduce((s, m) => s + m.patientsCumulative, 0),
    totalCost: filtered.reduce((s, m) => s + m.totalCost, 0),
    totalRevenue: filtered.reduce((s, m) => s + m.revenueContribution, 0),
    totalProfit: filtered.reduce((s, m) => s + m.profitContribution, 0),
    avgCac: filtered.length > 0
      ? filtered.reduce((s, m) => s + (m.cacCum || 0), 0) / filtered.length
      : 0,
    avgLtvCac: filtered.length > 0
      ? filtered.reduce((s, m) => s + (m.ltvCacRatio || 0), 0) / filtered.length
      : 0,
  };
}

/**
 * Format currency.
 */
export function fmtCurrency(n, opts = {}) {
  if (n == null || isNaN(n)) return "—";
  const { compact = false, decimals = 0 } = opts;
  if (compact && Math.abs(n) >= 1_000_000) {
    return "$" + (n / 1_000_000).toFixed(1) + "M";
  }
  if (compact && Math.abs(n) >= 1_000) {
    return "$" + (n / 1_000).toFixed(1) + "K";
  }
  return "$" + n.toLocaleString("en-US", { maximumFractionDigits: decimals });
}

export function fmtNumber(n, opts = {}) {
  if (n == null || isNaN(n)) return "—";
  const { compact = false, decimals = 0 } = opts;
  if (compact && Math.abs(n) >= 1_000_000) {
    return (n / 1_000_000).toFixed(1) + "M";
  }
  if (compact && Math.abs(n) >= 1_000) {
    return (n / 1_000).toFixed(1) + "K";
  }
  return n.toLocaleString("en-US", { maximumFractionDigits: decimals });
}

export function fmtPct(n, decimals = 1) {
  if (n == null || isNaN(n)) return "—";
  return (n * 100).toFixed(decimals) + "%";
}

export function fmtRatio(n, decimals = 2) {
  if (n == null || isNaN(n)) return "—";
  return n.toFixed(decimals) + "x";
}

/**
 * Sensitivity analysis: how does total profit change as we vary one assumption?
 */
export function sensitivityFor(orgs, baseA, key, values) {
  return values.map(v => {
    const a = { ...baseA, [key]: v };
    const metrics = allMetrics(orgs, a);
    const totals = portfolioTotals(metrics);
    return {
      value: v,
      profit: totals.totalProfit,
      patients: totals.totalPatientsCum,
      revenue: totals.totalRevenue,
      avgCac: totals.avgCac,
      avgLtvCac: totals.avgLtvCac,
    };
  });
}
