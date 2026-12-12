import type {
  InvitationContent,
  InvitationTemplateDefinition,
  RsvpFormConfig,
} from '../../types/invitation';

function createGraduationRsvpConfig(
  overrides: Partial<RsvpFormConfig> = {},
): RsvpFormConfig {
  return {
    collectGuestNames: true,
    foodEnabled: true,
    foodLabel: 'Celebration Dinner Selection',
    foodOptions: [
      'Herb-Roasted Atlantic Salmon & Lemon Rice',
      'Braised Beef Short Rib & Garlic Mash',
      'Truffle Wild Mushroom Risotto (V)',
      'Mediterranean Roasted Vegetable Tart (Vegan)',
    ],
    drinkEnabled: true,
    drinkLabel: 'Commencement Toast & Beverage',
    drinkOptions: [
      'Chilled Vintage Brut Champagne',
      'Sparkling Apple & Elderflower Cider (Zero-Proof)',
      'Estate Chardonnay or Pinot Noir',
      'Artisanal Citrus & Mint Spritz',
    ],
    dietaryEnabled: true,
    dietaryLabel: 'Dietary & Allergy Notes',
    dietaryOptions: [
      'Vegetarian',
      'Vegan',
      'Gluten-Free',
      'Dairy-Free',
      'Nut Allergy',
      'Halal',
    ],
    songRequestEnabled: true,
    songRequestLabel: 'Celebration Song Request',
    messageEnabled: true,
    messageLabel: 'Words of Wisdom or Wishes for the Graduate',
    customFields: [
      {
        id: 'grad-ceremony-attendance',
        label: 'Which Moments Will You Join?',
        type: 'choice',
        scope: 'party',
        options: [
          'Commencement Ceremony & Reception',
          'Celebration Reception Only',
        ],
      },
    ],
    ...overrides,
  };
}

/* =====================================================================
   1. GOLDEN TASSEL COMMENCEMENT — SUNSET QUAD & GOLD DIPLOMA SCROLL
   ===================================================================== */
export const GOLDEN_TASSEL_TEMPLATE_ID = 'golden-tassel-commencement';

export const GOLDEN_TASSEL_PALETTE = {
  primaryBlush: '#C6922B',
  dustyRose: '#8F641B',
  peach: '#F5E9CE',
  champagneGold: '#E2B652',
  lightGold: '#FAF0D4',
  ivory: '#FAF5E8',
  warmCocoa: '#241D14',
  deepRose: '#966813',
} as const;

export const GOLDEN_TASSEL_DEFAULT_CONTENT: InvitationContent = {
  language: 'en',
  monogram: 'CLASS OF 2026',
  introStanzaOne: 'With pride in every late night & milestone —',
  introStanzaTwo: 'celebrate the commencement of',
  partnerOne: 'SOPHIA BENNETT',
  partnerTwo: 'B.A. Economics · Summa Cum Laude',
  weddingDate: 'Saturday, 23 May 2026',
  weddingIsoDate: '2026-05-23T15:00:00+00:00',
  weddingTime: '3:00 PM · Commencement & Lawn Toast',
  venueName: 'Founders Hall & Heritage Quad',
  venueLocation: 'Cambridge, Massachusetts',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Harvard+Yard+Cambridge,+Massachusetts',
  additionalMessage:
    'Join our family beneath the golden elms as Sophia turns her tassel, walks across Founders Stage, and celebrates the next chapter.',
  celebrationDetails: 'CONFERMENT OF DEGREES · CAP TOSS · LAWN RECEPTION',
  rsvpDeadline: 'Kindly respond by 5 May 2026',
  rsvpEnabled: true,
  maxGuestsPerRsvp: 6,
  rsvpConfig: createGraduationRsvpConfig({
    foodLabel: 'Commencement Dinner Plate',
    foodOptions: [
      'Pan-Seared New England Sea Bass',
      'Rosemary Filet Mignon & Roasted Shallots',
      'Butternut Sage Agnolotti (V)',
      'Heirloom Harvest Quinoa Bowl (Vegan)',
    ],
  }),
  musicEnabled: true,
  musicTitle: 'Golden Quad Triumph Serenade',
  musicUrl: '/media/audio/ambient-theme.mp3',
  familiesLineOne: 'Proudly Hosted by the Bennett Family',
  familiesLineTwo: 'Honoring four unforgettable years of scholarship & friendship',
  loveStory: [
    {
      id: 'tassel-m1',
      chapter: 'YEAR 01',
      year: '2022',
      title: 'Matriculation on Heritage Quad',
      location: 'Founders Courtyard',
      story:
        'Unpacked two oversized suitcases, signed the freshman ledger under autumn oaks, and found lifelong friends in Hall 304.',
    },
    {
      id: 'tassel-m2',
      chapter: 'YEAR 02',
      year: '2023',
      title: 'Dean’s Honor List & Policy Fellowship',
      location: 'North Reading Room',
      story:
        'Late-night library espresso, first published student journal paper, and discovering a deep love for global urban economics.',
    },
    {
      id: 'tassel-m3',
      chapter: 'YEAR 03',
      year: '2024',
      title: 'Semester Abroad & Honors Thesis',
      location: 'Oxford & Cambridge',
      story:
        'Spent spring lecturing in seminar halls abroad and drafted a 120-page honors thesis on sustainable city transit.',
    },
    {
      id: 'tassel-m4',
      chapter: 'YEAR 04',
      year: '2026',
      title: 'Summa Cum Laude & Turning the Tassel',
      location: 'Founders Stage',
      story:
        'Four transformative years culminate in gold cords, mortarboards flying into the sunset sky, and a brand-new horizon ahead.',
    },
  ],
  welcomeEventTitle: 'Pre-Ceremony Champagne & Coffee Welcome',
  welcomeEventVenue: 'The Ivy Conservatory Terrace',
  welcomeEventDate: 'Saturday, 23 May 2026 · 2:00 PM',
  welcomeEventNote: 'Chilled prosecco, iced lattes, commemorative programs & family portraits',
  timeline: [
    {
      id: 'tassel-t1',
      time: '2:15 PM',
      title: 'Guest Seating & Academic Processional',
      subtitle: 'Brass quintet prelude & faculty entrance on Heritage Quad',
    },
    {
      id: 'tassel-t2',
      time: '3:00 PM',
      title: 'Conferment of Degrees & Turning of the Tassel',
      subtitle: 'Diploma presentation, honors citations & cap toss celebration',
    },
    {
      id: 'tassel-t3',
      time: '5:00 PM',
      title: 'Golden Hour Portraits & Lawn Aperitif',
      subtitle: 'Family photographs on Founders Steps with chilled champagne',
    },
    {
      id: 'tassel-t4',
      time: '6:30 PM',
      title: 'Commencement Celebration Dinner',
      subtitle: 'Three-course dinner, family toasts & graduation cake cutting',
    },
  ],
  dressCodeTitle: 'Garden Formal & Commencement Gold',
  dressCodeSubtitle:
    'Polished daytime suits, midi dresses, ivory linen, navy, champagne gold, or soft sage—comfortable heels or loafers recommended for the lawn.',
  stayIntro:
    'Reserved ceremony parking is available at North Quad Garage, with campus shuttle carts running directly to Founders Hall.',
  stayConciergeEmail: '',
  stayBookingCode: 'QUAD-2026',
  hotels: [
    {
      id: 'tassel-loc-1',
      name: 'The Charles Heritage Hotel',
      distance: '4 min walk to Founders Quad',
      note: 'Family room block available · Sunday farewell brunch at 10 AM',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=The+Charles+Hotel+Cambridge,+MA',
    },
    {
      id: 'tassel-loc-2',
      name: 'North Quad Visitor Parking',
      distance: '2 min campus shuttle',
      note: 'Complimentary graduation parking pass with code QUAD-2026',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Cambridge+University+Parking,+MA',
    },
  ],
  giftHeadline: 'Cheering from the front row is the greatest honor.',
  giftNote:
    'Your encouragement made every milestone possible. Unroll the golden diploma scroll below to leave a wish or contribute to Sophia’s post-grad relocation fund.',
  giftRegistryLabel: 'Next Chapter Relocation & Career Fund',
  giftRegistryDetails: 'Wishes & Future Fund Reference · CLASS-2026-SOPHIA',
};

