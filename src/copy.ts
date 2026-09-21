/**
 * User-facing copy dictionary
 * Rule: All user-facing strings in src/copy.ts. English only.
 */

export const copy = {
  app: {
    title: 'Rihla AI',
    arabicMark: 'رحلة',
    tagline: 'Autonomous AI Travel for Pakistan and Beyond',
  },
  nav: {
    home: 'Home',
    discover: 'Discover',
    rihla: 'Rihla',
    trips: 'Trips',
    profile: 'Profile',
    dev: 'Dev & Tokens',
  },
  screens: {
    home: {
      title: 'Home',
      subtitle: 'Your travel stories & activity feed',
    },
    discover: {
      title: 'Discover',
      subtitle: 'Curated destinations & inspiration boards',
    },
    rihla: {
      title: 'Rihla AI Agent',
      subtitle: 'Conversational flight search & autonomous booking',
    },
    trips: {
      title: 'Connected Travel',
      subtitle: 'Browse trips, route rails, and join requests',
    },
    profile: {
      title: 'Profile',
      subtitle: 'Travel metrics, passport wallet, and account settings',
    },
    dev: {
      title: 'Dev Verification Sandbox',
      subtitle: 'Task-1 scaffold verification & token palette inspection',
      themeToggle: 'Toggle Theme (Light / Dark)',
      currentTheme: 'Current Theme:',
      light: 'Light',
      dark: 'Dark',
      systemTokens: 'Semantic Tokens (SPEC §3)',
      viewportNotice: 'Designed for 390×844 portrait viewport',
      mockSectionTitle: 'Typed Mock Data Inspection (SPEC §7)',
      mockSectionSubtitle: 'Raw list of typed fixtures imported directly into /dev',
      tabFlights: 'Flights',
      tabPosts: 'Posts',
      tabTrips: 'Trips',
      tabTravellers: 'Travellers',
      tabNotifications: 'Notifications',
      nonStop: 'Non-stop',
      oneStop: '1 stop',
      totalForTwo: 'Total (2 adults)',
      expiresIn: 'Expires in',
      checkFlag: 'Check (Low Conf.)',
      verifiedHost: 'Verified Host',
      bookableStripPrefix: 'Bookable Strip:',
      seatsFull: 'FULL',
      seatsRemaining: 'seats left',
    },
  },
  auth: {
    welcome: 'Welcome to Rihla AI',
  },
  kyc: {
    title: 'Identity Verification',
  },
} as const;

export type Copy = typeof copy;
