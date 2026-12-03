import {
  ServiceItem,
  CreativeDirectionOption,
  VideoShowcaseItem,
  PhotoGalleryItem,
  SignatureProduction,
} from '../types';

/**
 * iDez Entertainment Rate Cards & Official Offerings
 * Derived strictly from the 4 official PDF documents + client-requested signature productions.
 * Rates in Nigerian Naira (₦). Base location: Abuja, Nigeria.
 */

export const SIGNATURE_PRODUCTIONS: SignatureProduction[] = [
  {
    id: 'sig-grand-entourage',
    indexLabel: '01',
    title: 'Grand Entourage for Couples Entrance & Performance',
    shortTitle: 'Grand Entourage',
    tagline: 'Royal welcome acts, cultural splendour & unforgettable couple entrances',
    description:
      'Turn your entrance into a royal procession. Our full cultural and luxury entourage leads the couple down the aisle with rich traditional attire, coral beads, horsetails, rhythmic choreography, and live masquerade or cultural showcase energy.',
    storylinePoints: [
      'Regal solo and cultural welcome procession framing the archway',
      'Synchronized traditional troupe paving the aisle for the couple',
      'High-energy cultural celebration and guest interaction on the floor',
      'Styled to honour your heritage, colours, and wedding theme',
    ],
    officialRateNote: 'Entrance with dancers from ₦500,000 · Full Signature Package from ₦1,500,000',
    linkedServiceId: 'wed-grand-entourage',
    linkedCategory: 'wedding',
    videoUrl: '/media/videos/grand-entourage.mp4',
    videoStartSeconds: 0,
    posterImage: '/media/stills/entourage-queen.jpg',
    stills: [
      { url: '/media/stills/entourage-queen.jpg', caption: 'Royal burgundy raffia & gold gele welcome' },
      { url: '/media/stills/entourage-aisle.jpg', caption: 'Synchronized traditional troupe aisle entrance' },
      { url: '/media/stills/entourage-warriors.jpg', caption: 'Igbo lion-head Isiagu warrior dancers' },
      { url: '/media/stills/entourage-masquerade.jpg', caption: 'Live cultural masquerade guest engagement' },
    ],
    mediaCategory: 'entourage',
  },
  {
    id: 'sig-mamma-mia',
    indexLabel: '02',
    title: 'Mamma Mia Themed Dance with Storyline & Crowd Engagement',
    shortTitle: 'Mamma Mia Storyline',
    tagline: 'Dance-led storytelling your guests follow from opening beat to finale',
    description:
      'A theatrical, disco-glam stage production built around a clear storyline your entire audience can follow. Featuring sparkling flared costumes, expressive storytelling choreography, and an electric finale that pulls the celebrant and guests onto the floor with tambourines and confetti.',
    storylinePoints: [
      'Followable theatrical storyline choreographed to your celebration',
      'Shimmering themed costumes and synchronized ensemble routines',
      'Interactive crowd engagement — guests clap, sing, and join the dance',
      'Celebrant spotlight finale complete with tambourines and confetti',
    ],
    officialRateNote: 'Group Performance (3–5 dancers) ₦500k–₦900k · Troupe (6+) from ₦1,000,000 + Creative Direction',
    linkedServiceId: 'perf-mamma-mia',
    linkedCategory: 'performers',
    videoUrl: '/media/videos/mamma-mia-story.mp4',
    videoStartSeconds: 26,
    posterImage: '/media/stills/mamma-mia-ensemble.jpg',
    stills: [
      { url: '/media/stills/mamma-mia-ensemble.jpg', caption: 'Sequined white & turquoise disco ensemble' },
      { url: '/media/stills/mamma-mia-finale.jpg', caption: 'Celebrant spotlight finale with confetti & tambourines' },
      { url: '/media/stills/mamma-mia-arch.jpg', caption: 'Grand floral reception archway setting the scene' },
    ],
    mediaCategory: 'mamma_mia',
  },
  {
    id: 'sig-afterparty',
    indexLabel: '03',
    title: 'Wedding Afterparty Performance',
    shortTitle: 'Wedding Afterparty',
    tagline: 'Sleek black-tie hype, tuxedo choreography & non-stop floor energy',
    description:
      'When the formal reception ends, iDez turns the ballroom into a private luxury club. Dancers in sharp black tuxedos and sequined suits hit the monogrammed floor under dramatic spotlights, pulling the groom, bride, bridal party, and every table onto their feet.',
    storylinePoints: [
      'Sharp black-tie tuxedo & sequined afterparty styling',
      'Custom music transitions matched to your DJ and party mood',
      'Direct choreography moments with the groom, bride, and groomsmen',
      'Keeps guests dancing well into the night without a single dull moment',
    ],
    officialRateNote: 'Starting from ₦500,000 (Group Performance / Couple Entrance with Dancers)',
    linkedServiceId: 'wed-afterparty',
    linkedCategory: 'wedding',
    videoUrl: '/media/videos/afterparty-aerial.mp4',
    videoStartSeconds: 28,
    posterImage: '/media/stills/afterparty-tuxedo.jpg',
    stills: [
      { url: '/media/stills/afterparty-tuxedo.jpg', caption: 'Black-tie tuxedo & sequin spotlight routine' },
      { url: '/media/stills/afterparty-groomsmen.jpg', caption: 'Groomsmen & iDez dancers igniting the dance floor' },
      { url: '/media/stills/ballroom-drapery.jpg', caption: 'Grand chandeliers and draped wedding marquee' },
    ],
    mediaCategory: 'afterparty',
  },
  {
    id: 'sig-aerial',
    indexLabel: '04',
    title: 'Aerial Performance',
    shortTitle: 'Aerial Artistry',
    tagline: 'Suspended aerial hoop artistry beneath the ballroom chandeliers',
    description:
      'Look up and watch the entire room go silent in awe. Our trained aerialist performs breathtaking suspended hoop (Lyra) acrobatics high above the dance floor under moody teal and gold lighting, turning your venue ceiling into a living theatre.',
    storylinePoints: [
      'Graceful suspended aerial hoop (Lyra) performance above the dance floor',
      'Dramatic lighting synergy with chandeliers and marquee drapery',
      'Unforgettable visual centrepiece guests film from every table',
      'Specialty rigging & custom wardrobe coordinated to your venue specs',
    ],
    officialRateNote: 'Solo Performance from ₦400,000 · Specialty rigging & custom wardrobe quoted separately',
    linkedServiceId: 'perf-aerial',
    linkedCategory: 'performers',
    videoUrl: '/media/videos/afterparty-aerial.mp4',
    videoStartSeconds: 22,
    posterImage: '/media/stills/aerial-spotlight.jpg',
    stills: [
      { url: '/media/stills/aerial-spotlight.jpg', caption: 'Inverted aerial hoop pose under warm gold spotlights' },
      { url: '/media/stills/aerial-emerald.jpg', caption: 'Emerald lighting drama high above the ballroom floor' },
      { url: '/media/stills/aerial-arch.jpg', caption: 'Backbend silhouette with guests cheering below' },
    ],
    mediaCategory: 'aerial',
  },
];

