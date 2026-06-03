// Simple subscription-based store for assumptions, persisted to localStorage.
// No external dependency; mirrors zustand's external-store pattern.

import { DEFAULT_ASSUMPTIONS } from "./data.js";

const STORAGE_KEY = "arul-channel-assumptions-v1";

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return { ...DEFAULT_ASSUMPTIONS, ...parsed };
    }
  } catch (e) {
    console.warn("Failed to load assumptions from storage:", e);
  }
  return { ...DEFAULT_ASSUMPTIONS };
}

function saveToStorage(a) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(a));
  } catch (e) {
    console.warn("Failed to save assumptions:", e);
  }
}

let state = loadFromStorage();
const listeners = new Set();

export function getAssumptions() {
  return state;
}

export function setAssumption(key, value) {
  state = { ...state, [key]: value };
  saveToStorage(state);
  listeners.forEach(l => l());
}

export function setAssumptions(patch) {
  state = { ...state, ...patch };
  saveToStorage(state);
  listeners.forEach(l => l());
}

export function resetAssumptions() {
  state = { ...DEFAULT_ASSUMPTIONS };
  saveToStorage(state);
  listeners.forEach(l => l());
}

export function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

// React hook (synchronous external store)
import { useSyncExternalStore } from "react";

export function useAssumptions() {
  return useSyncExternalStore(subscribe, getAssumptions, getAssumptions);
}

// ============== Template / Sandbox Overrides ==============
// Per-org override store for template (sandbox) channels. Currently only used by id 999.
// Persisted to localStorage under a different key.
const TEMPLATE_STORAGE_KEY = "arul-template-overrides-v1";

const DEFAULT_TEMPLATE_OVERRIDES = {
  reach: 3000,
  fitOverride: "auto",  // 'auto' | 'Strong' | 'Standard' | 'Weak'
  engagement: 3,        // 1-5
};

function loadTemplateOverrides() {
  try {
    const raw = localStorage.getItem(TEMPLATE_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return { ...DEFAULT_TEMPLATE_OVERRIDES, ...parsed };
    }
  } catch (e) {
    console.warn("Failed to load template overrides:", e);
  }
  return { ...DEFAULT_TEMPLATE_OVERRIDES };
}

function saveTemplateOverrides(o) {
  try {
    localStorage.setItem(TEMPLATE_STORAGE_KEY, JSON.stringify(o));
  } catch (e) {
    console.warn("Failed to save template overrides:", e);
  }
}

let templateState = loadTemplateOverrides();
const templateListeners = new Set();

export function getTemplateOverrides() {
  return templateState;
}

export function setTemplateOverride(key, value) {
  templateState = { ...templateState, [key]: value };
  saveTemplateOverrides(templateState);
  templateListeners.forEach(l => l());
}

export function resetTemplateOverrides() {
  templateState = { ...DEFAULT_TEMPLATE_OVERRIDES };
  saveTemplateOverrides(templateState);
  templateListeners.forEach(l => l());
}

function subscribeTemplate(listener) {
  templateListeners.add(listener);
  return () => templateListeners.delete(listener);
}

export function useTemplateOverrides() {
  return useSyncExternalStore(subscribeTemplate, getTemplateOverrides, getTemplateOverrides);
}

/**
 * Apply template overrides to an org if it's a template entry.
 * Returns a new org object with overridden fields, or the original.
 */
export function applyTemplateOverrides(org) {
  if (!org || !org.isTemplate) return org;
  const overrides = getTemplateOverrides();
  return {
    ...org,
    reach: overrides.reach != null ? overrides.reach : org.reach,
    engagement: overrides.engagement != null ? overrides.engagement : org.engagement,
    // _fitOverride is consumed downstream in calc.js
    _fitOverride: overrides.fitOverride && overrides.fitOverride !== 'auto' ? overrides.fitOverride : null,
  };
}
