import type {
  InvitationContent,
  InvitationTemplateDefinition,
  RsvpFormConfig,
} from '../../types/invitation';

function createBirthdayRsvpConfig(
  overrides: Partial<RsvpFormConfig> = {},
): RsvpFormConfig {
  return {
    collectGuestNames: true,
    foodEnabled: true,
    foodLabel: 'Party Treat / Meal Pick',
    foodOptions: [
      'Signature Chocolate Ganache Cake',
      'Vanilla Bean Berry Tart',
      'Savory Slider & Truffle Fries',
      'Artisanal Plant-Based Platter',
    ],
    drinkEnabled: true,
    drinkLabel: 'Party Drink Choice',
    drinkOptions: [
      'Sparkling Berry Mocktail',
      'Signature Birthday Spritz',
      'Craft Soda & Lemonade',
      'Iced Matcha / Espresso Bar',
    ],
    dietaryEnabled: true,
    dietaryLabel: 'Allergies & Dietary Notes',
    dietaryOptions: [
      'Nut-Free',
      'Gluten-Free',
      'Dairy-Free',
      'Vegetarian',
      'Vegan',
    ],
    songRequestEnabled: true,
    songRequestLabel: 'Birthday Playlist Song Request',
    messageEnabled: true,
    messageLabel: 'Write a Birthday Wish',
    customFields: [
      {
        id: 'party-activity',
        label: 'Joining the Cake Cutting & Toast?',
        type: 'choice',
        scope: 'party',
        options: ['Count us in!', 'Arriving a little later'],
      },
    ],
    ...overrides,
  };
}

/* =====================================================================
   1. SUGAR ATELIER — CAKE FACTORY BIRTHDAY
   ===================================================================== */
export const SUGAR_ATELIER_TEMPLATE_ID = 'sugar-atelier-cake-factory';

export const SUGAR_ATELIER_PALETTE = {
  primaryBlush: '#F4A7B9',
  dustyRose: '#D66B88',
  peach: '#FCE3EA',
  champagneGold: '#D8A24A',
  lightGold: '#F7DDB0',
  ivory: '#FFF8F2',
  warmCocoa: '#452016',
  deepRose: '#B8385E',
} as const;

export const SUGAR_ATELIER_DEFAULT_CONTENT: InvitationContent = {
  language: 'en',
  monogram: '21ST',
  introStanzaOne: 'Sprinkles, ribbons & a cherry on top —',
  introStanzaTwo: 'come celebrate a sweet new chapter!',
  partnerOne: 'CLARA',
  partnerTwo: 'TURNS 21',
  weddingDate: 'Saturday, 18 July 2027',
  weddingIsoDate: '2027-07-18T18:30:00+00:00',
  weddingTime: '6:30 PM · Sweet Soirée',
  venueName: 'Maison Sucre Conservatory',
  venueLocation: 'SoHo, New York',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=SoHo,+New+York',
  additionalMessage:
    'An enchanted patisserie evening of towering cakes, sparkling toasts, and sweet surprises.',
  celebrationDetails: 'CAKE BAR · CANDLE WISHES · DESSERT DISCO',
  rsvpDeadline: 'Kindly RSVP by 1 July 2027',
  rsvpEnabled: true,
  maxGuestsPerRsvp: 6,
  rsvpConfig: createBirthdayRsvpConfig({
    foodLabel: 'Patisserie Cake & Tasting Pick',
    foodOptions: [
      'Triple Chocolate Ganache Slice',
      'Strawberry Chantilly Shortcake',
      'Salted Caramel Macaron Box',
      'Vegan Berry Financier',
    ],
    drinkLabel: 'Dessert Bar Pour',
    drinkOptions: [
      'Pink Champagne Float',
      'Rose Lychee Fizz (Zero-Proof)',
      'Vanilla Cold Brew Martini',
      'Sparkling Elderflower Soda',
    ],
  }),
  musicEnabled: true,
  musicTitle: 'Sugar Atelier Music Box Waltz',
  musicUrl: '/media/audio/ambient-theme.mp3',
  familiesLineOne: 'Hosted with love by Clara & Best Friends',
  familiesLineTwo: 'Bring your biggest wish & sweetest smile',
  loveStory: [
    {
      id: 'sugar-m1',
      chapter: '01',
      year: 'CHAPTER 01',
      title: 'The Frosting Station',
      location: 'Main Conveyor Bar',
      story:
        'Start the night by piping your own miniature cupcake topper with spun sugar ribbons, gold leaf, and pastel confetti.',
    },
    {
      id: 'sugar-m2',
      chapter: '02',
      year: 'CHAPTER 02',
      title: 'Golden Candle Toast',
      location: 'Velvet Ribbon Salon',
      story:
        'Gather around the three-tier cherry ganache cake as twenty-one sparkling candles light up the conservatory for the big wish.',
    },
    {
      id: 'sugar-m3',
      chapter: '03',
      year: 'CHAPTER 03',
      title: 'Confetti Sugar Rush',
      location: 'Glasshouse Dancefloor',
      story:
        'DJ sets, polaroid keepsake strips, and warm chocolate-dipped churros served straight off the midnight trolley.',
    },
  ],
  welcomeEventTitle: 'Pre-Party Macaron & Espresso Hour',
  welcomeEventVenue: 'The Pink Marble Balcony',
  welcomeEventDate: 'Saturday, 18 July 2027 · 6:00 PM',
  welcomeEventNote: 'Early arrivals enjoy fresh pistachio macarons & welcome bubbles',
  timeline: [
    {
      id: 'sugar-t1',
      time: '6:30 PM',
      title: 'Doors Open & Pink Carpet',
      subtitle: 'Welcome cotton-candy spritzes & pastel photo booth',
    },
    {
      id: 'sugar-t2',
      time: '7:30 PM',
      title: 'Patisserie Grazing Feast',
      subtitle: 'Savory brioche sliders, truffle bites & champagne tower',
    },
    {
      id: 'sugar-t3',
      time: '8:45 PM',
      title: 'Make a Wish & Cake Cutting',
      subtitle: 'Twenty-one candles, cherry ganache cake & birthday cheers',
    },
    {
      id: 'sugar-t4',
      time: '9:30 PM',
      title: 'Confetti Dancefloor',
      subtitle: 'Non-stop pop classics, sweet favors & late-night gelato',
    },
  ],
  dressCodeTitle: 'Pastel Patisserie Chic',
  dressCodeSubtitle:
    'Playful cocktail attire in blush pink, cream silk, berry velvet, buttercream gold, or chocolate brown.',
  stayIntro:
    'Easy valet arrival right outside Maison Sucre Conservatory, with nearby boutique stays for out-of-town friends.',
  stayConciergeEmail: '',
  stayBookingCode: '',
  hotels: [
    {
      id: 'sugar-loc-1',
      name: 'Crosby Street Hotel',
      distance: '4 min walk from the party',
      note: 'Cozy rooms & late Sunday brunch just around the corner',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Crosby+Street+Hotel,+New+York',
    },
    {
      id: 'sugar-loc-2',
      name: 'Mercer Garage & Ride Drop-Off',
      distance: '1 min from entrance',
      note: 'Dedicated rideshare drop-off lane directly in front of the pink awning',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Mercer+Street,+SoHo,+New+York',
    },
  ],
  giftHeadline: 'Your presence at the cake table is the sweetest gift of all.',
  giftNote:
    'If you want to drop a birthday wish or peek at Clara’s curated wish-list box, tap the ribbon below to open it.',
  giftRegistryLabel: 'Clara’s 21st Wish-List & Travel Jar',
  giftRegistryDetails: 'Wish-List Note: CLARA-21-ATELIER · Books, Vinyl & Paris Fund',
};

export const SUGAR_ATELIER_TEMPLATE: InvitationTemplateDefinition = {
  id: SUGAR_ATELIER_TEMPLATE_ID,
  category: 'birthday',
  birthdayAudience: 'adult',
  name: 'Sugar Atelier',
  subtitle: 'Patisserie Cake Factory',
  description:
    'A whimsical pastel cake conveyor pipes chocolate ganache, drops a glossy cherry, and lights birthday candles before raising a ribbon-crowned invitation card—complete with an interactive 3D blow-out-the-candles cake and bakery wish box.',
  collection: 'Adult Birthday',
  aspectRatio: '9:16',
  palette: SUGAR_ATELIER_PALETTE,
  openingVideoUrl: '/media/birthday/sugar-atelier-cake-factory-opening.mp4',
  openingPosterUrl: '/media/birthday/sugar-atelier-cake-factory-poster.jpg',
  finalBloomFrameUrl: '/media/birthday/sugar-atelier-cake-factory-final-frame.jpg',
  defaultContent: SUGAR_ATELIER_DEFAULT_CONTENT,
};

/* =====================================================================
   2. RETRO MIXTAPE — VINYL LOUNGE BIRTHDAY
   ===================================================================== */
export const RETRO_MIXTAPE_TEMPLATE_ID = 'retro-mixtape-vinyl-party';

export const RETRO_MIXTAPE_PALETTE = {
  primaryBlush: '#2A8C91',
  dustyRose: '#E27332',
  peach: '#F4DFC0',
  champagneGold: '#F3B552',
  lightGold: '#FCE3B2',
  ivory: '#FAF1DC',
  warmCocoa: '#1E1510',
  deepRose: '#C8561F',
} as const;