export const WEDDING_SERVICES: ServiceItem[] = [
  {
    id: 'wed-signature-package',
    category: 'wedding',
    title: 'Signature Wedding Dance Experience Package',
    subtitle: 'All-inclusive grand wedding production',
    startingPrice: 1500000,
    priceFormatted: 'From ₦1,500,000',
    description:
      'Complete choreography and live performance covering your couple entrance/dance, bridal train, bespoke dance performance, and full event-day coordination.',
    includes: [
      "Couples' entrance & dance",
      'Bridal train choreography',
      'Bespoke dance performance',
      'Event-day coordination',
    ],
    highlight: true,
    previewImage: '/media/stills/entourage-queen.jpg',
  },
  {
    id: 'wed-grand-entourage',
    category: 'wedding',
    title: 'Grand Entourage for Couples Entrance & Performance',
    subtitle: 'Bride/Groom entrance with live dancers',
    startingPrice: 500000,
    priceFormatted: 'From ₦500,000',
    description:
      'Regal grand entrance with professional cultural or luxury dancers leading the bride and groom into the reception hall with full energy and traditional poise.',
    idealFor: ['Traditional Wedding Grand Entry', 'Reception Entrance with Dancers'],
    highlight: true,
    previewImage: '/media/stills/entourage-aisle.jpg',
  },
  {
    id: 'wed-afterparty',
    category: 'wedding',
    title: 'Wedding Afterparty Performance',
    subtitle: 'High-energy black-tie afterparty show',
    startingPrice: 500000,
    priceFormatted: 'From ₦500,000',
    description:
      'Sleek tuxedo and sequined dancers taking over the afterparty dance floor with the couple, groomsmen, and guests for an unforgettable late-night celebration.',
    idealFor: ['Reception Afterparty Kickoff', 'Couple & Groomsmen Hype Set'],
    previewImage: '/media/stills/afterparty-tuxedo.jpg',
  },
  {
    id: 'wed-first-dance',
    category: 'wedding',
    title: 'Couple’s First Dance',
    subtitle: 'Tailored couple choreography & coaching',
    startingPrice: 300000,
    priceFormatted: 'From ₦300,000',
    description:
      'Private rehearsal coaching and custom choreography crafted for the bride and groom to move with confidence and grace.',
    idealFor: ['Romantic First Dance', 'Surprise Afrobeats Transition'],
    previewImage: '/media/stills/ballroom-drapery.jpg',
  },
  {
    id: 'wed-bridal-train',
    category: 'wedding',
    title: 'Bridal Train Entrance',
    subtitle: 'Coordinated bridesmaids & groomsmen entry',
    startingPrice: 300000,
    priceFormatted: 'From ₦300,000',
    description:
      'Synchronized, joyful entrance choreography for bridesmaids and groomsmen that warms up the hall before the couple arrives.',
    idealFor: ['Bridal Party Entrance', 'Reception Opening Energy'],
    previewImage: '/media/stills/afterparty-groomsmen.jpg',
  },
];

