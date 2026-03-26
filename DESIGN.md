# DESIGN.md — Baby Sleep Monitor

## 1. HERO

- **Headline:** Know every sound before your baby wakes you
- **Subheadline:** AI listens all night, classifies every sound, and gives you a sleep quality score so you can rest easy.
- **Primary CTA:** Start Monitoring Free

---

## 2. FEATURES

| Icon (lucide-react) | Feature | Description |
|---|---|---|
| `Brain` | AI Sound Detection | Instantly classifies crying, fussing, coughing, and silence with 94%+ accuracy. |
| `BarChart2` | Sleep Quality Score | Every night gets a 0–100 score with a breakdown of peaceful vs. unsettled time. |
| `Bell` | Smart Alerts | Get notified only for real crying — not every shuffle or whimper. |
| `Clock` | Nightly Timeline | A visual timeline of your baby's night, color-coded by sound type. |

---

## 3. VISUAL

- **Primary:** `#6366F1` (Indigo — calm, trustworthy, modern)
- **Accent:** `#F472B6` (Pink — warm, baby-appropriate without being kitsch)
- **Background:** `#0F0F14` (Near-black — dark-first, reduces eye strain for bleary 3am parents)
- **Surface:** `#1A1A2E` (Dark navy card surfaces)
- **Text:** `#F1F5F9` (Off-white)
- **Mode:** Dark-first

---

## 4. EMPTY STATE

When no monitoring session has been recorded yet:

- Centered baby monitor icon (soft glow, animated pulse)
- Headline: "Your nights are quiet — for now 👶"
- Subtext: "Tap 'Start Monitoring' to begin your first sleep session. We'll classify every sound so you don't have to."
- Big indigo CTA button: **Start Your First Session**
- Soft background: subtle starfield or moon graphic

---

## 5. DEMO DATA (pre-populated)

Five realistic past nightly sessions:

1. **Night 1 — March 20** | Score: 88/100 | 7h 12m | 3 cry events (avg 45s), 94% silence
2. **Night 2 — March 21** | Score: 62/100 | 5h 48m | 11 cry events (avg 2m 10s), possible colic window 2am–3:30am
3. **Night 3 — March 22** | Score: 74/100 | 6h 30m | 6 cry events, 1 cough cluster at 4:15am
4. **Night 4 — March 23** | Score: 91/100 | 7h 55m | 1 cry event (28s), 98% silence — best night!
5. **Night 5 — March 24** | Score: 79/100 | 6h 45m | 4 cry events, 2 fussing periods, woke at 5:30am

---

## 6. TONE

- **Calm** — no alarm-red, no panic design
- **Clinical-warm** — trustworthy like a medical device, but with pink/indigo softness
- **Minimal** — parents are exhausted; every screen must be scannable in 3 seconds
- **Reassuring** — the whole vibe says "everything is fine, we're watching"
- **Night-optimized** — built for 3am half-awake squinting at a phone