export const RETRO_MIXTAPE_DEFAULT_CONTENT: InvitationContent = {
  language: 'en',
  monogram: 'VOL. 25',
  introStanzaOne: 'SIDE A · PRESS PLAY FOR',
  introStanzaTwo: 'vinyl grooves, warm lights & midnight cake',
  partnerOne: 'MAYA',
  partnerTwo: 'MIXTAPE 25',
  weddingDate: 'Friday, 27 August 2027',
  weddingIsoDate: '2027-08-27T20:00:00+00:00',
  weddingTime: '8:00 PM · Doors & Vinyl Spin',
  venueName: 'The Velvet Groove Loft',
  venueLocation: 'Silver Lake, Los Angeles',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Silver+Lake,+Los+Angeles',
  additionalMessage:
    'Drop the needle on quarter-century memories—analog cocktails, live vinyl sets, and your favorite tracks.',
  celebrationDetails: 'LIVE VINYL DJ · MIXTAPE BAR · MIDNIGHT TOAST',
  rsvpDeadline: 'Drop your RSVP by 10 August 2027',
  rsvpEnabled: true,
  maxGuestsPerRsvp: 5,
  rsvpConfig: createBirthdayRsvpConfig({
    foodLabel: 'Late-Night Loft Bites',
    foodOptions: [
      'Wood-Fired Truffle Flatbread',
      'Crispy Nashville Hot Sliders',
      'Loaded Avocado Street Tacos (V)',
      'Warm Churro & Fudge Sundae',
    ],
    drinkLabel: 'Listening Bar Pour',
    drinkOptions: [
      'Tangerine Old Fashioned',
      'Teal Lagoon Gin Fizz',
      'Yuzu Ginger Mule (Zero-Proof)',
      'Craft Vinyl Lager',
    ],
    songRequestLabel: 'Add Your Track to Maya’s Birthday Mixtape',
  }),
  musicEnabled: true,
  musicTitle: 'Analog Groove Session',
  musicUrl: '/media/audio/ambient-theme.mp3',
  familiesLineOne: 'Executive Produced by Maya & Crew',
  familiesLineTwo: 'Recorded Live in Hi-Fi Stereo',
  loveStory: [
    {
      id: 'mix-m1',
      chapter: '01',
      year: 'TRACK 01',
      title: 'Golden Hour Vinyl Warm-Up',
      location: 'Analog Turntable Corner',
      story:
        'Browse Maya’s crate of 70s soul, 90s R&B, and indie classics—pick a sleeve and hand it to the booth for our opening hour.',
    },
    {
      id: 'mix-m2',
      chapter: '02',
      year: 'TRACK 02',
      title: 'The Custom Cassette Wall',
      location: 'Neon Booth Lounge',
      story:
        'Write a birthday dedication on a blank teal cassette J-card and snap an instant studio portrait to take home.',
    },
    {
      id: 'mix-m3',
      chapter: '03',
      year: 'TRACK 03',
      title: 'Side B Midnight Encore',
      location: 'Main Listening Floor',
      story:
        'Sparklers, tiramisu birthday cake, and a full-volume singalong countdown straight into year twenty-five.',
    },
  ],
  welcomeEventTitle: 'Soundcheck & Rooftop Sunset Vinyl',
  welcomeEventVenue: 'Loft Terrace Listening Deck',
  welcomeEventDate: 'Friday, 27 August 2027 · 7:30 PM',
  welcomeEventNote: 'Early crate-digging, sunset polaroids & chilled aperitifs',
  timeline: [
    {
      id: 'mix-t1',
      time: '8:00 PM',
      title: 'Track 01 · Needle Drop & Cocktails',
      subtitle: 'Warm soul grooves, retro snacks & custom mixtape bar',
    },
    {
      id: 'mix-t2',
      time: '9:15 PM',
      title: 'Track 02 · Live Vinyl Set',
      subtitle: 'All-vinyl disco, funk & throwback anthems on twin turntables',
    },
    {
      id: 'mix-t3',
      time: '10:30 PM',
      title: 'Track 03 · Cake & Quarter-Century Toast',
      subtitle: 'Candles, champagne pop & group studio photo',
    },
    {
      id: 'mix-t4',
      time: '11:00 PM',
      title: 'Track 04 · Side B Afterhours',
      subtitle: 'Guest song requests & nonstop dancefloor energy',
    },
  ],
  dressCodeTitle: 'Retro Analog Cool',
  dressCodeSubtitle:
    '70s–90s listening-lounge style: burnt tangerine, vintage teal, denim, leather jackets, satin shirts, or bold sunglasses.',
  stayIntro:
    'Street & valet parking right beside Sunset Junction, plus great neighborhood stays minutes away.',
  stayConciergeEmail: '',
  stayBookingCode: '',
  hotels: [
    {
      id: 'mix-loc-1',
      name: 'Silver Lake Pool & Inn',
      distance: '5 min walk from the loft',
      note: 'Mid-century boutique rooms & poolside morning coffee',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Silver+Lake+Pool+and+Inn,+Los+Angeles',
    },
    {
      id: 'mix-loc-2',
      name: 'Sunset Junction Valet',
      distance: 'Directly outside entrance',
      note: 'Complimentary validated valet for all birthday guests',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Sunset+Junction,+Los+Angeles',
    },
  ],
  giftHeadline: 'Bring your best dance move and a song for the turntable.',
  giftNote:
    'Want to leave a vinyl record or contribute to Maya’s Tokyo record-shop trip? Flip the cassette deck below.',
  giftRegistryLabel: 'Vinyl Wish-List & Tokyo Crate Fund',
  giftRegistryDetails: 'Liner Note: MAYA-VOL25 · Favorite Vinyls & Studio Gear',
};

export const RETRO_MIXTAPE_TEMPLATE: InvitationTemplateDefinition = {
  id: RETRO_MIXTAPE_TEMPLATE_ID,
  category: 'birthday',
  birthdayAudience: 'adult',
  name: 'Retro Mixtape',
  subtitle: 'Hi-Fi Vinyl & Cassette Lounge',
  description:
    'A teal cassette slides into a glowing vintage tape deck, pulses with neon equalizers, and unfolds a waveform liner-note card in front of spinning vinyl—paired with a 3D turntable countdown and flippable Side A / Side B cassette chapters.',
  collection: 'Adult Birthday',
  aspectRatio: '9:16',
  palette: RETRO_MIXTAPE_PALETTE,
  openingVideoUrl: '/media/birthday/retro-mixtape-vinyl-party-opening.mp4',
  openingPosterUrl: '/media/birthday/retro-mixtape-vinyl-party-poster.jpg',
  finalBloomFrameUrl: '/media/birthday/retro-mixtape-vinyl-party-final-frame.jpg',
  defaultContent: RETRO_MIXTAPE_DEFAULT_CONTENT,
};

/* =====================================================================
   3. COSMIC ORBIT — GALAXY HOLOGRAM BASH
   ===================================================================== */
export const COSMIC_ORBIT_TEMPLATE_ID = 'cosmic-orbit-galaxy-bash';

export const COSMIC_ORBIT_PALETTE = {
  primaryBlush: '#7C2AE8',
  dustyRose: '#E639B5',
  peach: '#26144A',
  champagneGold: '#38E8FF',
  lightGold: '#9AF6FF',
  ivory: '#0B061D',
  warmCocoa: '#F4F7FF',
  deepRose: '#E639B5',
} as const;

export const COSMIC_ORBIT_DEFAULT_CONTENT: InvitationContent = {
  language: 'en',
  monogram: 'ORBIT 18',
  introStanzaOne: 'INCOMING TRANSMISSION · MISSION',
  introStanzaTwo: 'blast off for neon beats & zero-gravity vibes',
  partnerOne: 'NOVA',
  partnerTwo: 'LEVEL 18',
  weddingDate: 'Saturday, 11 September 2027',
  weddingIsoDate: '2027-09-11T19:30:00+00:00',
  weddingTime: '7:30 PM · Ignition Sequence',
  venueName: 'Skyline Observatory Dome',
  venueLocation: 'Austin, Texas',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Downtown+Austin,+Texas',
  additionalMessage:
    'Step into a luminous galaxy lounge with laser constellations, cosmic mocktails, and holographic photo portals.',
  celebrationDetails: 'LASER DOME · STARDUST BAR · ORBITAL BEATS',
  rsvpDeadline: 'Confirm launch manifest by 28 August 2027',
  rsvpEnabled: true,
  maxGuestsPerRsvp: 6,
  rsvpConfig: createBirthdayRsvpConfig({
    foodLabel: 'Galactic Fuel Station',
    foodOptions: [
      'Meteorite Bao Buns & Crispy Fries',
      'Nebula Galaxy Mirror-Glaze Cake',
      'Starlight Margherita Pizza Slices',
      'Plant-Powered Cosmic Bowl (V)',
    ],
    drinkLabel: 'Zero-Gravity Elixir',
    drinkOptions: [
      'Color-Changing Butterfly Nebula Fizz',
      'Electric Cyan Citrus Punch',
      'Blackberry Stardust Soda',
      'Sparkling Lunar Water',
    ],
    songRequestLabel: 'Drop a Track for the Galaxy DJ Set',
  }),
  musicEnabled: true,
  musicTitle: 'Cosmic Orbit Synthwave Pulse',
  musicUrl: '/media/audio/ambient-theme.mp3',
  familiesLineOne: 'Mission Control · Hosted by Nova’s Crew',
  familiesLineTwo: 'Clear skies & neon energy required',
  loveStory: [
    {
      id: 'cos-m1',
      chapter: '01',
      year: 'SECTOR 01',
      title: 'Hologram Portal Entry',
      location: 'North Launch Tunnel',
      story:
        'Walk through synchronized cyan & magenta light rings to scan your boarding pass and snap a 360° slow-motion orbit clip.',
    },
    {
      id: 'cos-m2',
      chapter: '02',
      year: 'SECTOR 02',
      title: 'Stardust Mirror-Glaze Cake',
      location: 'Planetary Center Stage',
      story:
        'Watch dry-ice nebula clouds roll across the dessert table as Nova cuts the glowing galaxy cake beneath the dome projections.',
    },
    {
      id: 'cos-m3',
      chapter: '03',
      year: 'SECTOR 03',
      title: 'Hyperdrive Dancefloor',
      location: 'Main Starlight Arena',
      story:
        'Live electronic DJ, glowing LED wristbands synced to the beat, and midnight confetti comets.',
    },
  ],
  welcomeEventTitle: 'Stargazing Rooftop Pre-Launch',
  welcomeEventVenue: 'Observatory Upper Deck',
  welcomeEventDate: 'Saturday, 11 September 2027 · 7:00 PM',
  welcomeEventNote: 'Telescope sky viewing & glowing nebula welcome drinks',
  timeline: [
    {
      id: 'cos-t1',
      time: '7:30 PM',
      title: 'T-Minus 0 · Boarding & Light Tunnel',
      subtitle: 'Collect glowing wristbands & color-shifting nebula drinks',
    },
    {
      id: 'cos-t2',
      time: '8:30 PM',
      title: 'Orbit Phase · Street Bites & Arcade',
      subtitle: 'Neon air hockey, 360° galaxy booth & cosmic fuel stations',
    },
    {
      id: 'cos-t3',
      time: '9:45 PM',
      title: 'Supernova · Cake & Level 18 Toast',
      subtitle: 'Sparkler countdown, wish hologram & group launch photo',
    },
    {
      id: 'cos-t4',
      time: '10:15 PM',
      title: 'Warp Speed · Midnight Laser Set',
      subtitle: 'Full dome starlight visuals & nonstop synth-pop finale',
    },
  ],
  dressCodeTitle: 'Neon Cosmic & Metallic Glow',
  dressCodeSubtitle:
    'Bring the starlight: iridescent silver, midnight black, electric cyan, neon magenta, or futuristic street glam.',
  stayIntro:
    'Easy rideshare drop-off at the Observatory South Plaza, with skyline hotels right down the avenue.',
  stayConciergeEmail: '',
  stayBookingCode: '',
  hotels: [
    {
      id: 'cos-loc-1',
      name: 'Observatory South Launch Pad',
      distance: 'Main entrance drop-off',
      note: 'Free guest parking deck on Level 2 with direct elevator to the dome',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Downtown+Austin,+Texas',
    },
    {
      id: 'cos-loc-2',
      name: 'W Austin Skyline Suites',
      distance: '6 min ride from venue',
      note: 'Stylish downtown hub for friends flying in for the weekend',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=W+Austin,+Texas',
    },
  ],
  giftHeadline: 'Your energy in our orbit is the brightest gift in the galaxy.',
  giftNote:
    'If you’d like to beam over a birthday surprise, tap the holographic transmission core below.',
  giftRegistryLabel: 'Nova’s Level 18 Gear & College Tech Fund',
  giftRegistryDetails: 'Transmission Code: NOVA-ORBIT-18 · Camera & Music Fund',
};