export const CORPORATE_SERVICES: ServiceItem[] = [
  {
    id: 'corp-perf-exp',
    category: 'corporate',
    title: 'Corporate Performance Experience',
    subtitle: 'Curated performances for executive gatherings',
    startingPrice: 1500000,
    priceFormatted: 'From ₦1,500,000',
    description:
      'Professionally curated dance performances designed to entertain guests, elevate the event atmosphere, and create memorable audience experiences.',
    idealFor: [
      'Gala Dinners',
      'Award Ceremonies',
      'End-of-Year Parties',
      'Executive Celebrations',
      'Corporate Anniversaries',
    ],
    highlight: true,
    previewImage: '/media/stills/mamma-mia-ensemble.jpg',
  },
  {
    id: 'corp-brand-themed',
    category: 'corporate',
    title: 'Brand-Themed Performance Production',
    subtitle: 'Bespoke storytelling around your campaign',
    startingPrice: 2500000,
    priceFormatted: 'From ₦2,500,000',
    description:
      "A bespoke performance designed around your organization's theme, campaign, values, or event objective.",
    includes: [
      'Concept Development',
      'Custom Choreography',
      'Music Editing',
      'Performance Direction',
      'Rehearsal Management',
      'Brand Integration',
    ],
    idealFor: [
      'Product Launches',
      'Brand Activations',
      'Corporate Conferences',
      'Marketing Campaigns',
      'High-Profile Executive Events',
    ],
    highlight: true,
    previewImage: '/media/stills/aerial-spotlight.jpg',
  },
  {
    id: 'corp-team-building',
    category: 'corporate',
    title: 'Team-Building Dance Workshop',
    subtitle: 'Interactive movement & staff engagement',
    startingPrice: 500000,
    priceFormatted: 'From ₦500,000',
    description:
      'Interactive movement and dance sessions designed to encourage teamwork, confidence, creativity, communication, and employee engagement.',
    idealFor: [
      'Corporate Retreats',
      'Team Building Events',
      'Leadership Programmes',
      'Staff Wellness Initiatives',
    ],
    previewImage: '/media/stills/mamma-mia-finale.jpg',
  },
];

