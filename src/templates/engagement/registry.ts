import type {
  InvitationContent,
  InvitationTemplateDefinition,
  RsvpFormConfig,
} from '../../types/invitation';

function createEngagementRsvpConfig(
  overrides: Partial<RsvpFormConfig> = {},
): RsvpFormConfig {
  return {
    collectGuestNames: true,
    foodEnabled: true,
    foodLabel: 'Engagement Celebration Menu',
    foodOptions: [
      'Charred Herb Sea Bass & Citrus Risotto',
      'Rosemary Filet Medallions & Truffle Jus',
      'Burrata, Heirloom Fig & Wild Mushroom Tart (V)',
      'Artisanal Grazing & Seasonal Vegan Tasting',
    ],
    drinkEnabled: true,
    drinkLabel: 'Engagement Toast Pour',
    drinkOptions: [
      'Vintage Rosé Champagne',
      'Golden Peach Bellini',
      'Botanical Elderflower Spritz (Zero-Proof)',
      'Estate Sauvignon Blanc / Pinot Noir',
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
    songRequestLabel: 'Song for Our Engagement Playlist',
    messageEnabled: true,
    messageLabel: 'Leave a Blessing or Toast for the Engaged Couple',
    customFields: [
      {
        id: 'toast-moment',
        label: 'Joining the Golden Hour Champagne Toast?',
        type: 'choice',
        scope: 'party',
        options: ['Wouldn’t miss it!', 'Joining for dinner & dancing'],
      },
    ],
    ...overrides,
  };
}

/* =====================================================================
   1. GOLDEN MEADOW — BOHO PICNIC & SOLITAIRE RING ENGAGEMENT
   ===================================================================== */
export const GOLDEN_MEADOW_TEMPLATE_ID = 'golden-meadow-ring-toast';

export const GOLDEN_MEADOW_PALETTE = {
  primaryBlush: '#D48A84',
  dustyRose: '#B96448',
  peach: '#F4DFC8',
  champagneGold: '#C9994A',
  lightGold: '#FCE8BE',
  ivory: '#FBF3E4',
  warmCocoa: '#3E271E',
  deepRose: '#9E4B35',
} as const;

export const GOLDEN_MEADOW_DEFAULT_CONTENT: InvitationContent = {
  language: 'en',
  monogram: 'SHE SAID YES',
  introStanzaOne: 'UNDER GOLDEN SKIES & WILDFLOWERS —',
  introStanzaTwo: 'join us to toast the engagement of',
  partnerOne: 'SOPHIA',
  partnerTwo: 'LIAM',
  weddingDate: 'Saturday, 19 June 2027',
  weddingIsoDate: '2027-06-19T17:30:00+00:00',
  weddingTime: '5:30 PM · Golden Hour Soirée',
  venueName: 'Suncrest Meadow Pavilion',
  venueLocation: 'Sonoma Valley, California',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Sonoma+Valley,+California',
  additionalMessage:
    'Pop the champagne, wander the wildflower meadow, and celebrate the beginning of our forever together.',
  celebrationDetails: 'CHAMPAGNE TOAST · MEADOW DINNER · STARLIGHT LANTERNS',
  rsvpDeadline: 'Kindly RSVP by 1 June 2027',
  rsvpEnabled: true,
  maxGuestsPerRsvp: 4,
  rsvpConfig: createEngagementRsvpConfig({
    foodLabel: 'Vineyard Picnic & Dinner Selection',
    foodOptions: [
      'Wood-Fired Herb Salmon & Charred Peach Salad',
      'Braised Short Rib with Polenta & Wild Herbs',
      'Heirloom Tomato Galette & Whipped Ricotta (V)',
      'Artisanal Harvest Platter (Vegan)',
    ],
    drinkLabel: 'Sunset Glass Pour',
    drinkOptions: [
      'Brut Reserve Champagne',
      'Sonoma Rosé & Strawberry Spritz',
      'Honey Lavender Lemonade (Zero-Proof)',
      'Sparkling Pear & Rosemary Fizz',
    ],
  }),
  musicEnabled: true,
  musicTitle: 'Golden Meadow Acoustic Guitar Waltz',
  musicUrl: '/media/audio/ambient-theme.mp3',
  familiesLineOne: 'With joyful hearts from both families',
  familiesLineTwo: 'Raising a glass to the road ahead',
  loveStory: [
    {
      id: 'meadow-m1',
      chapter: '01',
      year: '2023',
      title: 'The Coffee Shop Rainstorm',
      location: 'San Francisco',
      story:
        'Two umbrellas forgotten, one shared window table, and three hours of conversation that turned a rainy Tuesday into our favorite story.',
    },
    {
      id: 'meadow-m2',
      chapter: '02',
      year: '2025',
      title: 'Sunsets Along the Coast',
      location: 'Big Sur & Sonoma',
      story:
        'Weekend drives with windows rolled down, handwritten postcards, and picnic blankets spread beneath every golden horizon we could find.',
    },
    {
      id: 'meadow-m3',
      chapter: '03',
      year: '2027',
      title: 'The Ring in the Champagne',
      location: 'Suncrest Overlook',
      story:
        'Surrounded by wildflowers, warm lantern light, and macramé drapes, Liam asked the easiest question Sophia ever answered: yes, forever.',
    },
  ],
  welcomeEventTitle: 'Meadow Aperitif & Macaron Lawn',
  welcomeEventVenue: 'The Pampas Arch Terrace',
  welcomeEventDate: 'Saturday, 19 June 2027 · 5:30 PM',
  welcomeEventNote: 'Chilled champagne flutes, fresh berries & live acoustic guitar as the sun sets',
  timeline: [
    {
      id: 'meadow-t1',
      time: '5:30 PM',
      title: 'Golden Hour Arrival & Aperitif',
      subtitle: 'Welcome flutes, artisan cheese grazing & acoustic strings',
    },
    {
      id: 'meadow-t2',
      time: '6:30 PM',
      title: 'The Engagement Toast & Ring Story',
      subtitle: 'Family blessings & sunset clink beneath the floral arch',
    },
    {
      id: 'meadow-t3',
      time: '7:15 PM',
      title: 'Long-Table Vineyard Dinner',
      subtitle: 'Candlelit seasonal feast under woven lanterns & fairy lights',
    },
    {
      id: 'meadow-t4',
      time: '9:00 PM',
      title: 'Desserts, Polaroids & Starlight Dancing',
      subtitle: 'Strawberry macarons, espresso martinis & midnight slow songs',
    },
  ],
  dressCodeTitle: 'Boho Sunset Garden Chic',
  dressCodeSubtitle:
    'Breezy linen, flowy midi dresses, and warm sunset tones: terracotta, dusty rose, sage green, champagne cream, or soft camel.',
  stayIntro:
    'Scenic valley stays minutes from Suncrest Meadow, plus complimentary sunset shuttle service from Sonoma Plaza.',
  stayConciergeEmail: '',
  stayBookingCode: 'SOPHIA-LIAM-YES',
  hotels: [
    {
      id: 'meadow-h1',
      name: 'MacArthur Place Inn & Spa',
      distance: '8 min drive to meadow pavilion',
      note: 'Lush garden cottages & firepits; mention code SOPHIA-LIAM-YES',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=MacArthur+Place+Sonoma,+California',
    },
    {
      id: 'meadow-h2',
      name: 'Sonoma Plaza Shuttle Stop',
      distance: 'Departs 5:00 PM sharp',
      note: 'Direct round-trip evening shuttles back to downtown until 11:30 PM',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Sonoma+Plaza,+California',
    },
  ],
  giftHeadline: 'Your love and laughter beneath the sunset is our greatest gift.',
  giftNote:
    'No boxed gifts needed—if you would like to leave a wish or contribute to our future honeymoon & home fund, open the velvet ring box below.',
  giftRegistryLabel: 'Sophia & Liam’s Engagement Keepsake Fund',
  giftRegistryDetails: 'Registry Note: SOPHIA-LIAM-2027 · Amalfi Honeymoon & First Home Tableware',
};

export const GOLDEN_MEADOW_TEMPLATE: InvitationTemplateDefinition = {
  id: GOLDEN_MEADOW_TEMPLATE_ID,
  category: 'engagement',
  name: 'Golden Meadow',
  subtitle: 'Boho Sunset & Diamond Toast',
  description:
    'A sunlit boho picnic unfolds in a wildflower valley before zooming into a sparkling champagne flute holding a solitaire diamond ring—complete with a 3D interactive Clink-the-Flutes toast, floating diamond facets, and opening velvet ring box.',
  collection: 'Engagement Suite',
  aspectRatio: '9:16',
  palette: GOLDEN_MEADOW_PALETTE,
  openingVideoUrl: '/media/engagement/golden-meadow-opening.mp4',
  openingPosterUrl: '/media/engagement/golden-meadow-poster.jpg',
  finalBloomFrameUrl: '/media/engagement/golden-meadow-final-frame.jpg',
  defaultContent: GOLDEN_MEADOW_DEFAULT_CONTENT,
};

/* =====================================================================
   2. MARQUEE PREMIERE — CINEMA STAGE & FILMSTRIP ENGAGEMENT
   ===================================================================== */
export const MARQUEE_PREMIERE_TEMPLATE_ID = 'marquee-premiere-love-story';

export const MARQUEE_PREMIERE_PALETTE = {
  primaryBlush: '#1A4E5A',
  dustyRose: '#9C2530',
  peach: '#261E18',
  champagneGold: '#F5C156',
  lightGold: '#FFE596',
  ivory: '#14100C',
  warmCocoa: '#FFF7E6',
  deepRose: '#F5C156',
} as const;

export const MARQUEE_PREMIERE_DEFAULT_CONTENT: InvitationContent = {
  language: 'en',
  monogram: 'NOW SHOWING',
  introStanzaOne: 'A GRAND ENGAGEMENT PREMIERE · STARRING',
  introStanzaTwo: 'lights, camera, forever begins with',
  partnerOne: 'ELENA',
  partnerTwo: 'JULIAN',
  weddingDate: 'Saturday, 16 October 2027',
  weddingIsoDate: '2027-10-16T19:00:00+00:00',
  weddingTime: '7:00 PM · Red Carpet & Toast',
  venueName: 'The Grand Astoria Theatre',
  venueLocation: 'Chicago, Illinois',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Downtown+Chicago,+Illinois',
  additionalMessage:
    'Walk the velvet carpet, raise a golden coupe beneath the marquee lights, and celebrate the premiere of our next chapter.',
  celebrationDetails: 'RED CARPET · 35MM PHOTO LOUNGE · MIDNIGHT ENCORE',
  rsvpDeadline: 'Confirm your VIP seats by 1 October 2027',
  rsvpEnabled: true,
  maxGuestsPerRsvp: 4,
  rsvpConfig: createEngagementRsvpConfig({
    foodLabel: 'Premiere Supper Club Selection',
    foodOptions: [
      'Black Truffle Filet Mignon & Pommes Purée',
      'Champagne Butter Halibut & Charred Asparagus',
      'Wild Mushroom Agnolotti in Sage Brown Butter (V)',
      'Roasted Autumn Squash & Quinoa Pavé (Vegan)',
    ],
    drinkLabel: 'Cinema Lounge Cocktail',
    drinkOptions: [
      'Golden Marquee French 75',
      'Velvet Curtain Negroni',
      'Smoked Cherry Espresso Martini',
      'Starlight Ginger & Citrus Spritz (Zero-Proof)',
    ],
    songRequestLabel: 'Request a Track for the After-Party Credits',
  }),
  musicEnabled: true,
  musicTitle: 'Astoria Cinema Strings Overture',
  musicUrl: '/media/audio/ambient-theme.mp3',
  familiesLineOne: 'Presented with love by both families',
  familiesLineTwo: 'Formal Admission · Front-Row Celebration',
  loveStory: [
    {
      id: 'marq-m1',
      chapter: '01',
      year: 'ACT I',
      title: 'The Midnight Screening',
      location: 'Music Box Theatre',
      story:
        'Both reached for the last balcony program on a snowy autumn night—by the closing credits, we already knew a sequel was guaranteed.',
    },
    {
      id: 'marq-m2',
      chapter: '02',
      year: 'ACT II',
      title: 'Five Years of Adventures',
      location: 'Paris, Kyoto & Home',
      story:
        'Rolls of 35mm film, shared headphones on overnight trains, and thousands of small everyday scenes that became our greatest love story.',
    },
    {
      id: 'marq-m3',
      chapter: '03',
      year: 'ACT III',
      title: 'The Golden Arch Proposal',
      location: 'Lakefront Conservatory',
      story:
        'Under warm string lights at dusk, Julian dropped to one knee with a velvet box glowing like a cinema spotlight—and the marquee lit up YES.',
    },
  ],
  welcomeEventTitle: 'Red Carpet Champagne & 35mm Portraits',
  welcomeEventVenue: 'Grand Velvet Lobby',
  welcomeEventDate: 'Saturday, 16 October 2027 · 7:00 PM',
  welcomeEventNote: 'Vintage black-and-white portrait booth, jazz trio & chilled champagne coupes',
  timeline: [
    {
      id: 'marq-t1',
      time: '7:00 PM',
      title: 'Doors Open · Red Carpet & Jazz Trio',
      subtitle: 'Collect your golden ticket, portrait flash & welcome cocktails',
    },
    {
      id: 'marq-t2',
      time: '8:00 PM',
      title: 'Curtain Rise · Engagement Short Film & Toast',
      subtitle: 'A 3-minute 35mm highlight reel followed by champagne speeches',
    },
    {
      id: 'marq-t3',
      time: '8:45 PM',
      title: 'Candlelit Supper Club Dinner',
      subtitle: 'Three-course plated tasting inside the illuminated theatre hall',
    },
    {
      id: 'marq-t4',
      time: '10:15 PM',
      title: 'Encore Dancefloor & Espresso Cart',
      subtitle: 'Live horn band, truffle popcorn cones & late-night celebration',
    },
  ],
  dressCodeTitle: 'Black-Tie Cinema Glamour',
  dressCodeSubtitle:
    'Old-Hollywood evening attire: midnight velvet, emerald teal, crimson satin, classic tuxedos, or shimmering marquee gold.',
  stayIntro:
    'Valet arrival directly beneath the Astoria marquee, with landmark boutique hotels a short stroll down Michigan Avenue.',
  stayConciergeEmail: '',
  stayBookingCode: 'PREMIERE-2027',
  hotels: [
    {
      id: 'marq-h1',
      name: 'The Pendry Chicago',
      distance: '4 min walk from the theatre',
      note: 'Art Deco tower rooms; reference code PREMIERE-2027 for guest rate',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Pendry+Chicago,+Illinois',
    },
    {
      id: 'marq-h2',
      name: 'Astoria Main Marquee Valet',
      distance: 'Directly at front red carpet',
      note: 'Complimentary evening valet for all ticketed engagement guests',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Chicago+Theatre,+Illinois',
    },
  ],
  giftHeadline: 'Having you in the front row for our premiere is everything.',
  giftNote:
    'No gifts expected—if you wish to share a toast toward our wedding film & honeymoon voyage, tap the golden clapperboard below.',
  giftRegistryLabel: 'Elena & Julian’s Premiere Honeymoon Fund',
  giftRegistryDetails: 'Box Office Note: ELENA-JULIAN-VIP · Italian Riviera Honeymoon & Home Gallery',
};

export const MARQUEE_PREMIERE_TEMPLATE: InvitationTemplateDefinition = {
  id: MARQUEE_PREMIERE_TEMPLATE_ID,
  category: 'engagement',
  name: 'Marquee Premiere',
  subtitle: 'Cinema Stage & 35mm Filmstrip',
  description:
    'A vintage projector rolls glowing 35mm proposal frames and a velvet diamond ring box before parting theatre curtains onto a lightbulb-framed marquee—paired with an interactive 3D Spinning Film Reel countdown, clickable Cinema Clapperboard milestones, and VIP golden ticket keepsake.',
  collection: 'Engagement Suite',
  aspectRatio: '9:16',
  palette: MARQUEE_PREMIERE_PALETTE,
  openingVideoUrl: '/media/engagement/marquee-premiere-opening.mp4',
  openingPosterUrl: '/media/engagement/marquee-premiere-poster.jpg',
  finalBloomFrameUrl: '/media/engagement/marquee-premiere-final-frame.jpg',
  defaultContent: MARQUEE_PREMIERE_DEFAULT_CONTENT,
};

export const ENGAGEMENT_TEMPLATES: readonly InvitationTemplateDefinition[] = [
  GOLDEN_MEADOW_TEMPLATE,
  MARQUEE_PREMIERE_TEMPLATE,
];
