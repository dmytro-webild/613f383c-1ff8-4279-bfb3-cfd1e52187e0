export interface TicketTier {
  id: string;
  name: string;
  price: number;
  available: number;
  description: string;
  perks: string[];
}

export interface EventItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  date: string;
  time: string;
  venue: string;
  city: string;
  image: string;
  priceStart: number;
  featured?: boolean;
  upcoming?: boolean;
  description: string;
  lineup: string[];
  tiers: TicketTier[];
}

export interface CategoryItem {
  id: string;
  name: string;
  icon: string;
  count: number;
  description: string;
  image: string;
}

export interface TicketOrder {
  orderId: string;
  ticketId: string;
  eventTitle: string;
  eventDate: string;
  eventVenue: string;
  customerName: string;
  customerEmail: string;
  isGuest: boolean;
  tierName: string;
  quantity: number;
  totalPaid: number;
  purchaseDate: string;
  status: 'valid' | 'scanned' | 'refund_requested' | 'refunded';
  qrCode: string;
  seatInfo?: string;
}

export interface RefundClaim {
  claimId: string;
  orderId: string;
  ticketId: string;
  eventTitle: string;
  customerEmail: string;
  reason: string;
  amount: number;
  submittedAt: string;
  status: 'submitted' | 'under_review' | 'approved' | 'rejected' | 'processed';
  timeline: { step: string; timestamp: string; note: string }[];
}

export const MOCK_CATEGORIES: CategoryItem[] = [
  {
    id: 'concerts',
    name: 'Concerts & Live Bands',
    icon: 'Music',
    count: 24,
    description: 'Arena tours, stadium shows, intimate acoustic sets, and international headliners.',
    image: 'https://img.b2bpic.net/free-photo/streaky-light-patterns-black-surface-backdrop_23-2148055568.jpg',
  },
  {
    id: 'electronic',
    name: 'EDM & Nightlife Festivals',
    icon: 'Zap',
    count: 18,
    description: 'Multi-day rave experiences, synth lasers, world-famous DJs and bass stages.',
    image: 'https://img.b2bpic.net/free-photo/concert-celebration_23-2151953447.jpg',
  },
  {
    id: 'theater',
    name: 'Theater & Performing Arts',
    icon: 'Drama',
    count: 12,
    description: 'Broadway productions, classical symphony halls, ballet, and opera galas.',
    image: 'https://img.b2bpic.net/free-photo/interior-national-art-museum-bucharest-romania-golden-details-marble-painting_1268-19833.jpg',
  },
  {
    id: 'tech-summit',
    name: 'Tech & Creator Summits',
    icon: 'Cpu',
    count: 15,
    description: 'Keynotes, developer hackathons, web3 expos, and design masterclasses.',
    image: 'https://img.b2bpic.net/free-photo/female-business-executive-giving-presentation_107420-63800.jpg',
  },
  {
    id: 'sports',
    name: 'Championship Sports & Esports',
    icon: 'Trophy',
    count: 9,
    description: 'Arena esports finals, combat sports, stadium showdowns and VIP boxes.',
    image: 'https://img.b2bpic.net/free-photo/view-people-addicted-their-smartphone-looking-scrolling-through-screens_23-2151487312.jpg',
  },
  {
    id: 'food-culture',
    name: 'Food, Wine & Culinary',
    icon: 'Utensils',
    count: 14,
    description: 'Chef tasting menus, secret pop-ups, craft brewery circuit, and wine galas.',
    image: 'https://img.b2bpic.net/free-photo/people-enjoying-summer-picnic-day-together-outdoors_23-2151425848.jpg',
  },
];