export const DANCE_TRAINING_SERVICES: ServiceItem[] = [
  {
    id: 'train-private-1hr',
    category: 'training',
    title: 'Private Session (1 Hour)',
    subtitle: 'One-on-one personal coaching',
    startingPrice: 50000,
    priceFormatted: 'From ₦50,000',
    durationMinutes: 60,
    description:
      'Focused 1-hour private dance training session with an iDez choreographer tailored to your pace and song choice.',
  },
  {
    id: 'train-package-4',
    category: 'training',
    title: '4-Session Package',
    subtitle: 'Structured routine building',
    startingPrice: 180000,
    priceFormatted: '₦180k – ₦350k',
    priceNote: 'Starting at ₦180,000 (varies based on scope)',
    description:
      'Four guided sessions to learn clean choreography, build comfort with rhythm, and feel ready for your big moment.',
  },
  {
    id: 'train-package-8',
    category: 'training',
    title: '8-Session Package',
    subtitle: 'Complete routine polish & confidence',
    startingPrice: 350000,
    priceFormatted: '₦350k – ₦700k',
    priceNote: 'Starting at ₦350,000 (varies based on scope)',
    description:
      'Eight full sessions for deeper training, clean transitions, performance polish, and full run-throughs.',
    highlight: true,
  },
  {
    id: 'train-group',
    category: 'training',
    title: 'Group Training',
    subtitle: 'Bridal squads, friends & team sessions',
    startingPrice: 300000,
    priceFormatted: '₦300k – ₦800k',
    priceNote: 'Starting at ₦300,000 (varies based on group size)',
    description:
      'Energetic group rehearsals designed for bridal trains, families, corporate teams, or friend circles preparing together.',
  },
];

export const PERFORMERS_SERVICES: ServiceItem[] = [
  {
    id: 'perf-mamma-mia',
    category: 'performers',
    title: 'Mamma Mia Themed Storyline Dance',
    subtitle: 'Themed dance with storyline & crowd engagement',
    startingPrice: 500000,
    priceFormatted: 'From ₦500,000',
    priceNote: 'Group (3–5) ₦500k–₦900k · Troupe (6+) from ₦1,000,000 + Creative Direction',
    description:
      'Theatrical disco-themed dance production with a clear storyline guests follow from start to finish, sparkling costumes, and interactive crowd engagement.',
    highlight: true,
    previewImage: '/media/stills/mamma-mia-ensemble.jpg',
  },
  {
    id: 'perf-aerial',
    category: 'performers',
    title: 'Aerial Performance (Suspended Hoop)',
    subtitle: 'Specialty aerial acrobatics above the stage',
    startingPrice: 400000,
    priceFormatted: 'From ₦400,000',
    priceNote: 'Solo base rate · Rigging, specialty props & custom wardrobe quoted separately',
    description:
      'Breathtaking aerial hoop (Lyra) artistry performed high above your reception or gala floor under curated lighting.',
    highlight: true,
    previewImage: '/media/stills/aerial-spotlight.jpg',
  },
  {
    id: 'perf-animation',
    category: 'performers',
    title: 'Animation & Crowd Engagement',
    subtitle: 'Interactive dance-floor hype',
    startingPrice: 350000,
    priceFormatted: 'From ₦350,000',
    description:
      'Interactive performers who bring warmth, rhythm, and infectious energy directly to your guests on the dance floor.',
  },
  {
    id: 'perf-solo',
    category: 'performers',
    title: 'Solo Performance',
    subtitle: 'Spotlight solo artist',
    startingPrice: 400000,
    priceFormatted: 'From ₦400,000',
    description:
      'A focused spotlight act curated for key moments in your wedding, gala, or cultural showcase.',
  },
  {
    id: 'perf-duo',
    category: 'performers',
    title: 'Duo Performance',
    subtitle: 'Synchronized two-dancer feature',
    startingPrice: 700000,
    priceFormatted: 'From ₦700,000',
    description:
      'Dynamic two-dancer routine tailored to your event music, theme, and audience.',
  },
  {
    id: 'perf-group',
    category: 'performers',
    title: 'Group Performance (3–5 Dancers)',
    subtitle: 'Balanced ensemble choreography',
    startingPrice: 500000,
    priceFormatted: '₦500,000 – ₦900,000',
    description:
      'Synchronized 3 to 5 dancer performance ideal for weddings, milestone birthdays, and social celebrations.',
  },
  {
    id: 'perf-troupe',
    category: 'performers',
    title: 'Troupe Performance (More than 6 Dancers)',
    subtitle: 'Full-scale stage & cultural spectacle',
    startingPrice: 1000000,
    priceFormatted: 'From ₦1,000,000',
    description:
      'Full theatrical troupe with 6+ dancers, cultural showcases, stilt walkers, masquerades, or carnival productions.',
  },
];

