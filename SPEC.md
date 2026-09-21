# Rihla AI — Frontend Prototype Spec (Extracted)

Below is everything needed to build the clickable, English-only prototype — design system, components, screens, navigation, and mock behavior — with the PRD's strategy/legal/backend content stripped out. Two notes up front:

1. **Your `rihla-ui.html` paste cut off mid-way through the Home flow.** I have pixel-level detail for Onboarding (A) and KYC (B); flows C–H below are specified from the PRD's screen inventory + the design system's component patterns. Paste the rest of that file and I'll extract those at the same fidelity.
2. **Scope decision I made for you:** PRD says "four tabs" (Home, Discover, Rihla, Profile) but Connected Travel has 7 dedicated screens. I've spec'd a 5-slot tab bar with **Trips** as the 4th slot so Connected Travel has a home. Easy to change to a Home-section if you disagree.

---

## 1. Tech stack (React → APK path)

| Layer | Choice | Why |
|---|---|---|
| Framework | **Vite + React + TypeScript** | Fast, agent-friendly scaffold |
| Styling | **Tailwind CSS v4** (map tokens via `@theme`) | Design system is token-based; translates 1:1 |
| Routing | **react-router-dom** with `MemoryRouter` | No URL-bar issues inside an APK webview |
| State | **Zustand** | Booking state machine + session + theme |
| Icons | **lucide-react** | Matches the mockups' stroke style (round caps, ~2 stroke) |
| Animations | CSS keyframes first; framer-motion only if sheets/modals need physics | Keep bundle lean |
| APK | **Capacitor** | You said "React app" — this wraps it as a real Android app |

Fonts — bundle locally (offline APK), don't hotlink Google Fonts:
- `@fontsource/plus-jakarta-sans` (400/500/600/700/800) — primary
- `@fontsource/jetbrains-mono` (400/500/700) — numbers, document fields, timers
- `@fontsource/tajawal` (700) — only for the رحلة logo mark

APK build (after the app works in browser):
```bash
npm i @capacitor/core @capacitor/cli @capacitor/android
npx cap init RihlaAI com.rihla.ai --web-dir=dist
npm run build && npx cap add android && npx cap sync
npx cap open android   # → Android Studio → Build APK
```
Also: `viewport-fit=cover` + `env(safe-area-inset-*)` padding on top/bottom bars; don't render fake status bars (the mockups have them — the real OS provides one). Use `@capacitor/status-bar` to match theme.