export const GOLDEN_TASSEL_TEMPLATE: InvitationTemplateDefinition = {
  id: GOLDEN_TASSEL_TEMPLATE_ID,
  category: 'graduation',
  name: 'Golden Tassel',
  subtitle: 'Sunset Quad & Diploma Scroll',
  description:
    'Graduates toss black-and-gold mortarboards against a sunset university hall as a flying cap unrolls a baroque gold-framed ivory diploma—paired with an interactive 3D mortarboard cap-toss stage, 3D flipping honors medallion cards, and an unrollable golden diploma scroll.',
  collection: 'Graduation Collection',
  aspectRatio: '9:16',
  palette: GOLDEN_TASSEL_PALETTE,
  openingVideoUrl: '/media/graduation/golden-tassel-opening.mp4',
  openingPosterUrl: '/media/graduation/golden-tassel-poster.jpg',
  finalBloomFrameUrl: '/media/graduation/golden-tassel-final-frame.jpg',
  defaultContent: GOLDEN_TASSEL_DEFAULT_CONTENT,
};

/* =====================================================================
   2. CRIMSON SEAL CHRONICLE — LIBRARY SCROLL & BRASS WAX SEAL
   ===================================================================== */
export const CRIMSON_SEAL_TEMPLATE_ID = 'crimson-seal-chronicle';

export const CRIMSON_SEAL_PALETTE = {
  primaryBlush: '#8E1B24',
  dustyRose: '#5B2320',
  peach: '#F5E8CE',
  champagneGold: '#C9933B',
  lightGold: '#EFE0BE',
  ivory: '#F9F0DE',
  warmCocoa: '#2E1812',
  deepRose: '#6E121A',
} as const;

export const CRIMSON_SEAL_DEFAULT_CONTENT: InvitationContent = {
  language: 'en',
  monogram: 'J.D. · 2026',
  introStanzaOne: 'Sealed in crimson wax & quiet perseverance —',
  introStanzaTwo: 'you are cordially invited to the hooding of',
  partnerOne: 'DANIEL MERCER',
  partnerTwo: 'Juris Doctor · Magna Cum Laude',
  weddingDate: 'Sunday, 31 May 2026',
  weddingIsoDate: '2026-05-31T16:00:00+00:00',
  weddingTime: '4:00 PM · Doctoral Hooding & Banquet',
  venueName: 'Alderman Rare Book Library',
  venueLocation: 'New Haven, Connecticut',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Sterling+Memorial+Library+New+Haven,+CT',
  additionalMessage:
    'After three years of moot court, candlelit archives, and constitutional briefs, celebrate Daniel’s doctoral hooding in the Great Reading Hall.',
  celebrationDetails: 'ACADEMIC HOODING · LIBRARY TOAST · CANDLELIT BANQUET',
  rsvpDeadline: 'Kindly reply by 12 May 2026',
  rsvpEnabled: true,
  maxGuestsPerRsvp: 5,
  rsvpConfig: createGraduationRsvpConfig({
    foodLabel: 'Library Banquet Entrée',
    foodOptions: [
      'Braised Beef Tenderloin & Port Reduction',
      'Pan-Roasted Halibut & Saffron Fennel',
      'Roasted Duck Confit & Cherry Jus',
      'Wild Porcini & Gruyère Tart (V)',
    ],
    drinkLabel: 'Cellar & Toast Pairing',
    drinkOptions: [
      'Reserve Vintage Champagne',
      'Bordeaux Reserve Red / White',
      'Spiced Crimson Pomegranate Spritz (Zero-Proof)',
      'Aged Espresso Martini',
    ],
  }),
  musicEnabled: true,
  musicTitle: 'Great Hall Cello & Piano Prelude',
  musicUrl: '/media/audio/ambient-theme.mp3',
  familiesLineOne: 'Celebrated by the Mercer Family & Fellows',
  familiesLineTwo: 'Marking the completion of the Juris Doctor degree',
  loveStory: [
    {
      id: 'crimson-m1',
      chapter: 'FOLIO I',
      year: '2023',
      title: 'The First Casebook & Convocation',
      location: 'Sterling Reading Room',
      story:
        'Entered the vaulted gothic halls with crisp leather notebooks, endless case briefs, and the quiet resolve to advocate for justice.',
    },
    {
      id: 'crimson-m2',
      chapter: 'FOLIO II',
      year: '2024',
      title: 'Moot Court Finalist & Law Review',
      location: 'Appellate Chamber',
      story:
        'Delivered oral arguments before federal judges and served as Senior Articles Editor on the university Law Review.',
    },
    {
      id: 'crimson-m3',
      chapter: 'FOLIO III',
      year: '2025',
      title: 'Pro Bono Legal Clinic Fellowship',
      location: 'New Haven Civil Clinic',
      story:
        'Represented local families in housing advocacy—turning years of study into real-world impact for our community.',
    },
    {
      id: 'crimson-m4',
      chapter: 'FOLIO IV',
      year: '2026',
      title: 'Crimson Hooding & Bar Horizon',
      location: 'Alderman Great Hall',
      story:
        'The parchment scroll is sealed in crimson wax as Daniel receives the doctoral hood surrounded by mentors, family, and friends.',
    },
  ],
  welcomeEventTitle: 'Scholars’ Courtyard Aperitif',
  welcomeEventVenue: 'Cloister Oak Gallery',
  welcomeEventDate: 'Sunday, 31 May 2026 · 3:15 PM',
  welcomeEventNote: 'Acoustic string trio, vintage sparkling pours & doctoral portrait session',
  timeline: [
    {
      id: 'crimson-t1',
      time: '4:00 PM',
      title: 'Doctoral Hooding Ceremony',
      subtitle: 'Faculty robing, Latin citation & conferral of the Juris Doctor',
    },
    {
      id: 'crimson-t2',
      time: '5:30 PM',
      title: 'Cloister Toast & Parchment Signing',
      subtitle: 'Sign Daniel’s leather-bound commencement chronicle in the courtyard',
    },
    {
      id: 'crimson-t3',
      time: '6:45 PM',
      title: 'Candlelit Library Banquet',
      subtitle: 'Seated dinner beneath stained glass with family & mentor toasts',
    },
    {
      id: 'crimson-t4',
      time: '8:45 PM',
      title: 'Dessert Library & Espresso Bar',
      subtitle: 'Warm dark-chocolate torte, nightcaps & celebratory photos',
    },
  ],
  dressCodeTitle: 'Academic Black Tie Optional',
  dressCodeSubtitle:
    'Tailored dark suits, floor-length or cocktail dresses in crimson burgundy, mahogany, antique gold, ivory, or deep navy.',
  stayIntro:
    'Valet parking awaits at the Alderman Library West Gate, steps from downtown New Haven’s historic boutique hotels.',
  stayConciergeEmail: '',
  stayBookingCode: 'SEAL-2026',
  hotels: [
    {
      id: 'crimson-loc-1',
      name: 'The Study at Chapel Street',
      distance: '3 min walk to Library Hall',
      note: 'Sunlit literary suites with complimentary morning espresso bar',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=The+Study+at+Yale+New+Haven,+CT',
    },
    {
      id: 'crimson-loc-2',
      name: 'Omni New Haven Heritage',
      distance: '6 min walk across the Green',
      note: 'Panoramic rooftop lounge · Mentions code SEAL-2026 for guests',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Omni+New+Haven+Hotel,+CT',
    },
  ],
  giftHeadline: 'Your wisdom and belief carried every chapter to this seal.',
  giftNote:
    'No gifts are expected—press the crimson wax seal below to read Daniel’s future clerkship note and leave a handwritten keepsake.',
  giftRegistryLabel: 'Federal Clerkship & Law Library Fund',
  giftRegistryDetails: 'Keepsake Folio Reference · MERCER-JD-2026',
};