export const MOCK_EVENTS: EventItem[] = [
  {
    id: 'evt-neon-pulse-2026',
    title: 'NEON PULSE: Electronic Horizon 2026',
    subtitle: 'The flagship immersive electronic music festival of the year',
    category: 'EDM & Nightlife Festivals',
    date: 'OCT 24, 2026',
    time: '20:00 EST',
    venue: 'Cyberia Dome & Arena',
    city: 'New York, NY',
    image: 'https://img.b2bpic.net/free-photo/gymnast-getting-ready-competition_23-2150867757.jpg',
    priceStart: 129,
    featured: true,
    upcoming: true,
    description: 'Experience 12 continuous hours of cutting-edge sound design, 360-degree laser architecture, and world-class synth performances across 3 visual stages. Featuring state-of-the-art haptic sub-bass and interactive spatial acoustics.',
    lineup: ['KAE-9', 'Aether Resonance', 'Veloce Shift', 'Luna Drift', 'Soyed Live Set'],
    tiers: [
      { id: 'ga', name: 'General Admission', price: 129, available: 420, description: 'Access to main floor and outdoor laser garden.', perks: ['Main floor access', 'Festival wristband', 'Digital collectible'] },
      { id: 'vip', name: 'VIP Fast Pass & Lounge', price: 249, available: 85, description: 'Priority lane, elevated deck, private bar.', perks: ['VIP Fast-track entrance', 'Access to Sky Deck', 'Dedicated luxury bar', 'Complimentary drink ticket'] },
      { id: 'backstage', name: 'Backstage All-Access', price: 499, available: 12, description: 'Meet the artists, artist lounge & open bar.', perks: ['Artist lounge access', 'Commemorative metal pass', 'Open top-shelf bar', 'On-stage side platform access'] },
    ],
  },
  {
    id: 'evt-velour-symphony',
    title: 'Velour Symphony: Midnight strings',
    subtitle: 'An intimate candlelit orchestral reimagining of modern synth classics',
    category: 'Concerts & Live Bands',
    date: 'NOV 12, 2026',
    time: '19:30 EST',
    venue: 'Royal Zenith Philharmonic Hall',
    city: 'London, UK',
    image: 'https://img.b2bpic.net/free-photo/female-student-playing-violin_107420-64781.jpg',
    priceStart: 89,
    featured: true,
    upcoming: true,
    description: 'A 60-piece chamber orchestra performs arrangement classics under 5,000 flickering candles. Surround acoustic design engineered specifically for acoustic purity and emotional resonance.',
    lineup: ['The Velvet Chamber Ensemble', 'Maestro Julian Vance', 'Guest Soprano Amara Roy'],
    tiers: [
      { id: 'balcony', name: 'Upper Balcony Tier', price: 89, available: 150, description: 'Panoramic overhead view of the hall.', perks: ['Panoramic acoustics', 'Digital program book'] },
      { id: 'orchestra', name: 'Orchestra Floor Center', price: 179, available: 45, description: 'Prime center view close to conductor.', perks: ['Prime center seating', 'Souvenir printed program', 'Welcome champagne'] },
      { id: 'box', name: 'Royal Private Box (Per Seat)', price: 349, available: 6, description: 'Exclusive private booth with dedicated host.', perks: ['Private box booth', 'Dedicated host service', 'Gourmet appetizer platter'] },
    ],
  },
  {
    id: 'evt-apex-tech-summit',
    title: 'APEX 2026: Next-Gen Web & AI Summit',
    subtitle: 'Connecting visionaries, creative engineers & product architects',
    category: 'Tech & Creator Summits',
    date: 'DEC 05, 2026',
    time: '09:00 EST',
    venue: 'Metropolis Expo Center',
    city: 'San Francisco, CA',
    image: 'https://img.b2bpic.net/free-photo/dark-vip-cinema-studio-still-life_23-2149500599.jpg',
    priceStart: 299,
    featured: true,
    upcoming: true,
    description: 'Three days of high-signal keynotes, hands-on architectural teardowns, live code labs, and executive networking with industry pioneers.',
    lineup: ['Dr. Elena Rostova', 'Marcus Vance', 'Soyed Nahid', 'Sarah Jenkins'],
    tiers: [
      { id: 'pass', name: '3-Day Builder Pass', price: 299, available: 310, description: 'Full keynotes & workshop access.', perks: ['Access all 3 stages', 'Workshop materials', 'Expo hall entry'] },
      { id: 'pro', name: 'Executive & VIP Pass', price: 699, available: 40, description: 'VIP lounge, speaker dinner & recorded sessions.', perks: ['Speaker dinner entry', 'VIP lounge access', 'Full session recordings 4K', '1-on-1 mentor booking'] },
    ],
  },
  {
    id: 'evt-midnight-drift-circuit',
    title: 'Midnight Drift Circuit: Night Grand Prix',
    subtitle: 'Underground electric supercar sprint & trackside festival',
    category: 'Championship Sports & Esports',
    date: 'JAN 18, 2027',
    time: '21:00 EST',
    venue: 'Apex Motor Speedway',
    city: 'Miami, FL',
    image: 'https://img.b2bpic.net/free-photo/3d-car-vibrant-city-night_23-2150796998.jpg',
    priceStart: 110,
    featured: false,
    upcoming: true,
    description: 'High-octane night racing under stadium floodlights, accompanied by live DJ sets, supercar paddock tours, and pit-lane access.',
    lineup: ['Team Apex Horizon', 'Drift Syndicate', 'DJ Hyperion'],
    tiers: [
      { id: 'grandstand', name: 'Grandstand Tier 1', price: 110, available: 500, description: 'Clear sightline of the main straight and finish line.', perks: ['Main straight seat', 'Event poster'] },
      { id: 'paddock', name: 'Paddock Pass & Pit Walk', price: 280, available: 90, description: 'Walk through pit lane and get close to cars.', perks: ['Pit lane access', 'Driver meet & greet', 'Paddock lounge access'] },
    ],
  },
  {
    id: 'evt-gourmet-underground',
    title: 'Gourmet Underground: Secret Chef Table',
    subtitle: 'A 7-course culinary journey inside a converted vault',
    category: 'Food, Wine & Culinary',
    date: 'FEB 02, 2027',
    time: '19:00 EST',
    venue: 'The Steel Vault',
    city: 'Chicago, IL',
    image: 'https://img.b2bpic.net/free-photo/bread-sandwich-with-turkey-meat-mozarella-herbs-white-plate_114579-3090.jpg',
    priceStart: 220,
    featured: false,
    upcoming: true,
    description: 'An exclusive dining experience limited to 40 guests per night. Features rare wine pairings, local artisanal ingredients, and interactive chef tables.',
    lineup: ['Chef Antoine Laurent', 'Master Sommelier Clara Wu'],
    tiers: [
      { id: 'tasting', name: '7-Course Tasting & Pairings', price: 220, available: 14, description: 'Full menu with sommelier wine selection.', perks: ['7 courses', 'Sommelier pairings', 'Signed menu'] },
    ],
  },
  {
    id: 'evt-cyber-esports-clash',
    title: 'Cyber Arena: World Finals 2027',
    subtitle: '16 international teams battle for the championship trophy',
    category: 'Championship Sports & Esports',
    date: 'FEB 20, 2027',
    time: '14:00 EST',
    venue: 'Apex Esports Arena',
    city: 'Seoul, SK',
    image: 'https://img.b2bpic.net/free-photo/3d-geometric-abstract-background_1048-13139.jpg',
    priceStart: 75,
    featured: false,
    upcoming: true,
    description: 'The ultimate climax of the competitive season. Huge LED screens, live shoutcasting in 4 languages, and exclusive digital loot drops for attendees.',
    lineup: ['Fnatic Gaming', 'T1 Apex', 'Sentinels X', 'GenG Esports'],
    tiers: [
      { id: 'arena', name: 'Arena Floor Seat', price: 75, available: 650, description: 'Close-up seat directly in front of main LED stage.', perks: ['Arena floor seat', 'In-game skin code', 'Cheer banner'] },
      { id: 'vip-gamer', name: 'VIP Gamer Box & Merch Pack', price: 195, available: 60, description: 'Premium padded seat, limited jersey & goody bag.', perks: ['Padded VIP seat', 'Official team jersey', 'Exclusive in-game title'] },
    ],
  },
];