export const CREATIVE_DIRECTION_OPTIONS: CreativeDirectionOption[] = [
  {
    id: 'none',
    title: 'Performance Only',
    price: 0,
    priceFormatted: '₦0',
    description: 'Standard performance rate (no separate creative direction add-on selected).',
    deliverables: ['Standard performance execution', 'Basic on-site cueing'],
  },
  {
    id: 'lite',
    title: 'Creative Direction Lite',
    price: 350000,
    priceFormatted: '+₦350,000',
    description: 'Adaptation of an existing performance concept tailored to your celebration.',
    deliverables: [
      'Adaptation of an existing performance concept',
      'Choreography customization for your event',
      'Styling and costume selection from existing collections',
      'Event day coordination',
    ],
  },
  {
    id: 'full',
    title: 'Full Creative Direction',
    price: 500000,
    priceFormatted: '+₦500,000',
    description: 'Original concept built from scratch with creative supervision to showtime.',
    deliverables: [
      'Original concept development',
      'Bespoke choreography',
      'Music curation/editing',
      'Performance design',
      'Creative supervision from rehearsal to execution',
    ],
  },
];

export const ALL_SERVICES: ServiceItem[] = [
  ...WEDDING_SERVICES,
  ...CORPORATE_SERVICES,
  ...DANCE_TRAINING_SERVICES,
  ...PERFORMERS_SERVICES,
];

/**
 * Official Terms & Conditions directly from iDez Entertainment Rate Cards
 */
export const TERMS_AND_CONDITIONS = {
  depositRequirement: '70% non-refundable deposit required.',
  balanceTiming: 'Balance payable before event date.',
  outsideAbuja:
    'Travel costs billed separately (Events outside Abuja attract transportation, accommodation and logistics charges).',
  rushFeePolicy: 'Projects requiring delivery within 7 days attract a 20–50% rush fee.',
  customCostumes:
    'Custom costumes, specialty props, and themed wardrobe requirements are quoted separately.',
  premiumDates: 'Premium dates attract higher rates.',
  pricingNote: 'Prices are at starting rates and may vary based on scope.',
  combinationNote:
    'Final fee on dance performances is a combination of performance fee and creative direction.',
};

/**
 * Real iDez Entertainment Video Showcase Reels (Transcoded from Official Footage)
 */