export const COSMIC_ORBIT_TEMPLATE: InvitationTemplateDefinition = {
  id: COSMIC_ORBIT_TEMPLATE_ID,
  category: 'birthday',
  birthdayAudience: 'adult',
  name: 'Cosmic Orbit',
  subtitle: 'Neon Galaxy & Hologram HUD',
  description:
    'A luminous ringed planet expands across deep nebula space before beaming up a glowing cyan holographic screen—featuring a 3D spinning orbital countdown, interactive star-wish hologram deck, and futuristic mission timeline.',
  collection: 'Adult Birthday',
  aspectRatio: '9:16',
  palette: COSMIC_ORBIT_PALETTE,
  openingVideoUrl: '/media/birthday/cosmic-orbit-galaxy-bash-opening.mp4',
  openingPosterUrl: '/media/birthday/cosmic-orbit-galaxy-bash-poster.jpg',
  finalBloomFrameUrl: '/media/birthday/cosmic-orbit-galaxy-bash-final-frame.jpg',
  defaultContent: COSMIC_ORBIT_DEFAULT_CONTENT,
};

/* =====================================================================
   4. JUNGLE SAFARI — EXPEDITION BIRTHDAY
   ===================================================================== */
export const JUNGLE_SAFARI_TEMPLATE_ID = 'jungle-safari-expedition';

export const JUNGLE_SAFARI_PALETTE = {
  primaryBlush: '#3D7A44',
  dustyRose: '#DF4B32',
  peach: '#F7E7C8',
  champagneGold: '#E89B2D',
  lightGold: '#FCE3A9',
  ivory: '#FFF9EE',
  warmCocoa: '#3B2311',
  deepRose: '#215B33',
} as const;

export const JUNGLE_SAFARI_DEFAULT_CONTENT: InvitationContent = {
  language: 'en',
  monogram: 'WILD 5',
  introStanzaOne: 'GRAB YOUR EXPLORER HAT!',
  introStanzaTwo: 'join our wild safari adventure & cake hunt',
  partnerOne: 'LEO',
  partnerTwo: 'TURNS 5',
  weddingDate: 'Sunday, 24 October 2027',
  weddingIsoDate: '2027-10-24T14:00:00+00:00',
  weddingTime: '2:00 PM – 5:30 PM',
  venueName: 'Emerald Canopy Adventure Park',
  venueLocation: 'San Diego, California',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Balboa+Park,+San+Diego,+California',
  additionalMessage:
    'Roaring good fun with safari treasure maps, animal face painting, and jungle cupcakes under sunny palms!',
  celebrationDetails: 'SAFARI TREASURE HUNT · ANIMAL CRAFTS · ROARING CAKE',
  rsvpDeadline: 'Please RSVP by 10 October 2027',
  rsvpEnabled: true,
  maxGuestsPerRsvp: 6,
  rsvpConfig: createBirthdayRsvpConfig({
    foodLabel: 'Explorer Picnic Box',
    foodOptions: [
      'Lion Paw Mini Burgers & Fruit',
      'Safari Chicken Tenders & Waffle Fries',
      'Jungle Veggie & Cheese Bento (V)',
      'Tropical Fruit & Banana Muffin Pack',
    ],
    drinkLabel: 'Basecamp Refreshment',
    drinkOptions: [
      'Mango Pineapple Jungle Juice',
      'Fresh Strawberry Lemonade',
      'Organic Apple Juice Box',
      'Iced Honey Mint Tea (For Grown-Ups)',
    ],
    songRequestLabel: 'Favorite Kid-Friendly Party Song',
    customFields: [
      {
        id: 'explorer-hat',
        label: 'Need a Safari Explorer Hat & Binoculars Kit?',
        type: 'choice',
        scope: 'guest',
        options: ['Yes, reserve a kid kit!', 'Adult guest (no kit needed)'],
      },
    ],
  }),
  musicEnabled: true,
  musicTitle: 'Sunny Canopy Safari Adventure',
  musicUrl: '/media/audio/ambient-theme.mp3',
  familiesLineOne: 'Hosted by Leo’s Parents, Hannah & Daniel',
  familiesLineTwo: 'Siblings & family explorers warmly welcome!',
  loveStory: [
    {
      id: 'saf-m1',
      chapter: '01',
      year: 'STOP 01',
      title: 'Macaw Feather Welcome',
      location: 'Bamboo Basecamp Gate',
      story:
        'Every young explorer checks in for a khaki pith helmet, toy binoculars, and their very own stamped safari trail map.',
    },
    {
      id: 'saf-m2',
      chapter: '02',
      year: 'STOP 02',
      title: 'The Great Paw-Print Hunt',
      location: 'Sunny Palm Meadow',
      story:
        'Follow golden paw prints through the garden to find friendly elephant, lion, giraffe, and zebra stickers for a prize chest.',
    },
    {
      id: 'saf-m3',
      chapter: '03',
      year: 'STOP 03',
      title: 'Roaring Birthday Cake',
      location: 'Treehouse Picnic Pavilion',
      story:
        'Sing Happy Birthday under fluttering butterflies with jungle cupcakes, tropical fruit skewers, and explorer goodie bags.',
    },
  ],
  welcomeEventTitle: 'Explorer Gear Check-In & Face Painting',
  welcomeEventVenue: 'Treehouse Shade Pavilion',
  welcomeEventDate: 'Sunday, 24 October 2027 · 2:00 PM',
  welcomeEventNote: 'Safari hats, animal stickers & cool mango lemonade on arrival',
  timeline: [
    {
      id: 'saf-t1',
      time: '2:00 PM',
      title: 'Basecamp Check-In & Explorer Hats',
      subtitle: 'Safari vest station, face painting & jungle photo jeep',
    },
    {
      id: 'saf-t2',
      time: '2:45 PM',
      title: 'Wild Paw-Print Treasure Hunt',
      subtitle: 'Interactive garden trail with animal clue cards & prizes',
    },
    {
      id: 'saf-t3',
      time: '3:45 PM',
      title: 'Safari Picnic & Jungle Storytelling',
      subtitle: 'Explorer lunch boxes, tropical juice & friendly puppet show',
    },
    {
      id: 'saf-t4',
      time: '4:30 PM',
      title: 'Roaring 5th Birthday Cake & Piñata',
      subtitle: 'Blow out five candles, lion piñata & explorer favor backpacks',
    },
  ],
  dressCodeTitle: 'Sunny Safari Playwear',
  dressCodeSubtitle:
    'Comfy play clothes & sneakers for running! Khaki, leafy green, sunny yellow, terracotta orange, or fun animal prints.',
  stayIntro:
    'Free family parking right beside the Emerald Canopy Pavilion with stroller-friendly garden paths all the way in.',
  stayConciergeEmail: '',
  stayBookingCode: '',
  hotels: [
    {
      id: 'saf-loc-1',
      name: 'Canopy North Family Parking',
      distance: '2 min stroller walk to pavilion',
      note: 'Reserved shade spots right next to the bamboo arch entrance',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Balboa+Park,+San+Diego,+California',
    },
    {
      id: 'saf-loc-2',
      name: 'Picnic Meadow Rest & Snack Tent',
      distance: 'Inside basecamp grounds',
      note: 'Shaded seating, iced coffee bar & changing station for parents',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Balboa+Park,+San+Diego,+California',
    },
  ],
  giftHeadline: 'Celebrating with Leo’s favorite friends is the best adventure!',
  giftNote:
    'No gifts required—if you’d like ideas, tap the wooden explorer trunk below to peek at Leo’s favorite books & wildlife toys.',
  giftRegistryLabel: 'Leo’s 5th Birthday Adventure Wish-List',
  giftRegistryDetails: 'Wish-List Note: LEO-SAFARI-5 · Picture Books, Lego & Zoo Pass',
};

