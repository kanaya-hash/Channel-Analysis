// Client-side password gate.
// Threat model: prevents casual access if the URL leaks. Hash is in JS — a determined
// attacker who reads source could try to brute-force, so use a strong password.
//
// To change the password: open this file, run `await sha256('your-new-password')` in
// the browser console, copy the result, replace EXPECTED_HASH below. Commit + push.

import { useState } from "react";
import { html } from "htm/react";

// SHA-256 of "arul-2026-channels"
// CHANGE THIS HASH before sharing the URL publicly with your team.
const EXPECTED_HASH = "c4da1416bafdc78365fd7bc6997f516992bc33da084fc33c206a1d3b3f4fdb02";

const STORAGE_KEY = "arul-channels-auth-v1";

async function sha256(text) {
  const buffer = new TextEncoder().encode(text);
  const hashBuf = await crypto.subtle.digest("SHA-256", buffer);
  return Array.from(new Uint8Array(hashBuf))
    .map(b => b.toString(16).padStart(2, "0"))
    .join("");
}

// Exposed for browser-console use: window.sha256
if (typeof window !== "undefined") window.sha256 = sha256;

export function isAuthed() {
  try {
    return localStorage.getItem(STORAGE_KEY) === EXPECTED_HASH;
  } catch (e) {
    return false;
  }
}

export function signOut() {
  try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
  location.reload();
}

export function AuthGate({ children }) {
  const [authed, setAuthed] = useState(isAuthed);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const hash = await sha256(password);
      if (hash === EXPECTED_HASH) {
        localStorage.setItem(STORAGE_KEY, hash);
        setAuthed(true);
      } else {
        setError("Incorrect password");
        setPassword("");
      }
    } catch (err) {
      setError("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  }

  if (authed) return children;

  return html`
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-arul-800 via-arul-700 to-arul-900 p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-arul-700 flex items-center justify-center font-bold text-xl text-white">A</div>
            <div>
              <div className="font-bold text-lg text-gray-900 leading-none">Arul Health</div>
              <div className="text-sm text-gray-500 mt-1">Channel Analysis</div>
            </div>
          </div>
          <h1 className="text-xl font-bold text-gray-900 mb-1">Sign in</h1>
          <p className="text-sm text-gray-500 mb-6">This platform is private. Enter the team password to continue.</p>
          <form onSubmit=${handleSubmit}>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
            <input
              type="password"
              autoFocus=${true}
              value=${password}
              onChange=${(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-arul-500 focus:border-arul-500 outline-none"
            />
            ${error ? html`<div className="mt-2 text-sm text-rose-700">${error}</div>` : null}
            <button
              type="submit"
              disabled=${loading || !password}
              className=${`mt-4 w-full px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                loading || !password
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  : 'bg-arul-700 text-white hover:bg-arul-800'
              }`}
            >
              ${loading ? 'Signing in…' : 'Sign in'}
            </button>
          </form>
          <p className="mt-6 text-xs text-gray-400 leading-relaxed text-center">
            Sensitive partner data — do not share the URL or password publicly.
          </p>
        </div>
        <p className="mt-4 text-center text-xs text-arul-100/70">
          Forgot the password? Ask Eshan or Kanaya.
        </p>
      </div>
    </div>
  `;
}