export const CRIMSON_SEAL_TEMPLATE: InvitationTemplateDefinition = {
  id: CRIMSON_SEAL_TEMPLATE_ID,
  category: 'graduation',
  name: 'Crimson Seal',
  subtitle: 'Library Scroll & Wax Emblem',
  description:
    'A crimson velvet ribbon unties across a candlelit mahogany desk as a brass stamp presses a glowing graduation wax seal onto antique parchment—featuring an interactive 3D press-the-wax-seal countdown, 3D turning archival folio chapters, and a crimson-ribbon keepsake ledger.',
  collection: 'Graduation Collection',
  aspectRatio: '9:16',
  palette: CRIMSON_SEAL_PALETTE,
  openingVideoUrl: '/media/graduation/crimson-seal-opening.mp4',
  openingPosterUrl: '/media/graduation/crimson-seal-poster.jpg',
  finalBloomFrameUrl: '/media/graduation/crimson-seal-final-frame.jpg',
  defaultContent: CRIMSON_SEAL_DEFAULT_CONTENT,
};

/* =====================================================================
   3. WHITE COAT ASCENT — MEDICAL SCHOOL / MD GRADUATION
   ===================================================================== */
export const WHITE_COAT_TEMPLATE_ID = 'white-coat-ascent';

export const WHITE_COAT_PALETTE = {
  primaryBlush: '#0A2431',
  dustyRose: '#168A96',
  peach: '#2CE3EA',
  champagneGold: '#C89B3C',
  lightGold: '#EFE3C2',
  ivory: '#0A2431',
  warmCocoa: '#FBF9F4',
  deepRose: '#1FA9B4',
} as const;

export const WHITE_COAT_DEFAULT_CONTENT: InvitationContent = {
  language: 'en',
  monogram: 'M.D. · 2026',
  introStanzaOne: 'From first heartbeat to the Hippocratic Oath —',
  introStanzaTwo: 'celebrate the medical graduation of',
  partnerOne: 'DR. MAYA PATEL',
  partnerTwo: 'Doctor of Medicine · Cardiology Match',
  weddingDate: 'Saturday, 16 May 2026',
  weddingIsoDate: '2026-05-16T17:30:00+00:00',
  weddingTime: '5:30 PM · Hooding & White Coat Gala',
  venueName: 'Pavilion of Medicine & Glass Atrium',
  venueLocation: 'Boston, Massachusetts',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Longwood+Medical+Area+Boston,+MA',
  additionalMessage:
    'After countless clinical rotations, 36-hour call shifts, and years of dedication, join us as Maya takes the Physician’s Oath and steps into Residency.',
  celebrationDetails: 'PHYSICIAN’S OATH · MD HOODING · ATRIUM GALA DINNER',
  rsvpDeadline: 'Kindly RSVP by 1 May 2026',
  rsvpEnabled: true,
  maxGuestsPerRsvp: 6,
  rsvpConfig: createGraduationRsvpConfig({
    foodLabel: 'Gala Dinner Course',
    foodOptions: [
      'Miso-Glazed Black Cod & Forbidden Rice',
      'Herb-Crusted Lamb Rack & Rosemary Jus',
      'Saffron Paneer & Roasted Cauliflower Medallion (V)',
      'Charred Asparagus & Wild Mushroom Polenta (Vegan)',
    ],
    drinkLabel: 'Atrium Bar Pairing',
    drinkOptions: [
      'Vintage Blanc de Blancs Champagne',
      'Botanical Cucumber & Yuzu Tonic (Zero-Proof)',
      'Sommelier Coastal Wine Pairing',
      'Spiced Cardamom & Ginger Elixir',
    ],
  }),
  musicEnabled: true,
  musicTitle: 'Atrium Resonance Ambient Strings',
  musicUrl: '/media/audio/ambient-theme.mp3',
  familiesLineOne: 'Hosted with Immense Pride by the Patel Family',
  familiesLineTwo: 'Celebrating the conferral of the Doctor of Medicine degree',
  loveStory: [
    {
      id: 'coat-m1',
      chapter: 'STAGE 01',
      year: '2022',
      title: 'White Coat Ceremony & Anatomy Lab',
      location: 'Medical Amphitheater',
      story:
        'Slipped on the crisp white coat for the first time, clipped a teal stethoscope around the neck, and vowed to serve with compassion.',
    },
    {
      id: 'coat-m2',
      chapter: 'STAGE 02',
      year: '2024',
      title: 'Clinical Rotations & First Code Save',
      location: 'Boston Teaching Hospital',
      story:
        'From sunrise rounding in cardiology to midnight ICU calls, textbook science transformed into human care at the bedside.',
    },
    {
      id: 'coat-m3',
      chapter: 'STAGE 03',
      year: '2025',
      title: 'Published Cardiac Research & Honors',
      location: 'Translational Heart Institute',
      story:
        'Led clinical telemetry research in preventive cardiology and received the Compassionate Physician Distinction.',
    },
    {
      id: 'coat-m4',
      chapter: 'STAGE 04',
      year: '2026',
      title: 'Match Day & Doctor of Medicine',
      location: 'Glass Atrium Pavilion',
      story:
        'Opened the Match Day envelope to our dream Cardiology Residency—ready to take the Physician’s Oath with everyone we love.',
    },
  ],
  welcomeEventTitle: 'Pre-Gala Stethoscope & Champagne Toast',
  welcomeEventVenue: 'Skyline Conservatory Lounge',
  welcomeEventDate: 'Saturday, 16 May 2026 · 4:45 PM',
  welcomeEventNote: 'Signature mocktails, chilled champagne & commemorative family portraits',
  timeline: [
    {
      id: 'coat-t1',
      time: '5:30 PM',
      title: 'MD Hooding & Physician’s Oath',
      subtitle: 'Processional, doctoral hooding & recitation of the Hippocratic Oath',
    },
    {
      id: 'coat-t2',
      time: '6:45 PM',
      title: 'Glass Atrium Cocktail Hour',
      subtitle: 'Passed hors d’oeuvres, jazz quartet & celebration photos with Dr. Patel',
    },
    {
      id: 'coat-t3',
      time: '7:45 PM',
      title: 'White Coat Gala Dinner & Speeches',
      subtitle: 'Family toasts, residency announcement & celebratory dinner',
    },
    {
      id: 'coat-t4',
      time: '9:30 PM',
      title: 'Dancing & Late-Night Espresso Bar',
      subtitle: 'Celebration dance floor & artisanal desserts beneath the glass dome',
    },
  ],
  dressCodeTitle: 'Midnight Formal & Surgical Gold',
  dressCodeSubtitle:
    'Cocktail or evening formal attire in midnight navy, emerald teal, crisp ivory, champagne gold, or classic black.',
  stayIntro:
    'Direct garage access is beneath the Pavilion of Medicine, with complimentary evening shuttle service to Back Bay hotels.',
  stayConciergeEmail: '',
  stayBookingCode: 'MD-2026',
  hotels: [
    {
      id: 'coat-loc-1',
      name: 'The Newbury Boston',
      distance: '8 min private shuttle',
      note: 'Park-view suites & Sunday graduation brunch for visiting family',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=The+Newbury+Boston,+MA',
    },
    {
      id: 'coat-loc-2',
      name: 'Longwood Medical Atrium Garage',
      distance: 'Direct elevator to Atrium',
      note: 'Validated evening parking with code MD-2026',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Longwood+Medical+Area+Parking+Boston,+MA',
    },
  ],
  giftHeadline: 'Your love kept our pulse steady through every night shift.',
  giftNote:
    'Tap the white-coat tribute pocket below to view Dr. Patel’s Residency Launch details and leave a personal note for her first year on the wards.',
  giftRegistryLabel: 'Cardiology Residency Relocation & Lounge Fund',
  giftRegistryDetails: 'Residency Tribute Reference · DR-PATEL-MD26',
};

