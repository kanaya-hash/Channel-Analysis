# Refresh agent — how to keep channel data fresh

The platform's data (in `src/data.js`) is a snapshot. As you have new meetings, get new replies from cold orgs, or surface new contacts, you'll want to update the platform.

The **refresh agent** automates that.

## How to invoke

In any Claude session (Claude Code, claude.ai, etc.) where this project is available, type:

```
/refresh-channels
```

The agent will:

1. Read the current `src/data.js`
2. Sweep your **Gmail / Granola / Calendar / Linear** for activity on each of the 30 tracked channels since each org's `lastUpdatedAt`
3. Detect changes:
   - Cold orgs that responded → bump engagement
   - Meetings that happened → set to "Met"
   - Disclosed reach numbers → update `reach`
   - New contacts surfaced → add to `contacts[]` (hospitals)
   - Pilot stage progression → update `pilotStage`
4. **Show you a diff table** of proposed updates
5. **Wait for your confirmation** before writing
6. Apply changes surgically via `Edit` (preserves file formatting)
7. Suggest new channels if it spotted any (e.g., a new NM service line, a new hospital domain)
8. Update each modified org's `lastUpdatedAt` to today

## What gets updated (and what doesn't)

| Updated automatically | Never touched |
|---|---|
| `engagement` | `scoring` (your judgment, not the agent's) |
| `status` | `revenue` / `expenses` / `netAssets` (annual 990 data — refresh once a year) |
| `reach` (only if org directly disclosed) | `rationale` (your strategic call) |
| `contacts[]` (hospitals) | `id` (never renumber) |
| `pilotStage` (hospitals) | One Mission (id 4 — declined) |
| `lastUpdatedAt` | Template (id 999 — sandbox) |

## Conservative rules baked in

- **Auto-replies don't bump engagement** — "out of office" doesn't count
- **Single-word replies don't bump engagement** — "thanks" doesn't count
- **Reach changes require direct quotes** — Eshan's recall doesn't count; needs a transcript or email quote from the org
- **The agent asks before writing** — you can say "no" or "partial"

## After running

The platform's localStorage cache for sliders persists, so your tweaked assumptions stay set across refreshes. Hard reload to see updated channels:

```bash
cd /Users/kanayamehta/arul-health-channel-platform
python3 server.py 8000
# open http://localhost:8000
```

## Scheduling it (later)

Once you've run `/refresh-channels` manually a few times and you're confident the diffs it produces are reliable, you can wrap it in the `scheduled-tasks` MCP to run weekly. That's a separate setup — ask in any Claude session once you're ready.

## Manual edits are still fine

If you just want to update one org without running the full sweep, ask Claude in any session:

> "Bear Necessities replied today — bump engagement to 4, status: 'Replied 6/15, scheduling meeting for week of 6/22'"

I'll edit the entry directly. The platform reloads instantly.

## Removing the refresh command

If you want to disable it, delete `.claude/commands/refresh-channels.md`.