export const JUNGLE_SAFARI_TEMPLATE: InvitationTemplateDefinition = {
  id: JUNGLE_SAFARI_TEMPLATE_ID,
  category: 'birthday',
  birthdayAudience: 'kids',
  name: 'Jungle Safari',
  subtitle: 'Wild Expedition & Animal Scroll',
  description:
    'A sunny safari jeep rolls past smiling jungle friends while a scarlet macaw delivers an orange-ribboned parchment scroll decorated with animal stickers—paired with a 3D Safari Sticker Passport, spinning explorer compass countdown, and interactive treasure trunk.',
  collection: 'Kids Birthday',
  aspectRatio: '9:16',
  palette: JUNGLE_SAFARI_PALETTE,
  openingVideoUrl: '/media/birthday/jungle-safari-expedition-opening.mp4',
  openingPosterUrl: '/media/birthday/jungle-safari-expedition-poster.jpg',
  finalBloomFrameUrl: '/media/birthday/jungle-safari-expedition-final-frame.jpg',
  defaultContent: JUNGLE_SAFARI_DEFAULT_CONTENT,
};

/* =====================================================================
   5. DINO EXPEDITION — JURASSIC HATCH KIDS BIRTHDAY
   ===================================================================== */
export const DINO_EXPEDITION_TEMPLATE_ID = 'dino-expedition-jurassic-hatch';

export const DINO_EXPEDITION_PALETTE = {
  primaryBlush: '#3B6E38',
  dustyRose: '#C45B24',
  peach: '#F5E7C6',
  champagneGold: '#D9932C',
  lightGold: '#FCE3A6',
  ivory: '#FBF5E8',
  warmCocoa: '#352212',
  deepRose: '#9E4315',
} as const;

export const DINO_EXPEDITION_DEFAULT_CONTENT: InvitationContent = {
  language: 'en',
  monogram: 'ROAR 6',
  introStanzaOne: 'CALLING ALL JUNIOR PALEONTOLOGISTS!',
  introStanzaTwo: 'grab your brush for a dino-mite celebration',
  partnerOne: 'MAX',
  partnerTwo: 'TURNS 6',
  weddingDate: 'Saturday, 15 May 2027',
  weddingIsoDate: '2027-05-15T14:00:00+00:00',
  weddingTime: '2:00 PM – 5:30 PM',
  venueName: 'Dino Ridge Excavation Camp',
  venueLocation: 'Denver, Colorado',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Denver+Museum+of+Nature+and+Science,+Colorado',
  additionalMessage:
    'Fossil digs, hatching dino eggs, volcano cupcakes, and prehistoric fun for every brave explorer!',
  celebrationDetails: 'FOSSIL DIG PIT · DINO EGG HUNT · VOLCANO CAKE',
  rsvpDeadline: 'Please RSVP by 1 May 2027',
  rsvpEnabled: true,
  maxGuestsPerRsvp: 6,
  rsvpConfig: createBirthdayRsvpConfig({
    foodLabel: 'Basecamp Dino Lunchbox',
    foodOptions: [
      'T-Rex Crispy Nuggets & Fruit',
      'Brontosaurus Cheesy Pizza Slices',
      'Herbivore Veggie & Hummus Pack (V)',
      'Stego Mini Turkey Sliders',
    ],
    drinkLabel: 'Volcano Refreshment',
    drinkOptions: [
      'Lava Berry Punch',
      'Swamp Lime Lemonade',
      'Organic Apple Juice Box',
      'Iced Brew Coffee (For Parents)',
    ],
    songRequestLabel: 'Favorite Kid Party Jam',
    customFields: [
      {
        id: 'dino-dig-kit',
        label: 'Reserve a Junior Paleontologist Hat & Brush?',
        type: 'choice',
        scope: 'guest',
        options: ['Yes, reserve a dig kit!', 'Parent / Grown-up guest'],
      },
    ],
  }),
  musicEnabled: true,
  musicTitle: 'Jurassic Campfire Adventure',
  musicUrl: '/media/audio/ambient-theme.mp3',
  familiesLineOne: 'Hosted by Max’s Parents, Rachel & Tom',
  familiesLineTwo: 'Siblings & fellow dino rangers warmly welcome!',
  loveStory: [
    {
      id: 'dino-m1',
      chapter: '01',
      year: 'DIG SITE 01',
      title: 'The Fossil Brush Pit',
      location: 'Canyon Sand Deck',
      story:
        'Pick up your wooden excavation brush and sifter to uncover glowing T-Rex fossils and sparkling amber stones hidden in the warm sand.',
    },
    {
      id: 'dino-m2',
      chapter: '02',
      year: 'DIG SITE 02',
      title: 'Hatching Dino Eggs',
      location: 'Volcano Ridge Tent',
      story:
        'Every young explorer cracks open a fizzy dinosaur egg to adopt a miniature hatchling buddy to take home.',
    },
    {
      id: 'dino-m3',
      chapter: '03',
      year: 'DIG SITE 03',
      title: 'Roaring Volcano Cake',
      location: 'Campfire Pavilion',
      story:
        'Gather around the bubbling volcano cake as Max blows out six glowing candles before the dino piñata finale!',
    },
  ],
  welcomeEventTitle: 'Ranger Badge & Explorer Hat Check-In',
  welcomeEventVenue: 'Timber Arch Basecamp Gate',
  welcomeEventDate: 'Saturday, 15 May 2027 · 2:00 PM',
  welcomeEventNote: 'Safari explorer hats, magnifying glasses & chilled lava punch on arrival',
  timeline: [
    {
      id: 'dino-t1',
      time: '2:00 PM',
      title: 'Camp Check-In & Fossil Gear',
      subtitle: 'Collect explorer hats, dino tattoos & ranger stamp cards',
    },
    {
      id: 'dino-t2',
      time: '2:40 PM',
      title: 'T-Rex Fossil Dig & Egg Hatch',
      subtitle: 'Interactive sand excavation & fizzing baby dino egg reveal',
    },
    {
      id: 'dino-t3',
      time: '3:45 PM',
      title: 'Prehistoric Picnic & Volcano Science',
      subtitle: 'Dino lunchboxes & bubbly baking-soda volcano eruption show',
    },
    {
      id: 'dino-t4',
      time: '4:30 PM',
      title: 'Roaring 6th Cake & Dino Goodie Packs',
      subtitle: 'Six birthday candles, group roar photo & fossil backpacks',
    },
  ],
  dressCodeTitle: 'Comfy Explorer & Dino Gear',
  dressCodeSubtitle:
    'Sneakers and play-ready outfits built for digging! Khaki, leafy green, volcano orange, or your favorite dinosaur tee.',
  stayIntro:
    'Free family parking right outside Dino Ridge Pavilion with shaded picnic tables and stroller-friendly trails.',
  stayConciergeEmail: '',
  stayBookingCode: '',
  hotels: [
    {
      id: 'dino-loc-1',
      name: 'Canyon North Family Lot',
      distance: '2 min walk to excavation gate',
      note: 'Plenty of free parking right next to the main wooden arch',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Denver+Museum+of+Nature+and+Science,+Colorado',
    },
    {
      id: 'dino-loc-2',
      name: 'Parents Shade & Espresso Tent',
      distance: 'Right beside the fossil pit',
      note: 'Comfy lounge chairs, iced lattes & snacks for parents while kids dig',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=City+Park,+Denver,+Colorado',
    },
  ],
  giftHeadline: 'Digging up laughs with Max’s friends is the greatest treasure!',
  giftNote:
    'No gifts needed—if you’d like ideas, tap the amber fossil crate below to peek at Max’s favorite dino books & building kits.',
  giftRegistryLabel: 'Max’s 6th Birthday Dino Wish-List',
  giftRegistryDetails: 'Wish-List Note: MAX-DINO-6 · Dinosaur Encyclopedias, Magnet Tiles & Science Kits',
};

export const DINO_EXPEDITION_TEMPLATE: InvitationTemplateDefinition = {
  id: DINO_EXPEDITION_TEMPLATE_ID,
  category: 'birthday',
  birthdayAudience: 'kids',
  name: 'Dino Expedition',
  subtitle: 'Jurassic Hatch & Fossil Dig',
  description:
    'A fossil brush uncovers a T-Rex skull and hatches a glowing baby dinosaur holding a parchment scroll—paired with an interactive 3D Fossil Excavation Checklist, volcanic ember particles, and dino-egg countdown.',
  collection: 'Kids Birthday',
  aspectRatio: '9:16',
  palette: DINO_EXPEDITION_PALETTE,
  openingVideoUrl: '/media/birthday/dino-expedition-opening.mp4',
  openingPosterUrl: '/media/birthday/dino-expedition-poster.jpg',
  finalBloomFrameUrl: '/media/birthday/dino-expedition-final-frame.jpg',
  defaultContent: DINO_EXPEDITION_DEFAULT_CONTENT,
};

/* =====================================================================
   6. UNICORN KINGDOM — RAINBOW CLOUD CASTLE KIDS BIRTHDAY
   ===================================================================== */
export const UNICORN_KINGDOM_TEMPLATE_ID = 'unicorn-kingdom-cloud-castle';

export const UNICORN_KINGDOM_PALETTE = {
  primaryBlush: '#E5A8E8',
  dustyRose: '#9D4BBF',
  peach: '#FCE6F6',
  champagneGold: '#D8A84B',
  lightGold: '#FFF0C2',
  ivory: '#FDF9FF',
  warmCocoa: '#3F2357',
  deepRose: '#7E359E',
} as const;