export const WHITE_COAT_TEMPLATE: InvitationTemplateDefinition = {
  id: WHITE_COAT_TEMPLATE_ID,
  category: 'graduation',
  name: 'White Coat Ascent',
  subtitle: 'Medical MD · ECG & Caduceus',
  description:
    'A glowing cyan ECG heartbeat transforms into a stethoscope and white doctor’s coat beneath a golden caduceus mortarboard crest—paired with an interactive live-animated ECG pulse countdown, 3D flipping clinical rotation cards, and a white-coat pocket tribute reveal.',
  collection: 'Graduation Collection',
  aspectRatio: '9:16',
  palette: WHITE_COAT_PALETTE,
  openingVideoUrl: '/media/graduation/white-coat-opening.mp4',
  openingPosterUrl: '/media/graduation/white-coat-poster.jpg',
  finalBloomFrameUrl: '/media/graduation/white-coat-final-frame.jpg',
  defaultContent: WHITE_COAT_DEFAULT_CONTENT,
};

/* =====================================================================
   4. BLUEPRINT HORIZON — ARCHITECTURE & ENGINEERING GRADUATION
   ===================================================================== */
export const BLUEPRINT_HORIZON_TEMPLATE_ID = 'blueprint-horizon';

export const BLUEPRINT_HORIZON_PALETTE = {
  primaryBlush: '#1E293B',
  dustyRose: '#C86428',
  peach: '#E8DFD1',
  champagneGold: '#D47B42',
  lightGold: '#F3ECE2',
  ivory: '#FAF9F6',
  warmCocoa: '#1E293B',
  deepRose: '#A64D1A',
} as const;

export const BLUEPRINT_HORIZON_DEFAULT_CONTENT: InvitationContent = {
  language: 'en',
  monogram: 'M.ARCH · 2026',
  introStanzaOne: 'From first graphite elevation to built horizon —',
  introStanzaTwo: 'celebrate the thesis & graduation of',
  partnerOne: 'LIAM CASTELLO',
  partnerTwo: 'Master of Architecture · Design Honors',
  weddingDate: 'Friday, 29 May 2026',
  weddingIsoDate: '2026-05-29T18:00:00+00:00',
  weddingTime: '6:00 PM · Thesis Exhibition & Pavilion Toast',
  venueName: 'North Glass Design Pavilion',
  venueLocation: 'Chicago, Illinois',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Crown+Hall+IIT+Chicago,+Illinois',
  additionalMessage:
    'Walk through the final thesis models at sunset, raise a glass beneath the cantilevered roof, and celebrate Liam’s Master of Architecture degree.',
  celebrationDetails: 'THESIS GALLERY · PAVILION CEREMONY · ROOFTOP DINNER',
  rsvpDeadline: 'Kindly reply by 10 May 2026',
  rsvpEnabled: true,
  maxGuestsPerRsvp: 5,
  rsvpConfig: createGraduationRsvpConfig({
    foodLabel: 'Pavilion Reception Menu',
    foodOptions: [
      'Cedar-Planked Great Lakes Whitefish',
      'Espresso-Rubbed Bavette Steak & Charred Leeks',
      'Roasted Maitake & Polenta Stack (V)',
      'Smoked Eggplant & Heirloom Tomato Galette (Vegan)',
    ],
    drinkLabel: 'Studio Bar Selection',
    drinkOptions: [
      'Architectural Dry Brut Sparkling',
      'Copper-Spiced Grapefruit Negroni',
      'Drafting-House Espresso Tonic (Zero-Proof)',
      'Small-Batch Pinot Noir / Sauvignon Blanc',
    ],
  }),
  musicEnabled: true,
  musicTitle: 'Glass Pavilion Sunset Acoustic Trio',
  musicUrl: '/media/audio/ambient-theme.mp3',
  familiesLineOne: 'Presented by the Castello Family & Studio Faculty',
  familiesLineTwo: 'Celebrating the Master of Architecture thesis & commencement',
  loveStory: [
    {
      id: 'blue-m1',
      chapter: 'PLAN 01',
      year: '2021',
      title: 'Drafting Table & First Basswood Model',
      location: 'Studio Mezzanine B',
      story:
        'Countless rolls of trace paper, X-Acto blades, and sunrise critiques that taught us how light shapes every room.',
    },
    {
      id: 'blue-m2',
      chapter: 'PLAN 02',
      year: '2023',
      title: 'Timber Pavilion Design-Build',
      location: 'Lakefront Workshop',
      story:
        'Designed and fabricated a full-scale sunlit cedar community pavilion with fellow studio architects along the lakefront.',
    },
    {
      id: 'blue-m3',
      chapter: 'PLAN 03',
      year: '2025',
      title: 'Venice Biennale Research Studio',
      location: 'Venice & Chicago',
      story:
        'Studied adaptive civic courtyards abroad and refined a sustainable glass-and-timber civic library thesis.',
    },
    {
      id: 'blue-m4',
      chapter: 'PLAN 04',
      year: '2026',
      title: 'Thesis Jury Distinction & M.Arch Degree',
      location: 'North Glass Pavilion',
      story:
        'The final architectural model stands illuminated in copper sunset light—ready to unveil the exhibition with family and friends.',
    },
  ],
  welcomeEventTitle: 'Thesis Scale-Model Gallery Preview',
  welcomeEventVenue: 'South Drafting Atrium',
  welcomeEventDate: 'Friday, 29 May 2026 · 5:15 PM',
  welcomeEventNote: 'Guided tour of architectural models, copper-foil drawings & chilled aperitifs',
  timeline: [
    {
      id: 'blue-t1',
      time: '5:30 PM',
      title: 'Thesis Exhibition & Model Walkthrough',
      subtitle: 'Explore 3D balsa models, elevation drawings & studio archive',
    },
    {
      id: 'blue-t2',
      time: '6:30 PM',
      title: 'Pavilion Diploma Conferral & Toast',
      subtitle: 'Commencement remarks, hooding & sunset champagne on the terrace',
    },
    {
      id: 'blue-t3',
      time: '7:30 PM',
      title: 'Long-Table Architectural Dinner',
      subtitle: 'Seasonal Chicago tasting menu beneath the illuminated glass canopy',
    },
    {
      id: 'blue-t4',
      time: '9:15 PM',
      title: 'Skyline Lounge & Espresso Digestifs',
      subtitle: 'Acoustic jazz set, photo deck & signing of the thesis monograph',
    },
  ],
  dressCodeTitle: 'Modern Architectural Cocktail',
  dressCodeSubtitle:
    'Clean tailored silhouettes in blueprint slate, warm sand, terracotta copper, crisp chalk white, or matte charcoal.',
  stayIntro:
    'Complimentary valet is available at the North Glass Pavilion entrance, 10 minutes from Downtown River North hotels.',
  stayConciergeEmail: '',
  stayBookingCode: 'GRID-2026',
  hotels: [
    {
      id: 'blue-loc-1',
      name: 'The Langham Riverfront',
      distance: '10 min cab to Pavilion',
      note: 'Iconic Mies van der Rohe tower · Family rate with code GRID-2026',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=The+Langham+Chicago,+IL',
    },
    {
      id: 'blue-loc-2',
      name: 'Chicago Athletic Design Hotel',
      distance: '9 min to Design Quad',
      note: 'Historic Venetian Gothic architecture overlooking Millennium Park',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Chicago+Athletic+Association+Hotel,+IL',
    },
  ],
  giftHeadline: 'Every structure stands stronger for the people who support it.',
  giftNote:
    'Unseal the drafting tube below to view Liam’s architectural monograph & studio launch details, or bring your warmest wishes to the pavilion.',
  giftRegistryLabel: 'Architectural Monograph & Studio Launch Fund',
  giftRegistryDetails: 'Drafting Tube Reference · ARCH-CASTELLO-26',
};

