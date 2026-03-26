# PLAN.md — Baby Sleep Monitor

## Stack
- Next.js 15 (App Router)
- Tailwind v4
- shadcn/ui
- TypeScript
- lucide-react
- recharts (sleep score history chart)

## Routes
- `/` — Landing page + app section
- `/blog` — Blog index
- `/blog/baby-sleep-monitor` — Full article from BLOG.md

---

## Page Sections

### 1. HERO SECTION (/)
- Full-width, py-24
- Headline: "Know every sound before your baby wakes you"
- Subheadline: "AI listens all night, classifies every sound, and gives you a sleep quality score so you can rest easy."
- CTA: shadcn `<Button size="lg">` → "Start Monitoring Free"
- Background: `#0F0F14` with subtle radial gradient (indigo glow)
- Baby monitor icon (lucide `Radio` or `Mic`) with animated pulse ring

### 2. FEATURES GRID
- 3-col desktop, 1-col mobile
- shadcn `<Card>` components
- Icons: Brain, BarChart2, Bell, Clock (lucide-react)
- Each: icon + title + 1-sentence description
- Dark card background `#1A1A2E`

### 3. APP SECTION — Live Monitor + History
Pre-populated with 5 demo nights (from DESIGN.md)

**Left panel: "Tonight's Session"**
- Start/Stop monitoring button
- Live sound classification badge (SILENCE / FUSSING / CRYING / COUGHING)
- Session duration timer
- Event count

**Right panel: "Sleep History"**
- recharts AreaChart of last 5 nights' scores
- Table of 5 demo nights with: date, score badge (color-coded), duration, event count

### 4. NIGHTLY TIMELINE
- Horizontal timeline bar for selected night
- Color-coded segments: green=silence, pink=fussing, red=crying, amber=cough
- Demo data pre-populated

### 5. BLOG SECTION
- `/blog` → list page with the single article
- `/blog/baby-sleep-monitor` → full article rendered from BLOG.md content (hardcoded as TSX string)
- Article with proper typography: prose class, frontmatter header

### 6. FOOTER
- Product name + tagline
- "Made by Jacobo with love ❤️"
- Link to /blog

---

## Data Model (TypeScript)

```typescript
type SoundClass = 'silence' | 'fussing' | 'crying' | 'coughing';

interface NightSession {
  id: string;
  date: string;         // "March 20"
  score: number;        // 0-100
  duration: string;     // "7h 12m"
  cryEvents: number;
  avgCryDuration: string; // "45s"
  peacePercent: number;
  highlights: string;   // human note
}
```

## Demo Data (5 nights)
From DESIGN.md — pre-loaded in a `lib/demo-data.ts` file.

## Color Palette (Tailwind custom in globals.css)
```css
--primary: #6366F1;     /* indigo */
--accent: #F472B6;      /* pink */
--bg: #0F0F14;
--surface: #1A1A2E;
--text: #F1F5F9;
```

## File Structure
```
app/
  layout.tsx          ← dark mode html class, global styles
  page.tsx            ← Hero + Features + App Section + Timeline
  blog/
    page.tsx          ← Blog index
    baby-sleep-monitor/
      page.tsx        ← Full article
components/
  hero.tsx
  features.tsx
  sleep-monitor.tsx   ← Live monitor UI (Web Audio API)
  sleep-history.tsx   ← History table + recharts chart
  sleep-timeline.tsx  ← Color-coded night timeline
  footer.tsx
lib/
  demo-data.ts        ← 5 pre-populated nights
  audio-classifier.ts ← Web Audio API + sound classification logic
```