export const UNICORN_KINGDOM_DEFAULT_CONTENT: InvitationContent = {
  language: 'en',
  monogram: 'MAGICAL 7',
  introStanzaOne: 'BEYOND THE RAINBOW CLOUDS —',
  introStanzaTwo: 'you are royally invited to a unicorn celebration!',
  partnerOne: 'LUNA',
  partnerTwo: 'TURNS 7',
  weddingDate: 'Sunday, 6 June 2027',
  weddingIsoDate: '2027-06-06T15:00:00+00:00',
  weddingTime: '3:00 PM – 6:00 PM',
  venueName: 'Starlight Cloud Conservatory',
  venueLocation: 'Santa Barbara, California',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Santa+Barbara,+California',
  additionalMessage:
    'Shimmering rainbows, fairy-floss clouds, unicorn crown crafting, and a magical birthday wish beneath the castle spires!',
  celebrationDetails: 'UNICORN CROWNS · RAINBOW CUPCAKES · STARLIGHT MAGIC',
  rsvpDeadline: 'Kindly RSVP by 20 May 2027',
  rsvpEnabled: true,
  maxGuestsPerRsvp: 6,
  rsvpConfig: createBirthdayRsvpConfig({
    foodLabel: 'Cloud Castle Feast Pick',
    foodOptions: [
      'Rainbow Fruit & Star Sandwiches',
      'Fairy-Dust Mini Margherita Pizzas',
      'Unicorn Mac & Cheese Cups',
      'Berry Parfait & Pretzel Wands (V)',
    ],
    drinkLabel: 'Stardust Elixir',
    drinkOptions: [
      'Sparkling Pink Cotton-Candy Lemonade',
      'Pastel Berry Smoothie Cup',
      'Apple Juice Star Pouch',
      'Iced Lavender Vanilla Latte (Parents)',
    ],
    songRequestLabel: 'Favorite Magical Sing-Along Song',
    customFields: [
      {
        id: 'unicorn-headband',
        label: 'Reserve a Golden Unicorn Crown & Wand?',
        type: 'choice',
        scope: 'guest',
        options: ['Yes, please!', 'Adult guest (no crown needed)'],
      },
    ],
  }),
  musicEnabled: true,
  musicTitle: 'Cloud Castle Harp & Stardust',
  musicUrl: '/media/audio/ambient-theme.mp3',
  familiesLineOne: 'Hosted with stardust by Luna’s Parents, Sophia & Marco',
  familiesLineTwo: 'Little princes, princesses & dreamers all welcome!',
  loveStory: [
    {
      id: 'uni-m1',
      chapter: '01',
      year: 'CLOUD 01',
      title: 'Royal Crown & Mane Salon',
      location: 'Lavender Ribbon Gazebo',
      story:
        'Design your own golden unicorn headband with silk flowers, pastel ribbons, and biodegradable star glitter face art.',
    },
    {
      id: 'uni-m2',
      chapter: '02',
      year: 'CLOUD 02',
      title: 'Rainbow Potion & Slime Lab',
      location: 'Crystal Terrace Table',
      story:
        'Swirl fluffy lavender, mint, and rose cloud slime with shimmering star confetti to bottle up and bring home.',
    },
    {
      id: 'uni-m3',
      chapter: '03',
      year: 'CLOUD 03',
      title: 'Castle Cake & Bubble Wish',
      location: 'Starlight Garden Lawn',
      story:
        'Blow out seven golden candles on the rainbow castle cake surrounded by floating iridescent soap bubbles!',
    },
  ],
  welcomeEventTitle: 'Rainbow Ribbon Gate & Unicorn Ears',
  welcomeEventVenue: 'Pastel Garden Entry Arch',
  welcomeEventDate: 'Sunday, 6 June 2027 · 3:00 PM',
  welcomeEventNote: 'Sparkling pink lemonade, unicorn headbands & fairy-wing photo backdrop',
  timeline: [
    {
      id: 'uni-t1',
      time: '3:00 PM',
      title: 'Royal Arrival & Crown Station',
      subtitle: 'Custom unicorn headbands, glitter cheeks & cloud photo arch',
    },
    {
      id: 'uni-t2',
      time: '3:40 PM',
      title: 'Fluffy Cloud Slime & Magic Show',
      subtitle: 'Interactive rainbow wand tricks & sparkling slime jars',
    },
    {
      id: 'uni-t3',
      time: '4:40 PM',
      title: 'Starlight Tea Party & Cupcakes',
      subtitle: 'Star-shaped sandwiches, rainbow fruit wands & fairy floss',
    },
    {
      id: 'uni-t4',
      time: '5:15 PM',
      title: 'Seven Golden Candles & Bubble Parade',
      subtitle: 'Birthday wish, castle cake cutting & starlight favor bags',
    },
  ],
  dressCodeTitle: 'Pastel Rainbow & Sparkle',
  dressCodeSubtitle:
    'Tutus, sparkly sneakers, lavender, blush pink, sky blue, soft gold, or cozy unicorn tees ready for twirling!',
  stayIntro:
    'Easy garden-side parking right by the Starlight Conservatory gate with shaded seating for parents.',
  stayConciergeEmail: '',
  stayBookingCode: '',
  hotels: [
    {
      id: 'uni-loc-1',
      name: 'Conservatory Garden Lot',
      distance: '1 min walk to rainbow arch',
      note: 'Complimentary family parking directly across from the courtyard',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Santa+Barbara,+California',
    },
    {
      id: 'uni-loc-2',
      name: 'Parent Tea & Pastry Lounge',
      distance: 'Inside sunlit conservatory',
      note: 'Relaxed seating with iced lavender tea, scones & panoramic view of play lawn',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Santa+Barbara,+California',
    },
  ],
  giftHeadline: 'Sharing this magical afternoon with Luna is the brightest wish!',
  giftNote:
    'Your presence is plenty—if you’d like a peek at Luna’s favorite art supplies & fairy tales, open the golden star chest below.',
  giftRegistryLabel: 'Luna’s 7th Birthday Starlight Wish-List',
  giftRegistryDetails: 'Wish-List Note: LUNA-MAGIC-7 · Watercolor Sets, Storybook Treasury & Roller Skates',
};

export const UNICORN_KINGDOM_TEMPLATE: InvitationTemplateDefinition = {
  id: UNICORN_KINGDOM_TEMPLATE_ID,
  category: 'birthday',
  birthdayAudience: 'kids',
  name: 'Unicorn Kingdom',
  subtitle: 'Rainbow Cloud Castle & Crown',
  description:
    'A pastel unicorn leaps across stardust clouds to reveal a golden-crowned fairytale castle invitation—complete with an interactive 3D Tap-the-Clouds Wish Catcher, rainbow shimmer cards, and starlight wish chest.',
  collection: 'Kids Birthday',
  aspectRatio: '9:16',
  palette: UNICORN_KINGDOM_PALETTE,
  openingVideoUrl: '/media/birthday/unicorn-kingdom-opening.mp4',
  openingPosterUrl: '/media/birthday/unicorn-kingdom-poster.jpg',
  finalBloomFrameUrl: '/media/birthday/unicorn-kingdom-final-frame.jpg',
  defaultContent: UNICORN_KINGDOM_DEFAULT_CONTENT,
};

/* =====================================================================
   7. CANDY KINGDOM — GINGERBREAD SUGAR BASH KIDS BIRTHDAY
   ===================================================================== */
export const CANDY_KINGDOM_TEMPLATE_ID = 'candy-kingdom-gingerbread-bash';

export const CANDY_KINGDOM_PALETTE = {
  primaryBlush: '#F29BB8',
  dustyRose: '#D64C7D',
  peach: '#FCE8EE',
  champagneGold: '#C87D44',
  lightGold: '#FBE2B9',
  ivory: '#FFF8F6',
  warmCocoa: '#4B241A',
  deepRose: '#B53564',
} as const;