*(If you'd ever rather go truly native, React Native + Expo is the alternative — but the entire design system here is CSS tokens, so Capacitor is the direct path.)*

---

## 2. How to drive Antigravity

Agentic IDEs do best with **scoped, verifiable tasks in dependency order**, and a spec file as ground truth.

**Setup:**
1. Save this document into the repo as `SPEC.md` before prompting.
2. Add a `RULES.md` (Antigravity reads these) with constraints: *"Always use semantic tokens from `src/theme/tokens.css` — never raw hex. 4pt spacing grid only. Mobile viewport 390×844, full-bleed. All copy in `src/copy.ts`. Use logical CSS properties (start/end), never left/right."* (The last one is free now and saves you the RTL retrofit the PRD warns about.)
3. Commit after every task so you can roll back when the agent breaks something.

**Task sequence (one prompt each):**
1. Scaffold: Vite + React + TS + Tailwind, fonts, tokens file, router, folder structure
2. UI primitives + a `/dev` kitchen-sink route rendering every component in light + dark (this is your verification surface — have the agent screenshot it at 390px after every change; Antigravity's browser tool can do this)
3. App shell: tab bar, app bar, safe areas, theme toggle
4. One flow per task, in this order: **Auth → Rihla agent + booking (the money flow — build first after primitives if you want the demo fastest) → Home → Discover → Profile → Trips/Connected → KYC → cross-cutting**
5. Final task: wire the mock agent state machine + demo script (§6) end-to-end

---

## 3. Design tokens (copy-paste)

```css
/* src/theme/tokens.css */
:root {
  /* Brand */
  --grad: linear-gradient(100deg,#F75AF7 0%,#883BF9 26%,#512DF9 48%,#2F87F3 74%,#03F7EC 100%);
  --grad-2: linear-gradient(135deg,#883BF9,#2F87F3); /* small fills: avatars, airline logos */

  /* Semantic — LIGHT */
  --bg:#F8F7FC;   /* page */
  --sf:#FFFFFF;   /* cards */
  --rs:#FFFFFF;   /* raised (toasts) */
  --sb:#F1EFF8;   /* subtle fill: chips, secondary buttons, KV rows */
  --tx:#16142A;   /* primary text */
  --t2:#514D66;   /* secondary text */
  --t3:#8A85A3;   /* tertiary / placeholder */
  --ln:#E3E0EE;   /* borders, dividers */
  --ls:#C9C5DA;   /* strong lines: grab handles */
  --ia:#7D44F5;   /* interactive accent (violet 600) */
  --aiq:#008680;  /* AI accent (cyan 600) */
  --soc:#DA3BDB;  /* social accent (fuchsia 500) */

  /* Status */
  --ok:#00A968;  --ok-bg:rgba(0,169,104,.18);
  --wn:#C17E00;  --wn-bg:rgba(193,126,0,.18);
  --er:#F83A5F;  --er-bg:rgba(248,58,95,.16);

  /* Effects */
  --shadow-brand: 0 6px 18px -6px rgba(136,59,249,.55);
  --ring: 0 0 0 3px rgba(147,111,255,.22);
}
.dark {
  --bg:#0B0A16; --sf:#16142A; --rs:#24223A; --sb:#1E1B33;
  --tx:#F1EFF8; --t2:#A8A3BF; --t3:#6D6885;
  --ln:#2A2743; --ls:#3A3750;
  --ia:#AC9AFF; --aiq:#39E2D8; --soc:#F865F7;
  --wn:#E49A22; --er:#FF7D89;
}
```

**Raw ramps** (for the Tailwind theme / one-off needs) — violet: `936FFF`·`7D44F5`·`642CCD`·`AC9AFF`; fuchsia: `F865F7`·`DA3BDB`; cyan: `39E2D8`·`00C5BC`·`00A49D`; azure: `368DFA`·`1D72D7`; neutrals (violet-cast): `F8F7FC`·`F1EFF8`·`E3E0EE`·`C9C5DA`·`A8A3BF`·`6D6885`·`3A3750`·`24223A`·`16142A`·`0B0A16`. Full 11-step scales are in the design-system file if the agent needs them — point it there.

**Avatar/logo gradient variants** (rotate for variety): `grad-2`, `#F75AF7→#883BF9`, `#2F87F3→#03F7EC`, `#512DF9→#F75AF7`, `#00C5BC→#368DFA`.

---

## 4. Type, spacing, radius scales

| Token | Size/Weight | Use |
|---|---|---|
| Display | 28px / 800 / −0.03em | Splash, onboarding headlines |
| H1 | 24px / 800 | Screen titles (auth) |
| H2 | 20px / 800 | Section headers, modal titles |
| H3 | 17px / 700 | Card titles |
| H4 | 15px / 700 | Row titles, buttons |
| Body | 15px / 400–500 | Default; chat bubbles 14.5px |
| Small | 13px | Captions, secondary |
| XS | 11.5px / 600–700 | Labels, pills 10.5px |
| Mono | JetBrains Mono, 13px / 500, +0.02em tracking | Prices/timers/doc fields/airport codes |
| Stat | 21px / 800, tabular-nums | Flight times; price 19px / 800 |

- **Spacing:** strict 4pt grid (4/8/12/16/20/24/32). Screen side padding 16.
- **Radius:** pills 99 · sheets 24 (top only) · modals 20 · cards 18 · buttons/inputs 14 · small buttons 11 · icon tiles/logo squares 8–11.
- **Shadow:** only brand elements get shadows (`--shadow-brand`); everything else uses borders.
- Dark mode must work everywhere — it's free if everything uses semantic tokens. Ship a toggle in Settings.

---

## 5. Component inventory (build all in `components/ui`)

| Component | Variants / key specs |
|---|---|
| **Button** | sm 38 / md 48 / lg 56 (full-width CTAs = lg). Primary = `--grad` + brand shadow; secondary = 1.5px accent outline; ghost; danger = `--er`; neutral = `--sb`; disabled = `--sb` bg + `--t3`, no shadow; loading = inline spinner |
| **Pill** | 10.5px/700, r99, tinted bg ~16% + matching text: neutral · brand · AI-cyan · success ✓ · warning · error · social |
| **FilterChip** | 11.5px/600, 7×12 pad; selected = brand tint + accent border + 700 |
| **Avatar** | 24/32/40/56/78; r50%; gradient fills; white initials 800; story ring: unseen = 4px fuchsia, seen = 3.5px `--ls` |
| **Card** | `--sf`, 1px `--ln`, r18–20; selected = accent border + 2px accent ring |
| **ListRow** | 34px icon tile (r11, `--sb`) + title/caption + chevron; `--ln` dividers |
| **Input** | 52px, r14, 1.5px border (`--ln` → `--ia` + ring on focus → `--er` on error); label 12.5/600 above; helper 11.5 below; disabled = `--sb`/`--t3` |
| **OTPInput** | 6 boxes 40×52, r12, mono 19/800; focused box = accent + ring |
| **Toggle** | 42×25 track, 20px knob; on = `grad-2` |
| **Segmented** | `--sb` track r12; active = `--sf` fill + soft shadow, 700 |
| **Stepper** | Bordered pill; − / count(800, tabular) / + |
| **TabBar** | `--sf`, top `--ln`; items = icon + 10px/700 label, active `--ia`; **center Rihla button: 50×50, r18, `--grad`, elevated −20px, brand shadow** |
| **FAB** | 54px circle, `--grad`, brand shadow; *listening* state = 2 expanding cyan pulse rings |
| **ChatBubble** | user: `--grad`, white, r18-18-6-18, max-w 80%; AI: `--sb`, r18-18-18-6 |
| **ThinkingDots** | 3 dots bobbing 1.2s stagger (violet→indigo→cyan) |
| **ChatBar** | r26 pill: input + attach + 34px gradient send circle; mic swaps to waveform bars in voice mode |
| **FlightCard** | header: 26px airline square (r8, gradient, 2-letter code) + name + reason badges; route grid: dep time 21/800 + code / center: duration + stops + line w/ plane dot / arr + code (+1d badge); footer: price 19/800 + "per person", **quote-expiry countdown (mono, warning)**, Select btn |
| **RouteRail** | vertical: origin dot (outline) → gradient line → dest dot (filled cyan); stop labels + sub-captions |
| **SeatsIndicator** | 8×8 r3 squares; filled = accent, free = `--ln` |
| **PostCard** | header (avatar, name, time, ⋯) · 4:5 image w/ bottom gradient + location overlay · actions (heart/comment/share, bookmark end) · optional **bookable strip CTA** |
| **StoryTray** | h-scroll; 40px ringed avatars + 9px truncated labels; first slot = "Your story +" |
| **MasonryTile** | 2-col masonry; image r13; caption overlay; save pill (8px/800, dark 60% bg) top-right |
| **BottomSheet** | r24 top, 34×4 grab handle, max-h 86%, dim backdrop + 3px blur |
| **Modal** | r20, centered, backdrop 50% |
| **KVRow** | `--sb` r9; key 11/600 `--t3` uppercase; value **mono** 13/500; flagged = warning tint + outline + "Check" pill |
| **Skeleton** | shimmer sweep 1.4s (`--sb`→`--ln`→`--sb`) |
| **ProgressBar** | 4px track `--ln`, `--grad` fill |
| **ScanFrame** | ~1.55:1; 4 cyan corners (3px); scan line sweeping 16%↔84%, 2.4s; MRZ mono text preview inside |
| **VoiceOrb** | 120px `--grad` circle, 60px glow, 2 expanding cyan rings |
| **EmptyState** | 74px icon tile r26 + headline + body + CTA |
| **Toast** | `--rs`, `--ln` border, r14, icon+msg, top-anchored |
| **AppBar** | back button (32px circle `--sb`) + title 16/800 + actions w/ notification dot |

---

## 6. Navigation & screens

**App shell:** 5-slot tab bar — **Home · Discover · [RIHLA center FAB] · Trips · Profile**. No tablet/landscape. Bottom sheets and modals for sub-flows; full-screen push for post detail, trip detail, settings.

### Flow A — Onboarding & Auth (7 screens) ✅ full fidelity
1. **Splash** — dark, رحلة logo (Tajawal, gradient text) + "RIHLA AI" spaced wordmark + loading bar
2. **Value carousel** — 3 slides (gradient illustration block, headline, dots, *Get started*, *Skip*)
3. **Role selection** — cards: Traveller (selected) / Captain / Business, radio circles *(prototype: visual only, all continue as Traveller)*
4. **Phone entry** — 🇵🇰 +92 prefix field, Terms/Privacy line, divider, Continue with Apple / Google
5. **OTP** — 6 boxes, resend timer (00:24), **error state**: "That code didn't match. 2 attempts left." *(mock: any code works, "123456" fast-path)*
6. **Profile setup** — avatar + edit, display name, handle w/ ✓ Available, home airport (LHE — Lahore Allama Iqbal Intl)
7. **Interest capture** — multi-select emoji chips (🏔 Mountains, 🕌 Umrah & Ziyarat, 🏙 City breaks…), progress bar, Skip
8. **Notification primer** — benefit-led ("Don't miss a fare drop"), Turn on / Not now

### Flow B — KYC (6 screens) ✅ full fidelity
1. **Tier explainer** — gradient banner "Unlock Connected Travel" + benefits list (verified badge, 4× acceptance, 9-pax limit) + privacy note
2. **Guided capture** — dark camera; ScanFrame + MRZ text; live quality pills (✓ Edges found · ✓ In focus · ⚠ Reduce glare); auto-shutter ring; *Enter manually* / *Flash*
3. **Capture failed** — blurred frame, red corners, error card ("Too blurry to read…"), Retake / manual entry
4. **Liveness** — oval frame, "Turn your head slowly left", 3 progress segments
5. **Review extracted** — KVRows mono: SURNAME ASGHAR, GIVEN NAMES MUHAMMAD JUNAID, DOC AB1234567, DOB, NATIONALITY; **EXPIRY flagged w/ "Check" pill**; Edit / Confirm
6. **Approved** — success shield, "document photo has been deleted" privacy note, *Browse trips* CTA

### Flow C — Home (5)
Feed (story tray + posts w/ bookable strips + system cards: booking reminders, join-request activity) · Post detail · Comments · Composer · Story viewer. **Reverse-chronological, no ML ranking.**

### Flow D — Discover (4)
Masonry board (search bar, category chips, 2-col tiles w/ saves) · Pin/destination detail · Collection · Search w/ filters.

### Flow E — Rihla agent (11) ← **the demo centerpiece**
Chat (bubbles, thinking dots, inline FlightCards, chat bar) · Voice mode (orb, waveform, live transcript) · Results sheet ("See all 47") · Filters · Fare detail (baggage, fare rules, refundability) · **Passenger sheet** (per-pax fields; 3 fill paths: Scan / Saved traveller / Manual) · Document scan (reuse ScanFrame) · Scan review (confidence-flagged KVRows) · **Confirmation review** (all fields **monospace, exact transmitted case**, flagged fields first, warning that airlines charge for name changes; *Looks right* / *Edit*) · Payment sheet (Google Pay default, card, JazzCash, Easypaisa, bank transfer w/ reference) · Booking success (PNR, e-ticket numbers, add-to-wallet, share, "trip created").
**Extra states:** issuing progress ("Confirming with airline… don't close"), price-changed interstitial, issuance-failure (support handoff + refund guarantee — not a generic toast).

### Flow F — Profile (8)
Own profile — **travel metrics header, not vanity metrics**: countries (filled world map), total distance, cities, next-trip card, trust badges; follower counts one row down, smaller; Trips grid / timeline toggle · Other profile · Trip archive · Map view · Saved boards · Documents wallet (saved travellers, encrypted badge) · Edit profile · Settings (theme toggle, notification prefs, logout).

### Flow G — Connected Travel (7)
Browse trips (RouteRail, dates, SeatsIndicator) · Trip detail (host, members, cost-split calculator, safety panel, Request to join) · Create trip · Join request · Host request management · Trip group chat · Safety panel (SOS, live-location share — non-negotiable per PRD).

### Flow H — Cross-cutting (3)
Notifications · Report flow · Support/help.

---

## 7. Mock agent (drives Flow E)

Persist a booking-intent state machine (user who force-quits returns where they left):

```
draft → searching → options_presented → selected → collecting_passengers
      → awaiting_review ⇄ editing → repricing → payment → issuing → confirmed | failed
```

**Scripted demo sequence** (deterministic, ~45s):
1. User: *"Karachi to Jeddah on the 12th, back a week later, two of us"* → agent extracts → thinking dots → streamed text: "Karachi (KHI) → Jeddah (JED), 12 Oct, return 19 Oct, 2 adults, economy. Searching…"
2. 3–5 FlightCards stream in (<2.5s feel), each with a one-line reason: "Cheapest with checked bag" / "Only non-stop" / "Fastest"; price in **PKR**; visible expiry countdown; "See all 47" opens the sheet
3. Tap card → one-sentence restatement → passenger sheet → **Scan** (2s scan animation → pre-filled fields)
4. Review → expiry flagged → *Looks right* → "Re-checking price…" → price holds
5. Payment sheet → mock pay → issuing 3s → **success: PNR SKY7Q2**, e-tickets, add-to-wallet
6. Trip object created → appears in Profile + Home feed

**Mock data (`src/mocks/`):** airlines PIA, Airblue, Serene, Saudia, Emirates, Qatar (2-letter codes in gradient squares); routes KHI/LHE/ISB ⇄ JED/DXB/ISB; realistic times/durations/stops/baggage; prices Rs 48,000–185,000 total; posts with bookable places (Hunza, Skardu, Dubai); Connected trips w/ hosts + seats; travellers incl. one low-confidence doc field.

---

## 8. Explicitly out of scope (tell the agent NOT to build)

Real APIs/auth/OCR/payments · hotels, Umrah packages, study-abroad, visas · Captain, Company/Staff · video/Reels, ranked feed · Arabic/Urdu strings & RTL screens (logical CSS props only) · tablet/landscape · offline beyond cached feed · any backend.