export const BLUEPRINT_HORIZON_TEMPLATE: InvitationTemplateDefinition = {
  id: BLUEPRINT_HORIZON_TEMPLATE_ID,
  category: 'graduation',
  name: 'Blueprint Horizon',
  subtitle: 'Architecture & 3D Scale Model',
  description:
    'A graphite pencil drafts a blueprint that extrudes upward into a 3D balsa-and-glass pavilion and copper graduation crest—paired with an interactive 3D isometric Wireframe/Model toggle countdown, interactive 3D floorplan pin explorer, and a drafting-tube portfolio reveal.',
  collection: 'Graduation Collection',
  aspectRatio: '9:16',
  palette: BLUEPRINT_HORIZON_PALETTE,
  openingVideoUrl: '/media/graduation/blueprint-horizon-opening.mp4',
  openingPosterUrl: '/media/graduation/blueprint-horizon-poster.jpg',
  finalBloomFrameUrl: '/media/graduation/blueprint-horizon-final-frame.jpg',
  defaultContent: BLUEPRINT_HORIZON_DEFAULT_CONTENT,
};

/* =====================================================================
   5. ELIXIR CREST — PHARMACY / PHARM.D. GRADUATION
   ===================================================================== */
export const ELIXIR_CREST_TEMPLATE_ID = 'elixir-crest-pharmd';

export const ELIXIR_CREST_PALETTE = {
  primaryBlush: '#5B2C8E',
  dustyRose: '#1AB394',
  peach: '#EDE5F8',
  champagneGold: '#D4A43A',
  lightGold: '#F4F1FA',
  ivory: '#FAF9FE',
  warmCocoa: '#1E1730',
  deepRose: '#441D70',
} as const;