export const VIDEO_SHOWCASE_ITEMS: VideoShowcaseItem[] = [
  {
    id: 'reel-grand-entourage',
    title: 'Grand Entourage & Cultural Entrance',
    subtitle: 'Couples Entrance & Traditional Showcase',
    category: 'entourage',
    linkedServiceId: 'wed-grand-entourage',
    linkedServiceCategory: 'wedding',
    duration: '0:53',
    thumbnail: '/media/stills/entourage-queen.jpg',
    videoUrl: '/media/videos/grand-entourage.mp4',
    startAtSeconds: 0,
    description:
      'Regal royal archway welcome, vibrant yellow Ankara entourage paving the aisle, Igbo lion-head Isiagu dancers, and a lively traditional masquerade.',
    highlights: [
      'Burgundy raffia & sculptural gold gele welcome',
      'Full traditional dance troupe aisle procession',
      'Authentic cultural masquerade crowd engagement',
    ],
  },
  {
    id: 'reel-mamma-mia',
    title: 'Mamma Mia Storyline Production',
    subtitle: 'Themed Dance & Crowd Engagement',
    category: 'mamma_mia',
    linkedServiceId: 'perf-mamma-mia',
    linkedServiceCategory: 'performers',
    duration: '1:03',
    thumbnail: '/media/stills/mamma-mia-ensemble.jpg',
    videoUrl: '/media/videos/mamma-mia-story.mp4',
    startAtSeconds: 0,
    description:
      'From rehearsal and grand floral archway arrival to shimmering white-and-turquoise disco costumes, a followable stage storyline, and a gold-gown tambourine finale.',
    highlights: [
      'Clear theatrical storyline guests follow easily',
      'Custom sequined flared costumes & disco choreography',
      'Celebrant & crowd confetti finale with tambourines',
    ],
  },
  {
    id: 'reel-aerial',
    title: 'Aerial Hoop Ballroom Spectacle',
    subtitle: 'Suspended Aerial Performance',
    category: 'aerial',
    linkedServiceId: 'perf-aerial',
    linkedServiceCategory: 'performers',
    duration: '1:03',
    thumbnail: '/media/stills/aerial-spotlight.jpg',
    videoUrl: '/media/videos/afterparty-aerial.mp4',
    startAtSeconds: 21,
    description:
      'A jaw-dropping aerial hoop (Lyra) performance suspended beneath the ballroom chandeliers as guests lift their phones in awe.',
    highlights: [
      'Suspended aerial hoop artistry above the floor',
      'Moody emerald and warm gold spotlight design',
      'Seamless transition into the live afterparty show',
    ],
  },
  {
    id: 'reel-afterparty',
    title: 'Wedding Afterparty Takeover',
    subtitle: 'Black-Tie Tuxedo & Groomsmen Hype',
    category: 'afterparty',
    linkedServiceId: 'wed-afterparty',
    linkedServiceCategory: 'wedding',
    duration: '1:03',
    thumbnail: '/media/stills/afterparty-tuxedo.jpg',
    videoUrl: '/media/videos/afterparty-aerial.mp4',
    startAtSeconds: 28,
    description:
      'Sharp black-tie tuxedos and sparkling jumpsuits taking over the monogrammed dance floor alongside the groom, groomsmen, and cheering guests.',
    highlights: [
      'Black-tie & sequin afterparty choreography',
      'Interactive dance moments with the groomsmen',
      'High-energy lighting under grand crystal chandeliers',
    ],
  },
];

/**
 * 100% Authentic High-Resolution Stills Captured Directly from Official iDez Footage
 */
