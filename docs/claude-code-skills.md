# Claude Code skills used for this site

Installed into `~/.claude/skills/` on 2026-12-22 for the motion, typography and branding pass. Each was read in full before installing; none runs code on install. To reinstall the same versions:

| Skill | Source (pinned commit) | Contents |
| --- | --- | --- |
| frontend-design | [anthropics/skills](https://github.com/anthropics/skills/tree/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/frontend-design) `skills/frontend-design` | Guidance only |
| webapp-testing | [anthropics/skills](https://github.com/anthropics/skills/tree/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/webapp-testing) `skills/webapp-testing` | Guidance, Playwright examples, `scripts/with_server.py` (starts local servers only) |
| web-design-guidelines | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills/tree/18e8440f8e9eebe072fe1617bf19af957e942a97/skills/web-design-guidelines) `skills/web-design-guidelines` | Guidance; rules file [web-interface-guidelines@434b7f9](https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/command.md) saved as `references/command.md` |
| react-best-practices | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills/tree/18e8440f8e9eebe072fe1617bf19af957e942a97/skills/react-best-practices) `skills/react-best-practices` | Guidance (rule files) |

```sh
A=c82f95bc9d46711013adb11f692bcd915f559ce0
V=18e8440f8e9eebe072fe1617bf19af957e942a97
tmp=$(mktemp -d)
git clone -q https://github.com/anthropics/skills "$tmp/a" && git -C "$tmp/a" checkout -q $A
git clone -q https://github.com/vercel-labs/agent-skills "$tmp/v" && git -C "$tmp/v" checkout -q $V
mkdir -p ~/.claude/skills
cp -R "$tmp/a/skills/frontend-design" "$tmp/a/skills/webapp-testing" ~/.claude/skills/
cp -R "$tmp/v/skills/web-design-guidelines" "$tmp/v/skills/react-best-practices" ~/.claude/skills/
mkdir -p ~/.claude/skills/web-design-guidelines/references
curl -fsSL https://raw.githubusercontent.com/vercel-labs/web-interface-guidelines/434b7f91364665f2f733b310ec54809bf8f37937/command.md \
  -o ~/.claude/skills/web-design-guidelines/references/command.md
```

Not installed: no motion, SVG or branding skill from these sources added anything the four above and the Motion documentation did not already cover.

## Design decisions recorded

- Monogram: three directions drawn (stencil fold, single stroke, carved block); the carved block won: the N exists only as negative space and stays legible at 16 px. Source of truth: `src/components/monogram.tsx`.
- Arabic type: IBM Plex Sans Arabic, after confirming in the browser that thmanyah.com sets its Arabic in it (Lyon Arabic, its other face, is commercial). Compared against Alexandria, Readex Pro, Beiruti, Noto Kufi, Rubik, Zain, Markazi Text, Noto Naskh and Vazirmatn.
- Motion language: "carving", from the monogram. The splash cuts the N's counters; section cards open with an upward clip; the splash exit reuses the circle of the theme change.