export const ELIXIR_CREST_DEFAULT_CONTENT: InvitationContent = {
  language: 'en',
  monogram: 'PHARM.D. · 2026',
  introStanzaOne: 'From first molecular bond to clinical mastery —',
  introStanzaTwo: 'celebrate the hooding & graduation of',
  partnerOne: 'DR. ELENA VANCE',
  partnerTwo: 'Doctor of Pharmacy · Magna Cum Laude',
  weddingDate: 'Saturday, 30 May 2026',
  weddingIsoDate: '2026-05-30T16:30:00+00:00',
  weddingTime: '4:30 PM · Doctoral Hooding & Glass Conservatory Reception',
  venueName: 'Botanical Apothecary & Sciences Hall',
  venueLocation: 'San Francisco, California',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Conservatory+of+Flowers+San+Francisco,+CA',
  additionalMessage:
    'After six years of pharmacology labs, compounding rotations, and patient care, celebrate Elena’s Doctor of Pharmacy degree and clinical residency match.',
  celebrationDetails: 'PHARM.D. HOODING · OATH OF A PHARMACIST · BOTANICAL GALA',
  rsvpDeadline: 'Kindly RSVP by 10 May 2026',
  rsvpEnabled: true,
  maxGuestsPerRsvp: 6,
  rsvpConfig: createGraduationRsvpConfig({
    foodLabel: 'Conservatory Dinner Entrée',
    foodOptions: [
      'Pacific Halibut & Meyer Lemon Herb Emulsion',
      'Filet Mignon & Blackberry Thyme Reduction',
      'Heirloom Burrata & Mint Pea Ravioli (V)',
      'Botanical Wild Mushroom & Farro Bowl (Vegan)',
    ],
    drinkLabel: 'Apothecary Bar Elixir',
    drinkOptions: [
      'Vintage Blanc de Blancs Champagne',
      'Botanical Lavender & Mint Fizz (Zero-Proof)',
      'Napa Valley Pinot Noir / Sauvignon Blanc',
      'Sparkling Elderflower & Butterfly Pea Tonic',
    ],
  }),
  musicEnabled: true,
  musicTitle: 'Crystal Conservatory Harp & Strings',
  musicUrl: '/media/audio/ambient-theme.mp3',
  familiesLineOne: 'Proudly Hosted by the Vance Family',
  familiesLineTwo: 'Honoring the conferral of the Doctor of Pharmacy degree',
  loveStory: [
    {
      id: 'elixir-m1',
      chapter: 'ELIXIR 01',
      year: '2021',
      title: 'Organic Synthesis & First Lab Coat',
      location: 'Molecular Sciences Wing',
      story:
        'Pipettes, crystal flasks, and midnight organic chemistry notebooks where curiosity turned into a lifelong calling in therapeutic science.',
    },
    {
      id: 'elixir-m2',
      chapter: 'ELIXIR 02',
      year: '2023',
      title: 'Compounding Lab & White Coat Oath',
      location: 'Apothecary Teaching Suite',
      story:
        'Mastered sterile compounding, botanical formulations, and recited the Pledge of Professionalism surrounded by mentors and classmates.',
    },
    {
      id: 'elixir-m3',
      chapter: 'ELIXIR 03',
      year: '2025',
      title: 'Clinical Oncology & ICU Rotations',
      location: 'Bay Medical Center',
      story:
        'Rounded alongside physicians and nurses, optimizing life-saving therapies and publishing pediatric pharmacogenomics research.',
    },
    {
      id: 'elixir-m4',
      chapter: 'ELIXIR 04',
      year: '2026',
      title: 'Doctor of Pharmacy & PGY-1 Match',
      location: 'Botanical Sciences Hall',
      story:
        'Matched to our first-choice clinical pharmacy residency—ready to don the olive-and-gold doctoral hood and celebrate with family and friends.',
    },
  ],
  welcomeEventTitle: 'Botanical Elixir & Champagne Reception',
  welcomeEventVenue: 'Glass Apothecary Terrace',
  welcomeEventDate: 'Saturday, 30 May 2026 · 3:45 PM',
  welcomeEventNote: 'Color-shifting lavender spritzes, chilled champagne & doctoral portraits',
  timeline: [
    {
      id: 'elixir-t1',
      time: '4:30 PM',
      title: 'Pharm.D. Hooding & Oath of a Pharmacist',
      subtitle: 'Academic processional, olive-green velvet hooding & conferral',
    },
    {
      id: 'elixir-t2',
      time: '5:45 PM',
      title: 'Botanical Conservatory Cocktail Hour',
      subtitle: 'Signature herbal elixirs, acoustic strings & family portraits',
    },
    {
      id: 'elixir-t3',
      time: '6:45 PM',
      title: 'Celebration Dinner & Family Toasts',
      subtitle: 'Three-course California coastal menu & mentorship tributes',
    },
    {
      id: 'elixir-t4',
      time: '8:30 PM',
      title: 'Dessert Lab & Evening Dancing',
      subtitle: 'Lavender-mint patisserie bar, espresso tonics & dance floor',
    },
  ],
  dressCodeTitle: 'Botanical Cocktail & Royal Violet',
  dressCodeSubtitle:
    'Cocktail dresses or tailored suits in amethyst violet, seafoam mint, champagne gold, crisp ivory, or midnight navy.',
  stayIntro:
    'Valet parking is available at the Sciences Hall Courtyard, with boutique stays minutes away in Pacific Heights.',
  stayConciergeEmail: '',
  stayBookingCode: 'PHARM-2026',
  hotels: [
    {
      id: 'elixir-loc-1',
      name: 'Hotel Drisco Pacific Heights',
      distance: '6 min drive to Sciences Hall',
      note: 'Sunlit Edwardian suites · Complimentary morning gourmet breakfast',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Hotel+Drisco+San+Francisco,+CA',
    },
    {
      id: 'elixir-loc-2',
      name: 'Sciences Hall Visitor Garage',
      distance: 'Direct courtyard walkway',
      note: 'Validated graduation guest parking with code PHARM-2026',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=UCSF+Parnassus+San+Francisco,+CA',
    },
  ],
  giftHeadline: 'Your encouragement was the finest prescription for every milestone.',
  giftNote:
    'No gifts are expected—tap the apothecary seal below to read Dr. Vance’s Residency Launch note and leave a wish for her next chapter.',
  giftRegistryLabel: 'PGY-1 Clinical Residency Launch Fund',
  giftRegistryDetails: 'Apothecary Keepsake Ref · DR-VANCE-PHARMD26',
};

export const ELIXIR_CREST_TEMPLATE: InvitationTemplateDefinition = {
  id: ELIXIR_CREST_TEMPLATE_ID,
  category: 'graduation',
  name: 'Elixir Crest',
  subtitle: 'Pharm.D. · Molecular Lab & Mortar Crest',
  description:
    'Luminous mint-and-violet molecules assemble in a crystal laboratory into a glowing mortar, laurel wreath, and graduation cap framed by DNA helices—paired with an interactive 3D molecular orbit countdown, 3D flipping glassmorphic periodic milestone tiles, and a glowing apothecary seal keepsake.',
  collection: 'Graduation Collection',
  aspectRatio: '9:16',
  palette: ELIXIR_CREST_PALETTE,
  openingVideoUrl: '/media/graduation/elixir-crest-opening.mp4',
  openingPosterUrl: '/media/graduation/elixir-crest-poster.jpg',
  finalBloomFrameUrl: '/media/graduation/elixir-crest-final-frame.jpg',
  defaultContent: ELIXIR_CREST_DEFAULT_CONTENT,
};

/* =====================================================================
   6. COPPER TOQUE — CULINARY ARTS GRADUATION
   ===================================================================== */
export const COPPER_TOQUE_TEMPLATE_ID = 'copper-toque-culinary';

export const COPPER_TOQUE_PALETTE = {
  primaryBlush: '#B5622E',
  dustyRose: '#4F6F3E',
  peach: '#F4EBDC',
  champagneGold: '#D59B42',
  lightGold: '#FAF3E6',
  ivory: '#FCF8F1',
  warmCocoa: '#2A1B14',
  deepRose: '#8E481D',
} as const;

