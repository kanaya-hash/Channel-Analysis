// App entry point — wires up router-lite, layout, and all views

import { createRoot } from "react-dom/client";
import { useState, useEffect } from "react";
import { html } from "htm/react";

import { Layout } from "./components/layout.js";
import { AuthGate } from "./components/auth-gate.js";
import { Dashboard } from "./views/dashboard.js";
import { Channels } from "./views/channels.js";
import { ChannelDetail } from "./views/channel-detail.js";
import { Assumptions } from "./views/assumptions.js";
import { Ranked } from "./views/ranked.js";
import { Sensitivity } from "./views/sensitivity.js";
import { ColdList } from "./views/cold-list.js";
import { Hospitals } from "./views/hospitals.js";

function App() {
  // Hash-based simple routing so refresh + back/forward work.
  const [view, setView] = useState(() => parseHash().view);
  const [selectedOrgId, setSelectedOrgId] = useState(() => parseHash().orgId);

  function parseHash() {
    const hash = window.location.hash.replace(/^#\/?/, '');
    if (!hash) return { view: 'dashboard', orgId: null };
    const [view, ...rest] = hash.split('/');
    const orgIdRaw = rest[0];
    const orgId = orgIdRaw ? parseInt(orgIdRaw, 10) : null;
    return { view: view || 'dashboard', orgId: Number.isFinite(orgId) ? orgId : null };
  }

  // Update hash whenever view/orgId changes
  useEffect(() => {
    let hash = `#/${view}`;
    if (view === 'channel-detail' && selectedOrgId) hash += `/${selectedOrgId}`;
    if (window.location.hash !== hash) {
      window.history.replaceState(null, '', hash);
    }
  }, [view, selectedOrgId]);

  // Listen for back/forward
  useEffect(() => {
    const onHashChange = () => {
      const p = parseHash();
      setView(p.view);
      setSelectedOrgId(p.orgId);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  let viewContent;
  switch (view) {
    case 'channels':
      viewContent = html`<${Channels} setView=${setView} setSelectedOrgId=${setSelectedOrgId} />`;
      break;
    case 'channel-detail':
      viewContent = html`<${ChannelDetail} orgId=${selectedOrgId} setView=${setView} setSelectedOrgId=${setSelectedOrgId} />`;
      break;
    case 'assumptions':
      viewContent = html`<${Assumptions} />`;
      break;
    case 'ranked':
      viewContent = html`<${Ranked} setView=${setView} setSelectedOrgId=${setSelectedOrgId} />`;
      break;
    case 'sensitivity':
      viewContent = html`<${Sensitivity} />`;
      break;
    case 'cold-list':
      viewContent = html`<${ColdList} setView=${setView} setSelectedOrgId=${setSelectedOrgId} />`;
      break;
    case 'hospitals':
      viewContent = html`<${Hospitals} setView=${setView} setSelectedOrgId=${setSelectedOrgId} />`;
      break;
    case 'dashboard':
    default:
      viewContent = html`<${Dashboard} setView=${setView} setSelectedOrgId=${setSelectedOrgId} />`;
      break;
  }

  return html`
    <${Layout} view=${view} setView=${setView} selectedOrgId=${selectedOrgId} setSelectedOrgId=${setSelectedOrgId}>
      ${viewContent}
    </${Layout}>
  `;
}

const root = createRoot(document.getElementById("root"));
root.render(html`<${AuthGate}><${App} /></${AuthGate}>`);