export const CANDY_KINGDOM_DEFAULT_CONTENT: InvitationContent = {
  language: 'en',
  monogram: 'SWEET 6',
  introStanzaOne: 'WELCOME TO THE SUGAR KINGDOM!',
  introStanzaTwo: 'sprinkles, cookies & lollipop giggles await',
  partnerOne: 'CHLOE',
  partnerTwo: 'TURNS 6',
  weddingDate: 'Saturday, 14 August 2027',
  weddingIsoDate: '2027-08-14T14:30:00+00:00',
  weddingTime: '2:30 PM – 5:30 PM',
  venueName: 'Sweet Swirl Cottage Courtyard',
  venueLocation: 'Portland, Oregon',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Portland,+Oregon',
  additionalMessage:
    'Step inside a whimsical Candyland of cookie decorating, swirl lollipops, gumdrop games, and pink satin ribbons!',
  celebrationDetails: 'COOKIE DECORATING · CANDY BAR · SWEET PIÑATA',
  rsvpDeadline: 'Please RSVP by 1 August 2027',
  rsvpEnabled: true,
  maxGuestsPerRsvp: 6,
  rsvpConfig: createBirthdayRsvpConfig({
    foodLabel: 'Sweet Cottage Party Plate',
    foodOptions: [
      'Heart-Shaped Cheese Pizza & Berries',
      'Mini Crispy Chicken Waffle Bites',
      'Rainbow Veggie Pinwheels & Dip (V)',
      'Buttermilk Pancake & Fruit Skewers',
    ],
    drinkLabel: 'Candy Shop Sip',
    drinkOptions: [
      'Strawberry Swirl Milkshake',
      'Minty Pink Lemonade',
      'Organic Apple Juice Box',
      'Iced Caramel Latte (For Grown-Ups)',
    ],
    songRequestLabel: 'Favorite Happy Dance Song',
    customFields: [
      {
        id: 'chef-apron',
        label: 'Reserve a Junior Cookie Chef Apron & Hat?',
        type: 'choice',
        scope: 'guest',
        options: ['Yes, save a chef set!', 'Adult guest (no apron needed)'],
      },
    ],
  }),
  musicEnabled: true,
  musicTitle: 'Lollipop Carousel Waltz',
  musicUrl: '/media/audio/ambient-theme.mp3',
  familiesLineOne: 'Hosted by Chloe’s Parents, Emily & Jason',
  familiesLineTwo: 'Nut-free treats & smiles for the whole family!',
  loveStory: [
    {
      id: 'candy-m1',
      chapter: '01',
      year: 'STATION 01',
      title: 'Gingerbread Cookie Bakery',
      location: 'Pink Ribbon Kitchen',
      story:
        'Put on a miniature chef hat and pipe pastel buttercream, rainbow nonpareils, and candy stars onto fresh scalloped sugar cookies.',
    },
    {
      id: 'candy-m2',
      chapter: '02',
      year: 'STATION 02',
      title: 'Lollipop Ring Toss',
      location: 'Gumdrop Meadow Lawn',
      story:
        'Toss pastel rings onto giant peppermint swirl poles to win golden chocolate coins and gummy bear pouches.',
    },
    {
      id: 'candy-m3',
      chapter: '03',
      year: 'STATION 03',
      title: 'Six Candles & Sprinkle Cake',
      location: 'Candy Cottage Gazebo',
      story:
        'Gather for Chloe’s six-candle wish, rainbow confetti cake slices, and custom build-your-own candy favor boxes!',
    },
  ],
  welcomeEventTitle: 'Junior Chef Aprons & Swirl Lollipops',
  welcomeEventVenue: 'Peppermint Porch Entry',
  welcomeEventDate: 'Saturday, 14 August 2027 · 2:30 PM',
  welcomeEventNote: 'Personalized mini aprons, pink lemonade & cotton-candy photo booth',
  timeline: [
    {
      id: 'candy-t1',
      time: '2:30 PM',
      title: 'Cottage Welcome & Chef Hats',
      subtitle: 'Pick your mini apron, pastel stickers & candy-cane portraits',
    },
    {
      id: 'candy-t2',
      time: '3:05 PM',
      title: 'Scalloped Cookie Decorating Lab',
      subtitle: 'Frosting bags, rainbow sprinkles & edible shimmer pearls',
    },
    {
      id: 'candy-t3',
      time: '4:00 PM',
      title: 'Gumdrop Games & Lollipop Toss',
      subtitle: 'Playful lawn games, musical sprinkles & candy prizes',
    },
    {
      id: 'candy-t4',
      time: '4:45 PM',
      title: 'Birthday Cake & Build-a-Candy Box',
      subtitle: 'Six candles, frosted confetti cake & take-home sweet boxes',
    },
  ],
  dressCodeTitle: 'Pastel Candy Pop',
  dressCodeSubtitle:
    'Playful outfits in strawberry pink, mint swirl, buttercream yellow, cocoa gingerbread, or comfy sprinkles chic!',
  stayIntro:
    'Easy driveway drop-off and free street parking right beside the Sweet Swirl Courtyard gate.',
  stayConciergeEmail: '',
  stayBookingCode: '',
  hotels: [
    {
      id: 'candy-loc-1',
      name: 'Courtyard Maple Street Parking',
      distance: '1 min walk to pink ribbon gate',
      note: 'Shaded curbside spots reserved along the front garden fence',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Portland,+Oregon',
    },
    {
      id: 'candy-loc-2',
      name: 'Grown-Ups Café Porch',
      distance: 'Inside the courtyard garden',
      note: 'Fresh espresso, iced tea & savory brioche bites for parents',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Portland,+Oregon',
    },
  ],
  giftHeadline: 'Celebrating with Chloe’s sweet friends is the yummiest gift!',
  giftNote:
    'No gifts required—if you’d like ideas, tap the pink ribbon cookie tin below to peek at Chloe’s craft & storybook favorites.',
  giftRegistryLabel: 'Chloe’s 6th Birthday Sweet Wish-List',
  giftRegistryDetails: 'Wish-List Note: CHLOE-CANDY-6 · Baking Play Sets, Bead Kits & Picture Books',
};

export const CANDY_KINGDOM_TEMPLATE: InvitationTemplateDefinition = {
  id: CANDY_KINGDOM_TEMPLATE_ID,
  category: 'birthday',
  birthdayAudience: 'kids',
  name: 'Candy Kingdom',
  subtitle: 'Gingerbread & Frosted Cookie',
  description:
    'A cheerful gingerbread chef opens a candy cottage and swirls pink satin ribbons into a sprinkled scalloped cookie invitation—featuring an interactive 3D Sweet Treat Picker, spinning lollipop countdown, and ribbon cookie tin.',
  collection: 'Kids Birthday',
  aspectRatio: '9:16',
  palette: CANDY_KINGDOM_PALETTE,
  openingVideoUrl: '/media/birthday/candy-kingdom-opening.mp4',
  openingPosterUrl: '/media/birthday/candy-kingdom-poster.jpg',
  finalBloomFrameUrl: '/media/birthday/candy-kingdom-final-frame.jpg',
  defaultContent: CANDY_KINGDOM_DEFAULT_CONTENT,
};

/* =====================================================================
   8. PIRATE QUEST — TREASURE ISLAND KIDS BIRTHDAY
   ===================================================================== */
export const PIRATE_QUEST_TEMPLATE_ID = 'pirate-quest-treasure-island';

export const PIRATE_QUEST_PALETTE = {
  primaryBlush: '#1B5E73',
  dustyRose: '#B8392E',
  peach: '#F2E5C6',
  champagneGold: '#C8922A',
  lightGold: '#FCE3A0',
  ivory: '#FBF4E4',
  warmCocoa: '#2D1D11',
  deepRose: '#8F2920',
} as const;

export const PIRATE_QUEST_DEFAULT_CONTENT: InvitationContent = {
  language: 'en',
  monogram: 'AHOY 7',
  introStanzaOne: 'ALL HANDS ON DECK, MATEYS!',
  introStanzaTwo: 'set sail for gold coins & birthday treasure',
  partnerOne: 'FINN',
  partnerTwo: 'TURNS 7',
  weddingDate: 'Saturday, 18 September 2027',
  weddingIsoDate: '2027-09-18T14:00:00+00:00',
  weddingTime: '2:00 PM – 5:30 PM',
  venueName: 'Smuggler’s Cove Beach Pavilion',
  venueLocation: 'Monterey, California',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Monterey+Bay,+California',
  additionalMessage:
    'Follow the flaming X across the cove for treasure map clues, foam-sword duels, pirate ship cake, and golden doubloons!',
  celebrationDetails: 'TREASURE MAP HUNT · WALK THE PLANK · GOLD COIN CAKE',
  rsvpDeadline: 'Send bottle RSVP by 4 September 2027',
  rsvpEnabled: true,
  maxGuestsPerRsvp: 6,
  rsvpConfig: createBirthdayRsvpConfig({
    foodLabel: 'Galley Feast Ration',
    foodOptions: [
      'Captain’s Crispy Fish & Chips Basket',
      'Cannonball Meatball & Cheese Sliders',
      'Shipwreck Pepperoni Pizza Slices',
      'Island Fruit & Veggie Boats (V)',
    ],
    drinkLabel: 'Ship’s Grog (Kid-Friendly)',
    drinkOptions: [
      'Blue Lagoon Coconut Punch',
      'Golden Mango Ginger Fizz',
      'Organic Berry Juice Box',
      'Iced Sea-Salt Cold Brew (Parents)',
    ],
    songRequestLabel: 'Sea Shanty or Party Song Request',
    customFields: [
      {
        id: 'pirate-gear',
        label: 'Reserve a Captain’s Hat, Eye Patch & Foam Sword?',
        type: 'choice',
        scope: 'guest',
        options: ['Aye! Reserve kid gear!', 'Adult crew member'],
      },
    ],
  }),
  musicEnabled: true,
  musicTitle: 'High Seas Treasure Overture',
  musicUrl: '/media/audio/ambient-theme.mp3',
  familiesLineOne: 'Commanded by Finn’s Parents, Claire & Owen',
  familiesLineTwo: 'First mates, siblings & brave crew welcome aboard!',
  loveStory: [
    {
      id: 'pir-m1',
      chapter: '01',
      year: 'ISLE 01',
      title: 'Captain’s Outfitters Dock',
      location: 'Harbor Rope Arch',
      story:
        'Board the deck to claim your tricorn captain’s hat, spyglass telescope, and your very own weathered treasure map.',
    },
    {
      id: 'pir-m2',
      chapter: '02',
      year: 'ISLE 02',
      title: 'X Marks the Treasure Cove',
      location: 'Sandy Palm Dunes',
      story:
        'Decode four nautical riddles around the pavilion to unlock the wooden chest overflowing with chocolate doubloons and gems!',
    },
    {
      id: 'pir-m3',
      chapter: '03',
      year: 'ISLE 03',
      title: 'Pirate Ship Cake & Seven Cheers',
      location: 'Main Galleon Table',
      story:
        'Raise your cups of Blue Lagoon punch for Finn’s 7th birthday ship cake and take home a velvet loot pouch of treasures.',
    },
  ],
  welcomeEventTitle: 'Crew Sign-On & Spyglass Issue',
  welcomeEventVenue: 'Pier Timber Deck',
  welcomeEventDate: 'Saturday, 18 September 2027 · 2:00 PM',
  welcomeEventNote: 'Pirate bandanas, temporary anchor tattoos & chilled Blue Lagoon punch',
  timeline: [
    {
      id: 'pir-t1',
      time: '2:00 PM',
      title: 'All Aboard & Pirate Outfitting',
      subtitle: 'Claim tricorn hats, eye patches & official pirate crew names',
    },
    {
      id: 'pir-t2',
      time: '2:45 PM',
      title: 'The Great Treasure Island Hunt',
      subtitle: 'Follow compass clues & unlock the buried gold coin chest',
    },
    {
      id: 'pir-t3',
      time: '3:50 PM',
      title: 'Walk-the-Plank Games & Galley Feast',
      subtitle: 'Foam balance plank, cannonball toss & captain’s lunchboxes',
    },
    {
      id: 'pir-t4',
      time: '4:40 PM',
      title: 'Galleon Cake & Loot Pouches',
      subtitle: 'Seven birthday candles, pirate cheers & gold doubloon favors',
    },
  ],
  dressCodeTitle: 'Swashbuckler & Coastal Play',
  dressCodeSubtitle:
    'Striped tees, denim shorts, pirate bandanas, comfy sneakers, or breezy turquoise & gold beachwear.',
  stayIntro:
    'Free harbor parking right next to Smuggler’s Cove Pavilion with sandy play dunes and shaded parent benches.',
  stayConciergeEmail: '',
  stayBookingCode: '',
  hotels: [
    {
      id: 'pir-loc-1',
      name: 'Cove Wharf Family Parking',
      distance: '2 min walk along boardwalk',
      note: 'Easy flat boardwalk access right to the pirate ship pavilion',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Monterey+Bay,+California',
    },
    {
      id: 'pir-loc-2',
      name: 'Captain’s Harbor Rest Deck',
      distance: 'Overlooking the treasure cove',
      note: 'Shaded benches, cold brew coffee & ocean breeze for parents',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Monterey+Bay,+California',
    },
  ],
  giftHeadline: 'Having Finn’s crew sail together is the richest treasure of all!',
  giftNote:
    'No loot needed—if you’d like ideas, unlock the captain’s chest below to see Finn’s favorite adventure books & Lego ships.',
  giftRegistryLabel: 'Finn’s 7th Birthday Treasure Wish-List',
  giftRegistryDetails: 'Treasure Code: FINN-AHOY-7 · Pirate Lego Sets, Adventure Comics & Boogie Board',
};

