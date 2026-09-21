Ground truth
SPEC.md is the complete product spec. If a prompt and SPEC.md conflict, stop and ask.
Frontend prototype only: mock data, no network calls, no real APIs.
Styling
Colors ONLY via semantic tokens from src/theme/tokens.css (SPEC §3). Raw hex allowed only inside that file.
4pt spacing grid only (4/8/12/16/20/24/32). Screen horizontal padding: 16px.
Radii per SPEC §4. Shadows only on brand-gradient elements; everything else uses 1px borders.
Logical CSS properties only (inline-start/end), never left/right.
Type scale per SPEC §4. Prices, times, codes → JetBrains Mono + tabular-nums.
Layout
Design viewport 390×844 portrait. No desktop/tablet/landscape layouts.
Never draw fake status bars or notches — the OS provides them.
Fixed bars respect env(safe-area-inset-*). Bottom sheets: max-h 86%, radius 24 top, 34×4 grab handle.
Code
TypeScript strict. Primitives → src/components/ui, domain → src/components/domain, screens → src/screens//.
All user-facing strings in src/copy.ts. English only. Icons: lucide-react only.
No new dependencies without asking. Animations: CSS keyframes, wrapped in prefers-reduced-motion guards.
Verification — after EVERY task
Run the dev server.
Use the browser tool to screenshot every new/changed screen at 390×844 in light AND dark mode.
Check: tokens only, no overflow, touch targets ≥34px, dark mode legible.
Commit once: "task-N: ".