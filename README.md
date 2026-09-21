# Rihla AI (رحلة) — Frontend Prototype

Autonomous AI flight booking & Connected Travel prototype for Pakistani and regional travellers. Built with React 19, TypeScript (strict), Vite, and Tailwind CSS using a strict token-based design system mapped to SPEC.md.

---

## 1. Run Instructions

### Prerequisites
- Node.js 18+ & npm

### Development Server
```bash
npm install
npm run dev
```
Open your browser at the reported local URL (e.g. `http://localhost:3012`).  
**Design Viewport**: Mobile viewport **390 × 844** (iPhone 14 / modern smartphone portrait).

### Production Build
```bash
npm run build
```
Runs `tsc -b` (strict TypeScript check) followed by `vite build`.  
- **Zero build errors**
- Outputs minified CSS (`~187 kB`, `~49 kB` gzip) and JS bundles (`~877 kB`, `~213 kB` gzip) along with locally bundled fonts.

---

## 2. 45-Second Demo Script (SPEC §7)

Deterministic scripted walkthrough of the core "money flow":

1. **User Query & Search Stream**  
   Prompt: *"Karachi to Jeddah on the 12th, back a week later, two of us"*  
   Agent extracts parameters (KHI → JED, 12 Oct – 19 Oct, 2 adults, economy), shows thinking dots, and streams the restatement.
2. **Flight Options**  
   FlightCards stream in with reason badges (*"Cheapest with checked bag"*, *"Only non-stop"*, *"Fastest"*), prices in PKR, and live quote-expiry countdowns.
3. **Card Selection & Scan Path**  
   User taps the KHI → JED flight card → Passenger sheet opens → User selects the **Scan document** path → 2-second scan animation sweeps MRZ text and pre-fills passenger details.
4. **Confirmation Review & Repricing**  
   User reviews extracted details with monospace uppercase formatting; the document expiry date is flagged with a warning "Check" pill. User taps *"Looks right, continue"* → Agent performs live price check (*"Re-checking price..."*) → Price holds.
5. **Payment & Issuance**  
   Payment sheet opens with **Google Pay** selected by default (along with Card, JazzCash, Easypaisa, and Bank Transfer). User taps *"Pay Rs 148,000"* → 3-second issuing state (*"Confirming with airline… don't close"*) → **Success screen: PNR SKY7Q2**, e-ticket numbers, add to wallet, and confirmation.
6. **Persistence Across Tabs**  
   The newly created trip is immediately persisted in the local state machine and rendered on both the **Profile** screen (Next Trip card & timeline) and the **Home feed** (booking reminder banner).

---

## 3. `/dev` Demo Controls List

Visit `/dev` in the application to access the kitchen-sink verification workbench and state controls:

### Theme & Session Controls
- **Theme Toggle**: Switch between **Light** and **Dark** modes. Instantly toggles the `.dark` class on `<html>` and swaps all semantic CSS variables.
- **Session Status Badge**: Displays current `onboarded` boolean status.
- **Skip Onboarding Button**: Sets `onboarded: true` and navigates directly to `/home`.
- **Reset Session Button**: Clears persisted onboarding and user profile state, returning to `/`.
- **KYC Verified Flag Toggle**: Toggles `verified: true | false` to test the gate between the Connected Travel KYC teaser banner and the active *"Request to join"* modal.

### Demo Edge-Case Toggles
- **Force Price-Changed**: When enabled, the repricing step simulates a airline fare increase from Rs 68,500 to Rs 74,200 with an accept/re-select interstitial.
- **Force Failed Issuance**: When enabled, the ticketing step simulates airline booking rejection and presents a dedicated support handoff card with instant refund guarantee.
- **Force KYC Capture Failure**: When enabled, the document scanning step simulates blur/glare failure with an error card and retake guidance.

### Quick State Jumps
- **Jump to Repricing**: Jumps the booking engine directly to the repricing verification step.
- **Jump to Price Changed**: Jumps to the price-changed alert sheet.
- **Jump to Payment**: Jumps to the payment selection sheet.
- **Jump to Issuing**: Jumps to the issuing progress animation.
- **Jump to Confirmed**: Jumps to the booking success confirmation with PNR `SKY7Q2`.
- **Jump to Failed**: Jumps to the booking issuance failure card.
- **KYC Step Jumps**: Direct links to Tier Explainer, Guided Camera Capture, Capture Failed, Liveness Check, Review Extracted, and Approved screens.
- **Reset Booking Store**: Resets the booking state machine to `draft` and clears demo bookings.

### Primitives & Domain Component Playground
- **Batch 1 Primitives**: Button (sm/md/lg, primary/secondary/neutral/ghost/danger), Pill, FilterChip, Avatar, Card, ListRow, Input, OTPInput (6-digit), Toggle, Segmented control, Stepper.
- **Batch 2 Primitives**: TabBar, FAB, ChatBubble (user & AI), ThinkingDots, ChatBar, BottomSheet, Modal, KVRow, Skeleton, ProgressBar, EmptyState, Toast, AppBar.
- **Domain Components**: FlightCard, RouteRail, SeatsIndicator, PostCard, StoryTray, MasonryTile, ScanFrame, VoiceOrb, LogoMark.
- **Mock Data Inspector**: Interactive inspection tabs for Flights, Community Posts, Connected Trips, Saved Travellers, and Notifications.