export const MOCK_ORDERS: TicketOrder[] = [
  {
    orderId: 'ORD-998241',
    ticketId: 'TCK-NEON-88392-A',
    eventTitle: 'NEON PULSE: Electronic Horizon 2026',
    eventDate: 'OCT 24, 2026 at 20:00 EST',
    eventVenue: 'Cyberia Dome & Arena, New York',
    customerName: 'Alex Rivera',
    customerEmail: '',
    isGuest: true,
    tierName: 'VIP Fast Pass & Lounge',
    quantity: 2,
    totalPaid: 498,
    purchaseDate: ':32',
    status: 'valid',
    qrCode: 'SOYED-TICKET-ORD-998241-TCK-NEON-88392-A-VALID',
    seatInfo: 'VIP Deck - Row B, Seat 14-15',
  },
  {
    orderId: 'ORD-881230',
    ticketId: 'TCK-VELOUR-44102-B',
    eventTitle: 'Velour Symphony: Midnight strings',
    eventDate: 'NOV 12, 2026 at 19:30 EST',
    eventVenue: 'Royal Zenith Philharmonic Hall, London',
    customerName: 'Sarah Jenkins',
    customerEmail: '',
    isGuest: false,
    tierName: 'Orchestra Floor Center',
    quantity: 1,
    totalPaid: 179,
    purchaseDate: ':15',
    status: 'scanned',
    qrCode: 'SOYED-TICKET-ORD-881230-TCK-VELOUR-44102-B-SCANNED',
    seatInfo: 'Orchestra Center - Row E, Seat 8',
  },
  {
    orderId: 'ORD-771994',
    ticketId: 'TCK-APEX-11029-C',
    eventTitle: 'APEX 2026: Next-Gen Web & AI Summit',
    eventDate: 'DEC 05, 2026 at 09:00 EST',
    eventVenue: 'Metropolis Expo Center, SF',
    customerName: 'Marcus Vance',
    customerEmail: '',
    isGuest: true,
    tierName: 'Executive & VIP Pass',
    quantity: 1,
    totalPaid: 699,
    purchaseDate: ':45',
    status: 'refund_requested',
    qrCode: 'SOYED-TICKET-ORD-771994-TCK-APEX-11029-C-REFUND_REQ',
    seatInfo: 'All-Access Pass',
  },
];

