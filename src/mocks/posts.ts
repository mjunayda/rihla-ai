import { Post, Author } from '@/types';

export type AuthorKey = 'ZARA' | 'FATIMA' | 'IMRAN' | 'SANA' | 'BILAL' | 'AYESHA';

export const mockAuthors: Record<AuthorKey, Author> = {
  ZARA: {
    id: 'user-zara',
    name: 'Zara Khan',
    handle: '@zara.explores',
    initials: 'ZK',
    gradientVariant: 'grad-2',
  },
  FATIMA: {
    id: 'user-fatima',
    name: 'Fatima Ahmed',
    handle: '@fatima.wanders',
    initials: 'FA',
    gradientVariant: 'gradient-fuchsia-violet',
  },
  IMRAN: {
    id: 'user-imran',
    name: 'Imran Tariq',
    handle: '@imran_peaks',
    initials: 'IT',
    gradientVariant: 'gradient-azure-cyan',
  },
  SANA: {
    id: 'user-sana',
    name: 'Sana Malik',
    handle: '@sana.footsteps',
    initials: 'SM',
    gradientVariant: 'gradient-indigo-fuchsia',
  },
  BILAL: {
    id: 'user-bilal',
    name: 'Bilal Asghar',
    handle: '@bilal_nomad',
    initials: 'BA',
    gradientVariant: 'gradient-cyan-azure',
  },
  AYESHA: {
    id: 'user-ayesha',
    name: 'Ayesha Siddiqui',
    handle: '@ayesha.travels',
    initials: 'AS',
    gradientVariant: 'grad-2',
  },
};

export const mockPosts: Post[] = [
  {
    id: 'POST-001',
    author: mockAuthors.ZARA,
    location: 'Hunza',
    country: 'Pakistan',
    caption:
      'Golden autumn arrived at Karimabad early this morning. The apricot orchards are fiery orange against the snow-capped peak of Rakaposhi (7,788m). Sitting with a warm cup of salted walnut tea and freshly baked Phitti bread. If you visit Northern Pakistan this October, take the Nagar viewpoint trail at sunrise.',
    likeCount: 428,
    commentCount: 36,
    timestamp: '2h ago',
    bookableStrip: {
      destination: 'Hunza Valley (via Gilgit)',
      route: 'ISB → GIL / KHI → GIL',
      startingPricePKR: 46000,
      ctaText: 'Plan Hunza Trip',
    },
  },
  {
    id: 'POST-002',
    author: mockAuthors.IMRAN,
    location: 'Skardu',
    country: 'Pakistan',
    caption:
      'Standing amidst the cold desert of Sarfaranga. Where else in the world do sub-zero sand dunes meet towering glacial mountains and the icy waters of the Indus River? The road from Jaglot was pristine today, and the night sky here has zero light pollution.',
    likeCount: 894,
    commentCount: 52,
    timestamp: '4h ago',
    bookableStrip: {
      destination: 'Skardu Cold Desert',
      route: 'LHE → KDU / ISB → KDU',
      startingPricePKR: 52000,
      ctaText: 'Explore Skardu Flights',
    },
  },
  {
    id: 'POST-003',
    author: mockAuthors.FATIMA,
    location: 'Dubai',
    country: 'United Arab Emirates',
    caption:
      'Sunset along Al Seef creek, smelling saffron and oud wafting from the old souk. Took an abra boat ride across to Deira for just 1 AED. Dubai’s historic district retains an unforgettable charm away from the skyscraper rush.',
    likeCount: 312,
    commentCount: 19,
    timestamp: '6h ago',
    bookableStrip: {
      destination: 'Dubai International (DXB)',
      route: 'KHI → DXB direct',
      startingPricePKR: 48000,
      ctaText: 'View Dubai Fares',
    },
  },
  {
    id: 'POST-004',
    author: mockAuthors.SANA,
    location: 'Istanbul',
    country: 'Turkey',
    caption:
      'The morning call to prayer echoing between Sultanahmet and the Hagia Sophia through the autumn fog is deeply moving. Grabbed warm simit with çay from a street cart and watched the ferries glide across the Bosphorus strait into Karaköy.',
    likeCount: 651,
    commentCount: 44,
    timestamp: '8h ago',
    bookableStrip: {
      destination: 'Istanbul Airport (IST)',
      route: 'LHE → IST / KHI → IST',
      startingPricePKR: 118000,
      ctaText: 'Book Istanbul Getaway',
    },
  },
  {
    id: 'POST-005',
    author: mockAuthors.BILAL,
    location: 'Hunza',
    country: 'Pakistan',
    caption:
      'Crossing the suspension bridge at Hussaini over the turquoise Hunza River. The breeze coming off the Passu Cones is crisp and exhilarating. Highly recommend sturdy boots and checking the local jeep cooperatives before setting out toward Attabad Lake.',
    likeCount: 520,
    commentCount: 28,
    timestamp: '14h ago',
  },
  {
    id: 'POST-006',
    author: mockAuthors.AYESHA,
    location: 'Dubai',
    country: 'United Arab Emirates',
    caption:
      'Night stroll through Dubai Design District (d3) followed by artisanal Karak chai with cardamom. The creative scene here is booming with local Pakistani and Middle Eastern designers collaborating on sustainable fashion.',
    likeCount: 275,
    commentCount: 15,
    timestamp: '1d ago',
  },
  {
    id: 'POST-007',
    author: mockAuthors.IMRAN,
    location: 'Skardu',
    country: 'Pakistan',
    caption:
      'Reflections on Lower Kachura Lake (Shangrila Resort). The red-roofed pagoda villas mirrored into glass-calm alpine water framed by yellow poplar trees. If you’re coming for photography, early morning light before 07:30 is essential.',
    likeCount: 760,
    commentCount: 41,
    timestamp: '1d ago',
  },
  {
    id: 'POST-008',
    author: mockAuthors.ZARA,
    location: 'Istanbul',
    country: 'Turkey',
    caption:
      'Lost inside the labyrinth of the Grand Bazaar (Kapalıçarşı). Wandering past centuries-old ceramic lanterns, handwoven kilims, and pistachio Turkish delight. The shopkeepers always welcome you with hospitality and a story.',
    likeCount: 489,
    commentCount: 31,
    timestamp: '2d ago',
  },
];