---

## 4. Design & Motion System Compliance

- **Semantic Tokens Only**: All colors use CSS variables from `src/theme/tokens.css`. Zero raw hex values outside `tokens.css`.
- **Logical Properties**: Uses CSS logical properties (`inset-inline-start/end`, `ms-*`, `me-*`, `ps-*`, `pe-*`) across all components to ensure full bi-directional and RTL readiness.
- **Strict 4pt Spacing Grid**: All paddings, margins, and gaps adhere to 4/8/12/16/20/24/32 increments.
- **Accessibility & Touch Targets**: All interactive elements maintain a minimum hit target of ≥ 34px.
- **Motion Safety**: Global `@media (prefers-reduced-motion: reduce)` rules suppress all transitions and CSS keyframe animations across the app.

---

## 5. Android APK Build & Capacitor Packaging

Rihla AI is packaged as an Android application using **Capacitor 8** with edge-to-edge support, dynamic status bar theming, and full keyboard-aware viewport adjustment.

### App Specifications
- **App Name**: `Rihla AI`
- **Application ID / Package**: `com.rihla.ai`
- **Version**: `0.1.0` (`versionCode 1`, `versionName "0.1.0"`)
- **Launcher Icon**: Gradient رحلة mark on `#0B0A16` dark background exported across all Android mipmap densities (`mdpi`, `hdpi`, `xhdpi`, `xxhdpi`, `xxxhdpi`) including adaptive foreground and legacy round icons.

### Prerequisites
1. **Node.js**: 18+ and npm.
2. **JDK (Java Development Kit)**: JDK 17 or JDK 21 (bundled automatically with Android Studio in `jbr/`, or standalone OpenJDK 17/21). Set `JAVA_HOME` pointing to your JDK installation.
3. **Android Studio**: Android Studio (Koala / Ladybug or newer recommended) with Android SDK Build-Tools 34+ / 36 and Android SDK Platform 34+.
4. **Android SDK Command-line Tools** & Platform-Tools (`adb`).

### Step-by-Step Build Instructions via Android Studio

1. **Build Web Bundle & Sync Native Assets**:
   ```bash
   npm run build
   npx cap sync
   ```
2. **Open the Android Project**:
   - Launch **Android Studio**.
   - Select **Open...** from the welcome screen (or **File > Open**).
   - Choose the `android/` directory inside this repository (`c:\Users\j\Documents\rihla-ai\android`).
3. **Wait for Gradle Sync**:
   - Allow Android Studio to complete initial Gradle indexing and dependencies download.
4. **Build Debug APK**:
   - From the top menu, select **Build > Build Bundle(s) / APK(s) > Build APK(s)**.
   - Alternatively, open the **Terminal** tab in Android Studio and run:
     ```bash
     ./gradlew assembleDebug
     ```
5. **APK Output Location**:
   The generated debug APK will be located at:
   ```text
   android/app/build/outputs/apk/debug/app-debug.apk
   ```

### Running on a Connected Android Device or Emulator

1. Connect your Android device via USB with **USB Debugging** enabled (or start an Android Virtual Device (AVD) from Android Studio's **Device Manager**).
2. Click the green **Run 'app'** button in the Android Studio toolbar (`Shift + F10`), or run:
   ```bash
   npx cap run android
   ```
   or directly install via ADB:
   ```bash
   adb install android/app/build/outputs/apk/debug/app-debug.apk
   ```

### On-Device Checks & Native Behavior
- **Edge-to-Edge & Status Bar**:
  - `@capacitor/status-bar` initializes with overlay mode enabled (`StatusBar.setOverlaysWebView({ overlay: true })`), enabling edge-to-edge drawing under system bars.
  - Status bar foreground icon style dynamically follows the active app theme (`Style.Dark` with light icons in dark cockpit mode; `Style.Light` with dark icons in light pearl mode).
- **Navigation & Gesture Bar**:
  - The bottom `TabBar` incorporates `calc(env(safe-area-inset-bottom, 8px) + 4px)` padding, ensuring all navigation tabs and the elevated center AI mark remain clear of Android navigation buttons and the gesture navigation pill.
- **Keyboard Docking & ChatBar (`adjustResize`)**:
  - `AndroidManifest.xml` configures `android:windowSoftInputMode="adjustResize"` on `.MainActivity`.
  - Combined with dynamic viewport sizing (`h-[100dvh]`), opening the on-screen virtual keyboard resizes the viewport rather than panning, keeping the docked `ChatBar` in `RihlaScreen` and `TripChatScreen` directly accessible above the keyboard without covering messages.