export const COPPER_TOQUE_DEFAULT_CONTENT: InvitationContent = {
  language: 'en',
  monogram: 'CHEF · CLASS OF 2026',
  introStanzaOne: 'From first copper flame to the chef’s table —',
  introStanzaTwo: 'celebrate the culinary graduation of',
  partnerOne: 'CHEF LUCAS MOREAU',
  partnerTwo: 'Grand Diplôme · Culinary Arts Honors',
  weddingDate: 'Sunday, 7 June 2026',
  weddingIsoDate: '2026-06-07T17:30:00+00:00',
  weddingTime: '5:30 PM · Diploma Presentation & Tasting Dinner',
  venueName: 'The Copper Conservatory & Bistro Hall',
  venueLocation: 'Napa Valley, California',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Culinary+Institute+of+America+Greystone+St+Helena,+CA',
  additionalMessage:
    'After thousands of hours perfecting knife skills, stocks, pastry lamination, and Michelin-style plating, gather at our table for Lucas’s graduation tasting celebration.',
  celebrationDetails: 'TOQUE PRESENTATION · FOUR-COURSE TASTING · VINEYARD TOAST',
  rsvpDeadline: 'Kindly respond by 18 May 2026',
  rsvpEnabled: true,
  maxGuestsPerRsvp: 6,
  rsvpConfig: createGraduationRsvpConfig({
    foodLabel: 'Chef’s Graduation Tasting Main',
    foodOptions: [
      'Pan-Seared Hokkaido Scallops & Herb Oil',
      'Butter-Basted Duck Breast & Cherry Jus',
      'Roasted Maitake & Black Truffle Risotto (V)',
      'Heirloom Ratatouille & Saffron Velouté (Vegan)',
    ],
    drinkLabel: 'Sommelier & Cellar Pairing',
    drinkOptions: [
      'Grower Champagne Brut Reserve',
      'Napa Estate Chardonnay & Cabernet Flight',
      'Rosemary & Blood Orange Shrub Spritz (Zero-Proof)',
      'Single-Origin Espresso & Digestif',
    ],
  }),
  musicEnabled: true,
  musicTitle: 'Parisian Bistro Acoustic Quartet',
  musicUrl: '/media/audio/ambient-theme.mp3',
  familiesLineOne: 'Warmly Hosted by the Moreau Family',
  familiesLineTwo: 'Celebrating the conferral of the Grand Diplôme in Culinary Arts',
  loveStory: [
    {
      id: 'toque-m1',
      chapter: 'COURSE I',
      year: '2023',
      title: 'Knife Skills & Classic French Stocks',
      location: 'Foundations Kitchen 01',
      story:
        'Crisp white chef jackets, razor-sharp carbon blades, and learning how patience, fire, and salt transform simple ingredients.',
    },
    {
      id: 'toque-m2',
      chapter: 'COURSE II',
      year: '2024',
      title: 'Pâtisserie, Hearth Breads & Sauces',
      location: 'Viennoiserie Atelier',
      story:
        '5:00 AM croissant lamination, golden copper caramel pans, and discovering the delicate harmony of sweet and savory plating.',
    },
    {
      id: 'toque-m3',
      chapter: 'COURSE III',
      year: '2025',
      title: 'Externship on the Michelin Line',
      location: 'Yountville & Lyon',
      story:
        'Worked garde-manger and fish station during high-tempo dinner services, plating with tweezers and learning grace under kitchen fire.',
    },
    {
      id: 'toque-m4',
      chapter: 'COURSE IV',
      year: '2026',
      title: 'Capstone Tasting Menu & Grand Diplôme',
      location: 'The Copper Conservatory',
      story:
        'Earned Top Capstone Honors for a five-course seasonal menu—now ready to raise a copper cloche and celebrate with everyone we love.',
    },
  ],
  welcomeEventTitle: 'Amuse-Bouche & Vineyard Aperitif',
  welcomeEventVenue: 'Herb Garden Terrace',
  welcomeEventDate: 'Sunday, 7 June 2026 · 4:45 PM',
  welcomeEventNote: 'Passed seared-scallop bites, sparkling rosé & kitchen-portrait gallery',
  timeline: [
    {
      id: 'toque-t1',
      time: '5:30 PM',
      title: 'Chef’s Toque & Diploma Conferral',
      subtitle: 'Culinary faculty remarks, medal presentation & family photos',
    },
    {
      id: 'toque-t2',
      time: '6:15 PM',
      title: 'Herb Garden Champagne & Canapés',
      subtitle: 'Seasonal amuse-bouche curated by Chef Lucas & classmates',
    },
    {
      id: 'toque-t3',
      time: '7:00 PM',
      title: 'Four-Course Graduation Tasting Dinner',
      subtitle: 'Seated candlelit tasting menu with sommelier wine pairings',
    },
    {
      id: 'toque-t4',
      time: '9:00 PM',
      title: 'Flambé Dessert Finale & Espresso Bar',
      subtitle: 'Tableside dessert showcase, heartfelt toasts & keepsake menus',
    },
  ],
  dressCodeTitle: 'Vineyard Chic & Burnished Copper',
  dressCodeSubtitle:
    'Relaxed cocktail attire in warm terracotta, olive green, cream linen, champagne gold, or deep espresso brown.',
  stayIntro:
    'Complimentary valet is waiting beneath the stone archway, minutes from St. Helena’s sunlit vineyard inns.',
  stayConciergeEmail: '',
  stayBookingCode: 'TOQUE-2026',
  hotels: [
    {
      id: 'toque-loc-1',
      name: 'Alila Napa Valley Retreat',
      distance: '4 min drive to Bistro Hall',
      note: 'Vineyard-view terraces · Mention code TOQUE-2026 for family rate',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Alila+Napa+Valley+St+Helena,+CA',
    },
    {
      id: 'toque-loc-2',
      name: 'Harvest Inn St. Helena',
      distance: '6 min scenic drive',
      note: 'Redwood gardens & morning bakery basket included for guests',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Harvest+Inn+St+Helena,+CA',
    },
  ],
  giftHeadline: 'Sharing a table with the people you love is the highest culinary honor.',
  giftNote:
    'Tap the copper-clasped menu below to reveal Chef Lucas’s Artisan Knife & Pop-Up Bistro Fund or simply bring your appetite and stories.',
  giftRegistryLabel: 'Chef’s Knife Roll & Pop-Up Bistro Fund',
  giftRegistryDetails: 'Chef’s Table Reference · CHEF-MOREAU-2026',
};

export const COPPER_TOQUE_TEMPLATE: InvitationTemplateDefinition = {
  id: COPPER_TOQUE_TEMPLATE_ID,
  category: 'graduation',
  name: 'Copper Toque',
  subtitle: 'Culinary Arts · Tasting Menu & Cloche',
  description:
    'A glowing copper pan flambés into a Michelin-plated scallop and golden chef’s toque crest framed by copper filigree and botanical herbs—paired with an interactive 3D lift-the-copper-cloche countdown, 3D tasting-course menu folio, and an unfoldable chef’s signature menu keepsake.',
  collection: 'Graduation Collection',
  aspectRatio: '9:16',
  palette: COPPER_TOQUE_PALETTE,
  openingVideoUrl: '/media/graduation/copper-toque-opening.mp4',
  openingPosterUrl: '/media/graduation/copper-toque-poster.jpg',
  finalBloomFrameUrl: '/media/graduation/copper-toque-final-frame.jpg',
  defaultContent: COPPER_TOQUE_DEFAULT_CONTENT,
};

/* =====================================================================
   7. GOLDEN WINGS — AVIATION / PILOT GRADUATION
   ===================================================================== */
export const GOLDEN_WINGS_TEMPLATE_ID = 'golden-wings-aviation';

export const GOLDEN_WINGS_PALETTE = {
  primaryBlush: '#183A63',
  dustyRose: '#5CA6D9',
  peach: '#E7F1F9',
  champagneGold: '#C89632',
  lightGold: '#F4F8FC',
  ivory: '#F7FAFD',
  warmCocoa: '#12263F',
  deepRose: '#0F2745',
} as const;