export const PIRATE_QUEST_TEMPLATE: InvitationTemplateDefinition = {
  id: PIRATE_QUEST_TEMPLATE_ID,
  category: 'birthday',
  birthdayAudience: 'kids',
  name: 'Pirate Quest',
  subtitle: 'Treasure Island & Captain’s Map',
  description:
    'A pirate ship fires across turquoise waves as a message in a bottle unlocks a treasure chest and raises a rope-bound parchment invitation—paired with a 3D Spinning Ship’s Wheel countdown, interactive Pirate Gear Checklist, and hinged gold chest.',
  collection: 'Kids Birthday',
  aspectRatio: '9:16',
  palette: PIRATE_QUEST_PALETTE,
  openingVideoUrl: '/media/birthday/pirate-quest-opening.mp4',
  openingPosterUrl: '/media/birthday/pirate-quest-poster.jpg',
  finalBloomFrameUrl: '/media/birthday/pirate-quest-final-frame.jpg',
  defaultContent: PIRATE_QUEST_DEFAULT_CONTENT,
};

/* =====================================================================
   9. BARNYARD JAMBOREE — SUNNY FARM KIDS BIRTHDAY
   ===================================================================== */
export const BARNYARD_JAMBOREE_TEMPLATE_ID = 'barnyard-jamboree-sunny-farm';

export const BARNYARD_JAMBOREE_PALETTE = {
  primaryBlush: '#C4382B',
  dustyRose: '#4D8B3A',
  peach: '#F7E9C8',
  champagneGold: '#D99B29',
  lightGold: '#FCE6A6',
  ivory: '#FFFBF0',
  warmCocoa: '#3D2314',
  deepRose: '#9E281E',
} as const;

export const BARNYARD_JAMBOREE_DEFAULT_CONTENT: InvitationContent = {
  language: 'en',
  monogram: 'FARM 4',
  introStanzaOne: 'COCK-A-DOODLE-DOO! COME ON OVER —',
  introStanzaTwo: 'hayrides, barnyard buddies & birthday cake!',
  partnerOne: 'MILO',
  partnerTwo: 'TURNS 4',
  weddingDate: 'Sunday, 10 October 2027',
  weddingIsoDate: '2027-10-10T10:30:00+00:00',
  weddingTime: '10:30 AM – 1:30 PM',
  venueName: 'Sunny Meadow Red Barn',
  venueLocation: 'Nashville, Tennessee',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Nashville,+Tennessee',
  additionalMessage:
    'Friendly farm animals, tractor hayrides, straw-hat crafts, and barnyard cupcakes under bright bunting flags!',
  celebrationDetails: 'PETTING BARN · HAY WAGON RIDE · BARNYARD CAKE',
  rsvpDeadline: 'Please RSVP by 26 September 2027',
  rsvpEnabled: true,
  maxGuestsPerRsvp: 6,
  rsvpConfig: createBirthdayRsvpConfig({
    foodLabel: 'Picnic Barn Lunch',
    foodOptions: [
      'Little Chick Crispy Tenders & Apples',
      'Barnyard Grilled Cheese & Watermelon',
      'Farmstand Mac & Cheese Bowl',
      'Fresh Berry & Harvest Veggie Box (V)',
    ],
    drinkLabel: 'Farmhouse Refreshment',
    drinkOptions: [
      'Fresh Orchard Apple Cider',
      'Sunny Country Lemonade',
      'Cold Milk & Cookie Cup',
      'Hot Cinnamon Coffee (For Parents)',
    ],
    songRequestLabel: 'Favorite Barnyard Sing-Along',
    customFields: [
      {
        id: 'straw-hat',
        label: 'Reserve a Little Farmer Straw Hat & Bandana?',
        type: 'choice',
        scope: 'guest',
        options: ['Yeehaw! Save a kid set!', 'Parent / Grown-up guest'],
      },
    ],
  }),
  musicEnabled: true,
  musicTitle: 'Sunny Meadow Fiddle & Banjos',
  musicUrl: '/media/audio/ambient-theme.mp3',
  familiesLineOne: 'Hosted by Milo’s Parents, Grace & Sam',
  familiesLineTwo: 'Strollers, siblings & animal lovers welcome!',
  loveStory: [
    {
      id: 'barn-m1',
      chapter: '01',
      year: 'BARN 01',
      title: 'Friendly Petting Corral',
      location: 'Little Red Barn Yard',
      story:
        'Say hello to gentle baby lambs, spotted calves, fluffy chicks, and ponies with cupfuls of farm-safe carrot treats.',
    },
    {
      id: 'barn-m2',
      chapter: '02',
      year: 'BARN 02',
      title: 'Tractor Hay Wagon Ride',
      location: 'Golden Sunflower Trail',
      story:
        'Climb aboard the sunny hay wagon for a joyful sing-along loop around the pumpkin patch and apple orchard.',
    },
    {
      id: 'barn-m3',
      chapter: '03',
      year: 'BARN 03',
      title: 'Four Candles & Barn Cake',
      location: 'Bunting Picnic Porch',
      story:
        'Sing Happy Birthday with our barnyard cake, warm apple cider donuts, and plush farm-friend favor baskets!',
    },
  ],
  welcomeEventTitle: 'Red Bandanas & Barn Door Opening',
  welcomeEventVenue: 'Wooden Wagon Entry Fence',
  welcomeEventDate: 'Sunday, 10 October 2027 · 10:30 AM',
  welcomeEventNote: 'Mini straw hats, orchard apple cider & barnyard animal coloring table',
  timeline: [
    {
      id: 'barn-t1',
      time: '10:30 AM',
      title: 'Barn Doors Open & Straw Hats',
      subtitle: 'Pick your red bandana, animal stickers & hay-bale photo spot',
    },
    {
      id: 'barn-t2',
      time: '11:00 AM',
      title: 'Petting Corral & Animal Feeding',
      subtitle: 'Meet the friendly cow, piglet, lamb, pony & fluffy chicks',
    },
    {
      id: 'barn-t3',
      time: '11:50 AM',
      title: 'Sunny Tractor Hay Wagon Ride',
      subtitle: 'Sing-along orchard loop followed by picnic barn lunch',
    },
    {
      id: 'barn-t4',
      time: '12:45 PM',
      title: '4th Birthday Cake & Goodie Baskets',
      subtitle: 'Blow out four candles, cider donuts & barnyard favor pails',
    },
  ],
  dressCodeTitle: 'Comfy Farm & Gingham Play',
  dressCodeSubtitle:
    'Denim overalls, plaid shirts, boots or sneakers ready for hay—red, sunshine yellow, meadow green, or sky blue!',
  stayIntro:
    'Spacious gravel parking right beside Sunny Meadow Red Barn with stroller-friendly wooden walkways.',
  stayConciergeEmail: '',
  stayBookingCode: '',
  hotels: [
    {
      id: 'barn-loc-1',
      name: 'Orchard Gate Family Parking',
      distance: '1 min walk to red barn doors',
      note: 'Flat, shaded grass parking directly beside the wooden fence',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Nashville,+Tennessee',
    },
    {
      id: 'barn-loc-2',
      name: 'Porch Rockers & Cider Bar',
      distance: 'Under the barn veranda',
      note: 'Warm coffee, fresh donuts & shady seats for parents and grandparents',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Nashville,+Tennessee',
    },
  ],
  giftHeadline: 'Playing in the sunshine with Milo’s friends is the best gift!',
  giftNote:
    'No presents needed—if you’d like ideas, open the red barn doors below to peek at Milo’s favorite tractors & storybooks.',
  giftRegistryLabel: 'Milo’s 4th Birthday Barnyard Wish-List',
  giftRegistryDetails: 'Wish-List Note: MILO-BARN-4 · Wooden Farm Animals, Toy Tractors & Picture Books',
};