export const MOCK_REFUND_CLAIMS: RefundClaim[] = [
  {
    claimId: 'REF-2026-0041',
    orderId: 'ORD-771994',
    ticketId: 'TCK-APEX-11029-C',
    eventTitle: 'APEX 2026: Next-Gen Web & AI Summit',
    customerEmail: '',
    reason: 'Flight cancellation due to severe weather conditions.',
    amount: 699,
    submittedAt: ':20',
    status: 'under_review',
    timeline: [
      { step: 'Claim Submitted', timestamp: ':20', note: 'Customer submitted refund ticket return request.' },
      { step: 'System Automated Eligibility Check', timestamp: ':21', note: 'Ticket is eligible for refund (>48h before event).' },
      { step: 'Under Review by Organizer', timestamp: ':00', note: 'Assigned to Support Specialist team for verification.' },
    ],
  },
  {
    claimId: 'REF-2026-0019',
    orderId: 'ORD-554109',
    ticketId: 'TCK-NEON-11048-D',
    eventTitle: 'NEON PULSE: Electronic Horizon 2026',
    customerEmail: '',
    reason: 'Medical emergency - physician note provided.',
    amount: 249,
    submittedAt: ':30',
    status: 'approved',
    timeline: [
      { step: 'Claim Submitted', timestamp: ':30', note: 'Medical documentation attached.' },
      { step: 'Verification Approved', timestamp: ':14', note: 'Organizer approved 100% refund.' },
      { step: 'Payout Scheduled', timestamp: ':15', note: 'Refund initiated via original credit card payment method.' },
    ],
  },
];

export const MOCK_ADMIN_STATS = {
  totalRevenue: 2845900,
  activeEvents: 34,
  ticketsSold: 41200,
  registeredOrganizers: 128,
  pendingApprovals: 4,
  refundRate: '0.8%',
  gateScanRate: '98.4%',
};

export const MOCK_SCANNER_LOGS = [
  { id: 'scan-1', ticketId: 'TCK-NEON-88392-A', result: 'VALID', holder: 'Alex Rivera', tier: 'VIP Fast Pass', gate: 'Gate A - FastTrack', time: '19:42:01' },
  { id: 'scan-2', ticketId: 'TCK-NEON-88392-B', result: 'VALID', holder: 'Elena Rivera', tier: 'VIP Fast Pass', gate: 'Gate A - FastTrack', time: '19:42:15' },
  { id: 'scan-3', ticketId: 'TCK-NEON-99999-X', result: 'ALREADY_SCANNED', holder: 'Unknown', tier: 'General Admission', gate: 'Gate B - GA Main', time: '19:44:03' },
  { id: 'scan-4', ticketId: 'TCK-INVALID-0000', result: 'INVALID', holder: 'None', tier: 'N/A', gate: 'Gate C - North', time: '19:45:22' },
];