export const GOLDEN_WINGS_DEFAULT_CONTENT: InvitationContent = {
  language: 'en',
  monogram: 'FLIGHT CLASS 2026',
  introStanzaOne: 'Cleared for takeoff into blue horizons —',
  introStanzaTwo: 'celebrate the wings ceremony & graduation of',
  partnerOne: 'CAPT. ETHAN BROOKS',
  partnerTwo: 'B.S. Aeronautical Science · Commercial Pilot',
  weddingDate: 'Saturday, 6 June 2026',
  weddingIsoDate: '2026-06-06T16:00:00+00:00',
  weddingTime: '4:00 PM · Wings Pinning & Hangar Sunset Gala',
  venueName: 'Skyline Heritage Hangar & Flight Deck',
  venueLocation: 'Daytona Beach, Florida',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Embry+Riddle+Aeronautical+University+Daytona+Beach,+FL',
  additionalMessage:
    'From first solo flight to multi-engine instrument mastery, come aboard as Ethan earns his Golden Pilot Wings and celebrates a lifetime in the skies.',
  celebrationDetails: 'WINGS PINNING · FLIGHT DECK TOAST · SUNSET HANGAR DINNER',
  rsvpDeadline: 'Confirm boarding pass by 15 May 2026',
  rsvpEnabled: true,
  maxGuestsPerRsvp: 6,
  rsvpConfig: createGraduationRsvpConfig({
    foodLabel: 'In-Flight Gala Entrée',
    foodOptions: [
      'Grilled Atlantic Mahi-Mahi & Citrus Beurre Blanc',
      'Prime Ribeye Medallion & Truffle Potatoes',
      'Wild Mushroom & Gruyère Ravioli (V)',
      'Charred Hearts of Palm & Avocado Quinoa (Vegan)',
    ],
    drinkLabel: 'First-Class Cabin Beverage',
    drinkOptions: [
      'Chilled Vintage Flight Deck Champagne',
      'Blue Sky Citrus & Ginger Spritz (Zero-Proof)',
      'Reserve Coastal Cabernet / Chardonnay',
      'Aviation Violet & Lemon Cocktail',
    ],
    customFields: [
      {
        id: 'flight-boarding-group',
        label: 'Boarding Itinerary Selection',
        type: 'choice',
        scope: 'party',
        options: [
          'Full Flight: Wings Ceremony & Hangar Dinner',
          'Sunset Hangar Reception Only',
        ],
      },
    ],
  }),
  musicEnabled: true,
  musicTitle: 'Blue Horizon Brass & Acoustic Ensemble',
  musicUrl: '/media/audio/ambient-theme.mp3',
  familiesLineOne: 'Cleared & Hosted by the Brooks Family',
  familiesLineTwo: 'Honoring the earning of Commercial Multi-Engine Pilot Wings',
  loveStory: [
    {
      id: 'wings-m1',
      chapter: 'LOG 01',
      year: '2022',
      title: 'First Solo Flight & Runway 07L',
      location: 'Flight Line Alpha',
      story:
        'Pushed the throttle forward alone for the very first time, climbed into the golden coastal sky, and landed with a grin that never faded.',
    },
    {
      id: 'wings-m2',
      chapter: 'LOG 02',
      year: '2024',
      title: 'Instrument & Cross-Country Ratings',
      location: 'FL120 · Eastern Corridor',
      story:
        'Mastered night-sky navigation, glass-cockpit avionics, and precision ILS approaches through clouds and starlight.',
    },
    {
      id: 'wings-m3',
      chapter: 'LOG 03',
      year: '2025',
      title: 'Multi-Engine & Certified Flight Instructor',
      location: 'Twin-Engine Hangar 04',
      story:
        'Logged over 500 command hours while mentoring new student pilots through their first takeoffs and checkrides.',
    },
    {
      id: 'wings-m4',
      chapter: 'LOG 04',
      year: '2026',
      title: 'Golden Pilot Wings & Airline Cadet Offer',
      location: 'Skyline Heritage Hangar',
      story:
        'Cleared for the next altitude—receiving the Aeronautical Science degree and stepping onto the commercial flight deck.',
    },
  ],
  welcomeEventTitle: 'Pre-Flight Boarding & Tarmac Aperitif',
  welcomeEventVenue: 'Observation Tower Lounge',
  welcomeEventDate: 'Saturday, 6 June 2026 · 3:15 PM',
  welcomeEventNote: 'Custom boarding passes, aircraft photo backdrop & chilled welcome drinks',
  timeline: [
    {
      id: 'wings-t1',
      time: '3:30 PM',
      title: 'Boarding & Pre-Flight Briefing',
      subtitle: 'Guest check-in, vintage aircraft walkaround & tarmac portraits',
    },
    {
      id: 'wings-t2',
      time: '4:00 PM',
      title: 'Take-Off Ceremony & Wings Pinning',
      subtitle: 'Diploma conferral, Golden Wings pinning & cap toss on the apron',
    },
    {
      id: 'wings-t3',
      time: '6:00 PM',
      title: 'In-Flight Celebration Dinner',
      subtitle: 'Seated hangar dinner beneath open doors facing the sunset runway',
    },
    {
      id: 'wings-t4',
      time: '8:15 PM',
      title: 'Final Approach · Toast & Dancing',
      subtitle: 'Captain’s champagne toast, live band & farewell beneath runway lights',
    },
  ],
  dressCodeTitle: 'Aviation Formal & Captain’s Gold',
  dressCodeSubtitle:
    'Cocktail dresses or tailored blazers in cockpit navy, sky blue, crisp cloud ivory, champagne gold, or sleek slate.',
  stayIntro:
    'Dedicated hangar apron parking is right beside Gate 4, with beachfront resort stays 10 minutes from the runway.',
  stayConciergeEmail: '',
  stayBookingCode: 'WINGS-2026',
  hotels: [
    {
      id: 'wings-loc-1',
      name: 'The Daytona Autograph Collection',
      distance: '5 min drive to Heritage Hangar',
      note: 'Sleek aviation-inspired suites · Mention code WINGS-2026 for family rate',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=The+Daytona+Hotel+Daytona+Beach,+FL',
    },
    {
      id: 'wings-loc-2',
      name: 'Heritage Hangar Gate 4 Parking',
      distance: 'Steps from Boarding Lounge',
      note: 'Complimentary VIP hangar guest parking with boarding code WINGS-2026',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Daytona+Beach+International+Airport,+FL',
    },
  ],
  giftHeadline: 'Every safe landing begins with the people cheering from the ground.',
  giftNote:
    'Tap the golden first-class boarding pass below to reveal Ethan’s Airline Type-Rating & Aviation Gear Fund or leave a wish for clear skies.',
  giftRegistryLabel: 'Airline Type-Rating & Flight Bag Fund',
  giftRegistryDetails: 'Boarding Pass Ref · CAPT-BROOKS-2026',
};

export const GOLDEN_WINGS_TEMPLATE: InvitationTemplateDefinition = {
  id: GOLDEN_WINGS_TEMPLATE_ID,
  category: 'graduation',
  name: 'Golden Wings',
  subtitle: 'Aviation · Pilot Wings & Flight Deck',
  description:
    'A captain’s hand advances cockpit throttles down a sunset runway as a jet ascends into clouds, transforming into golden pilot wings and a sky-blue flight itinerary crest—paired with an interactive 3D throttle & artificial-horizon countdown, 3D split-flap flight logbook milestones, and a first-class golden boarding pass keepsake.',
  collection: 'Graduation Collection',
  aspectRatio: '9:16',
  palette: GOLDEN_WINGS_PALETTE,
  openingVideoUrl: '/media/graduation/golden-wings-opening.mp4',
  openingPosterUrl: '/media/graduation/golden-wings-poster.jpg',
  finalBloomFrameUrl: '/media/graduation/golden-wings-final-frame.jpg',
  defaultContent: GOLDEN_WINGS_DEFAULT_CONTENT,
};

export const GRADUATION_TEMPLATES: readonly InvitationTemplateDefinition[] = [
  ELIXIR_CREST_TEMPLATE,
  COPPER_TOQUE_TEMPLATE,
  GOLDEN_WINGS_TEMPLATE,
  GOLDEN_TASSEL_TEMPLATE,
  CRIMSON_SEAL_TEMPLATE,
  WHITE_COAT_TEMPLATE,
  BLUEPRINT_HORIZON_TEMPLATE,
];