export const BARNYARD_JAMBOREE_TEMPLATE: InvitationTemplateDefinition = {
  id: BARNYARD_JAMBOREE_TEMPLATE_ID,
  category: 'birthday',
  birthdayAudience: 'kids',
  name: 'Barnyard Jamboree',
  subtitle: 'Sunny Red Barn & Farm Friends',
  description:
    'A sunrise rooster crows as red barn doors burst open with cheerful farm animals pushing a hay-wagon scroll—featuring an interactive 3D Barnyard Animal Soundboard with real playful melodies, swaying bunting, and opening barn-door wish box.',
  collection: 'Kids Birthday',
  aspectRatio: '9:16',
  palette: BARNYARD_JAMBOREE_PALETTE,
  openingVideoUrl: '/media/birthday/barnyard-jamboree-opening.mp4',
  openingPosterUrl: '/media/birthday/barnyard-jamboree-poster.jpg',
  finalBloomFrameUrl: '/media/birthday/barnyard-jamboree-final-frame.jpg',
  defaultContent: BARNYARD_JAMBOREE_DEFAULT_CONTENT,
};

/* =====================================================================
   10. SUNSET SOIRÉE — ROOFTOP COCKTAIL LOUNGE ADULT BIRTHDAY
   ===================================================================== */
export const SUNSET_SOIREE_TEMPLATE_ID = 'sunset-soiree-rooftop-toast';

export const SUNSET_SOIREE_PALETTE = {
  primaryBlush: '#E25B4A',
  dustyRose: '#8E2849',
  peach: '#FCE6D4',
  champagneGold: '#D5A755',
  lightGold: '#FFE3A8',
  ivory: '#FFF9ED',
  warmCocoa: '#3C1630',
  deepRose: '#6B1C43',
} as const;

export const SUNSET_SOIREE_DEFAULT_CONTENT: InvitationContent = {
  language: 'en',
  monogram: 'CHEERS 30',
  introStanzaOne: 'GOLDEN HOUR ON THE ROOFTOP —',
  introStanzaTwo: 'raise a coupe glass to celebrate',
  partnerOne: 'CAMILA',
  partnerTwo: 'TURNS 30',
  weddingDate: 'Saturday, 21 August 2027',
  weddingIsoDate: '2027-08-21T19:00:00+00:00',
  weddingTime: '7:00 PM · Sunset Cocktails',
  venueName: 'Solstice Sky Terrace',
  venueLocation: 'West Hollywood, Los Angeles',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=West+Hollywood,+Los+Angeles',
  additionalMessage:
    'Bespoke sunset coupes, glowing bistro string lights, skyline views, and a night of effortless rooftop revelry.',
  celebrationDetails: 'CRAFT COCKTAIL BAR · SKYLINE LOUNGE · MIDNIGHT TOAST',
  rsvpDeadline: 'Kindly RSVP by 5 August 2027',
  rsvpEnabled: true,
  maxGuestsPerRsvp: 4,
  rsvpConfig: createBirthdayRsvpConfig({
    foodLabel: 'Rooftop Small Plates Pick',
    foodOptions: [
      'Seared Tuna Crudo & Crispy Citrus Rice',
      'Truffle Burrata Flatbread & Charred Figs (V)',
      'Wagyu Sliders & Rosemary Pommes Frites',
      'Mediterranean Mezze & Heirloom Skewers (Vegan)',
    ],
    drinkLabel: 'Signature Sunset Cocktail',
    drinkOptions: [
      'Blood Orange & Rosemary Sunset Coupe',
      'Gold-Rimmed Passionfruit Martini',
      'Smoked Hibiscus Mezcal Spritz',
      'Zero-Proof Grapefruit Botanical Fizz',
    ],
    songRequestLabel: 'Drop Your Rooftop Sunset Track',
  }),
  musicEnabled: true,
  musicTitle: 'Golden Hour Rooftop Lounge Mix',
  musicUrl: '/media/audio/ambient-theme.mp3',
  familiesLineOne: 'Hosted by Camila & Friends at Golden Hour',
  familiesLineTwo: 'Skyline views · Handcrafted pours · Good company',
  loveStory: [
    {
      id: 'sunset-m1',
      chapter: '01',
      year: 'ACT 01',
      title: 'The Copper Shaker Welcome',
      location: 'West Skyline Bar',
      story:
        'Step off the terrace elevator to chilled rose-citrus coupes garnished with torched rosemary as the sun dips behind the city skyline.',
    },
    {
      id: 'sunset-m2',
      chapter: '02',
      year: 'ACT 02',
      title: 'Candlelit Tapas & Golden Toast',
      location: 'String-Light Pergola',
      story:
        'Share warm artisanal flatbreads, raw bar platters, and clink glasses for Camila’s milestone thirty-candle birthday toast.',
    },
    {
      id: 'sunset-m3',
      chapter: '03',
      year: 'ACT 03',
      title: 'Velvet Night DJ & Espresso Coupes',
      location: 'Upper Observatory Deck',
      story:
        'Deep house grooves, cold-brew martinis, and late-night birthday cake slices shimmering under the city lights.',
    },
  ],
  welcomeEventTitle: 'Golden Hour Aperitif & Skyline Photos',
  welcomeEventVenue: 'South Bistro Pergola',
  welcomeEventDate: 'Saturday, 21 August 2027 · 7:00 PM',
  welcomeEventNote: 'Arrive before sunset for the golden horizon pour & instant polaroids',
  timeline: [
    {
      id: 'sunset-t1',
      time: '7:00 PM',
      title: 'Golden Hour Doors & Welcome Coupes',
      subtitle: 'Blood orange sunset cocktails & warm acoustic vinyl beats',
    },
    {
      id: 'sunset-t2',
      time: '8:15 PM',
      title: 'Skyline Grazing & Craft Tasting Menu',
      subtitle: 'Passed rooftop tapas, champagne tower & candlelit lounge tables',
    },
    {
      id: 'sunset-t3',
      time: '9:30 PM',
      title: 'Thirty Candles & Rooftop Toast',
      subtitle: 'Birthday speeches, sparkler cake & champagne cheers',
    },
    {
      id: 'sunset-t4',
      time: '10:15 PM',
      title: 'After-Dark Terrace DJ Set',
      subtitle: 'Nu-disco, espresso martinis & dancing under the string lights',
    },
  ],
  dressCodeTitle: 'Sunset Cocktail Glamour',
  dressCodeSubtitle:
    'Elevated evening attire inspired by golden hour: deep plum velvet, burnt coral, champagne satin, tailored black, or metallic gold.',
  stayIntro:
    'Dedicated valet directly below Solstice Sky Terrace, with boutique Sunset Strip hotels just steps away.',
  stayConciergeEmail: '',
  stayBookingCode: 'CAMILA30',
  hotels: [
    {
      id: 'sunset-loc-1',
      name: '1 Hotel West Hollywood',
      distance: '3 min walk from terrace',
      note: 'Lush hillside suites & panoramic city views; code CAMILA30',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=1+Hotel+West+Hollywood,+California',
    },
    {
      id: 'sunset-loc-2',
      name: 'Solstice Main Entrance Valet',
      distance: 'Direct private elevator to rooftop',
      note: 'Rideshare drop-off & validated evening valet at the brass doors',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Sunset+Boulevard,+West+Hollywood',
    },
  ],
  giftHeadline: 'Toasting thirty under the skyline with you is the finest gift.',
  giftNote:
    'No gifts expected—if you’d like to add a note or chip into Camila’s Lisbon culinary trip, lift the golden cocktail cloche below.',
  giftRegistryLabel: 'Camila’s 30th Lisbon Travel & Wine Jar',
  giftRegistryDetails: 'Toast Note: CAMILA-30-SUNSET · Lisbon Vineyards & Culinary Escape',
};

export const SUNSET_SOIREE_TEMPLATE: InvitationTemplateDefinition = {
  id: SUNSET_SOIREE_TEMPLATE_ID,
  category: 'birthday',
  birthdayAudience: 'adult',
  name: 'Sunset Soirée',
  subtitle: 'Rooftop Cocktail & Gold Crest',
  description:
    'A burnished copper shaker pours a glowing rooftop sunset cocktail surrounded by neon light ribbons into a plum-and-gold martini crest invitation—complete with an interactive 3D Mix-Your-Cocktail shaker tasting card, golden-hour countdown, and velvet gift cloche.',
  collection: 'Adult Birthday',
  aspectRatio: '9:16',
  palette: SUNSET_SOIREE_PALETTE,
  openingVideoUrl: '/media/birthday/sunset-soiree-opening.mp4',
  openingPosterUrl: '/media/birthday/sunset-soiree-poster.jpg',
  finalBloomFrameUrl: '/media/birthday/sunset-soiree-final-frame.jpg',
  defaultContent: SUNSET_SOIREE_DEFAULT_CONTENT,
};

export const KIDS_BIRTHDAY_TEMPLATES: readonly InvitationTemplateDefinition[] = [
  DINO_EXPEDITION_TEMPLATE,
  UNICORN_KINGDOM_TEMPLATE,
  CANDY_KINGDOM_TEMPLATE,
  PIRATE_QUEST_TEMPLATE,
  BARNYARD_JAMBOREE_TEMPLATE,
  JUNGLE_SAFARI_TEMPLATE,
];

export const ADULT_BIRTHDAY_TEMPLATES: readonly InvitationTemplateDefinition[] = [
  SUNSET_SOIREE_TEMPLATE,
  SUGAR_ATELIER_TEMPLATE,
  RETRO_MIXTAPE_TEMPLATE,
  COSMIC_ORBIT_TEMPLATE,
];

export const BIRTHDAY_TEMPLATES: readonly InvitationTemplateDefinition[] = [
  ...KIDS_BIRTHDAY_TEMPLATES,
  ...ADULT_BIRTHDAY_TEMPLATES,
];
