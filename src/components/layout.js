// Layout with sidebar nav and content area

import { html } from "htm/react";
import { signOut } from "./auth-gate.js";

const NAV = [
  { id: 'dashboard', label: 'Dashboard', icon: '◆' },
  { id: 'channels', label: 'All Channels', icon: '◉' },
  { id: 'hospitals', label: 'Hospitals', icon: '✚' },
  { id: 'assumptions', label: 'Assumptions', icon: '⚙' },
  { id: 'ranked', label: 'Ranked Recs', icon: '↑' },
  { id: 'sensitivity', label: 'Sensitivity', icon: '↔' },
  { id: 'cold-list', label: 'Cold List', icon: '❄' },
];

export function Layout({ view, setView, selectedOrgId, setSelectedOrgId, children }) {
  return html`
    <div className="min-h-screen flex bg-gray-50">
      <!-- Sidebar -->
      <aside className="w-60 bg-arul-700 text-white flex flex-col no-print">
        <div className="px-5 py-5 border-b border-arul-800">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-arul-500 flex items-center justify-center font-bold text-lg">A</div>
            <div>
              <div className="font-bold text-base leading-none">Arul Health</div>
              <div className="text-xs text-arul-100 mt-1">Channel Analysis</div>
            </div>
          </div>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1">
          ${NAV.map(item => html`
            <button
              key=${item.id}
              onClick=${() => { setView(item.id); setSelectedOrgId(null); }}
              className=${`w-full text-left px-3 py-2 rounded-md text-sm flex items-center gap-2.5 transition-colors ${
                view === item.id ? 'bg-arul-800 text-white font-medium' : 'text-arul-100 hover:bg-arul-800/50'
              }`}
            >
              <span className="text-base opacity-70">${item.icon}</span>
              <span>${item.label}</span>
            </button>
          `)}
        </nav>
        <div className="px-5 py-4 border-t border-arul-800 text-xs text-arul-100/70">
          <div>30 channels · live model</div>
          <div className="mt-1">v1.2 · 2026-06-03</div>
          <button onClick=${signOut} className="mt-3 text-arul-100/70 hover:text-white underline underline-offset-2">Sign out</button>
        </div>
      </aside>

      <!-- Main content -->
      <main className="flex-1 overflow-x-hidden">
        <div className="max-w-7xl mx-auto px-8 py-6">
          ${children}
        </div>
      </main>
    </div>
  `;
}