export const PHOTO_GALLERY_ITEMS: PhotoGalleryItem[] = [
  {
    id: 'still-entourage-queen',
    title: 'Royal Archway Welcome',
    category: 'entourage',
    linkedServiceCategory: 'wedding',
    linkedServiceId: 'wed-grand-entourage',
    imageUrl: '/media/stills/entourage-queen.jpg',
    caption: 'Opening solo presentation in burgundy raffia, coral beads, and gold sculptural gele.',
    featured: true,
  },
  {
    id: 'still-aerial-spotlight',
    title: 'Aerial Hoop Under the Chandeliers',
    category: 'aerial',
    linkedServiceCategory: 'performers',
    linkedServiceId: 'perf-aerial',
    imageUrl: '/media/stills/aerial-spotlight.jpg',
    caption: 'Inverted suspended aerial hoop performance captivating the entire wedding reception.',
    featured: true,
  },
  {
    id: 'still-mamma-mia-ensemble',
    title: 'Mamma Mia Disco Ensemble',
    category: 'mamma_mia',
    linkedServiceCategory: 'performers',
    linkedServiceId: 'perf-mamma-mia',
    imageUrl: '/media/stills/mamma-mia-ensemble.jpg',
    caption: 'Synchronized storyline dance in sparkling white, silver, and turquoise bell-bottoms.',
    featured: true,
  },
  {
    id: 'still-afterparty-tuxedo',
    title: 'Black-Tie Afterparty Spotlight',
    category: 'afterparty',
    linkedServiceCategory: 'wedding',
    linkedServiceId: 'wed-afterparty',
    imageUrl: '/media/stills/afterparty-tuxedo.jpg',
    caption: 'Sleek tuxedo and sequined jumpsuit choreography across the monogrammed dance floor.',
    featured: true,
  },
  {
    id: 'still-entourage-aisle',
    title: 'Grand Entourage Aisle Procession',
    category: 'entourage',
    linkedServiceCategory: 'wedding',
    linkedServiceId: 'wed-grand-entourage',
    imageUrl: '/media/stills/entourage-aisle.jpg',
    caption: 'Vibrant yellow Ankara troupe paving the aisle ahead of the couple.',
  },
  {
    id: 'still-mamma-mia-finale',
    title: 'Golden Gown Tambourine Finale',
    category: 'mamma_mia',
    linkedServiceCategory: 'performers',
    linkedServiceId: 'perf-mamma-mia',
    imageUrl: '/media/stills/mamma-mia-finale.jpg',
    caption: 'Celebrant shining center stage amidst falling confetti and joyful crowd engagement.',
  },
  {
    id: 'still-aerial-emerald',
    title: 'Emerald Spotlight Aerialist',
    category: 'aerial',
    linkedServiceCategory: 'performers',
    linkedServiceId: 'perf-aerial',
    imageUrl: '/media/stills/aerial-emerald.jpg',
    caption: 'Dramatic emerald wash lighting illuminating the aerial hoop suspended from the marquee.',
  },
  {
    id: 'still-afterparty-groomsmen',
    title: 'Groomsmen & iDez Floor Takeover',
    category: 'afterparty',
    linkedServiceCategory: 'wedding',
    linkedServiceId: 'wed-afterparty',
    imageUrl: '/media/stills/afterparty-groomsmen.jpg',
    caption: 'Unmatched energy as our dancers turn the wedding afterparty up alongside the groomsmen.',
  },
  {
    id: 'still-entourage-portrait',
    title: 'Regal Cultural Detail',
    category: 'entourage',
    linkedServiceCategory: 'wedding',
    linkedServiceId: 'wed-grand-entourage',
    imageUrl: '/media/stills/entourage-portrait.jpg',
    caption: 'Hand-styled coral beads, woven headgear, and warm radiance before the couple entrance.',
  },
  {
    id: 'still-entourage-warriors',
    title: 'Cultural Warrior Energy',
    category: 'entourage',
    linkedServiceCategory: 'performers',
    linkedServiceId: 'perf-troupe',
    imageUrl: '/media/stills/entourage-warriors.jpg',
    caption: 'Dynamic lion-head Isiagu dancers bringing proud Nigerian heritage to life.',
  },
  {
    id: 'still-aerial-arch',
    title: 'Suspended Arch Silhouette',
    category: 'aerial',
    linkedServiceCategory: 'performers',
    linkedServiceId: 'perf-aerial',
    imageUrl: '/media/stills/aerial-arch.jpg',
    caption: 'Graceful mid-air backbend framed by guests filming from every angle.',
  },
  {
    id: 'still-entourage-masquerade',
    title: 'Traditional Masquerade Showcase',
    category: 'entourage',
    linkedServiceCategory: 'performers',
    linkedServiceId: 'perf-troupe',
    imageUrl: '/media/stills/entourage-masquerade.jpg',
    caption: 'Interactive cultural masquerade delighting guests outdoors at twilight.',
  },
  {
    id: 'still-ballroom-drapery',
    title: 'Chandeliers & Silk Drapery',
    category: 'ballroom',
    linkedServiceCategory: 'wedding',
    linkedServiceId: 'wed-signature-package',
    imageUrl: '/media/stills/ballroom-drapery.jpg',
    caption: 'Luxury marquee atmosphere where iDez productions unfold.',
  },
  {
    id: 'still-mamma-mia-arch',
    title: 'Terracotta & Floral Grand Arch',
    category: 'ballroom',
    linkedServiceCategory: 'wedding',
    linkedServiceId: 'wed-signature-package',
    imageUrl: '/media/stills/mamma-mia-arch.jpg',
    caption: 'Setting the stage for grand entrances and theatrical celebration moments.',
  },
];
