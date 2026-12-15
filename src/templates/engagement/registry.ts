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

/* =====================================================================
   3. PRISM HOLO — HOLOGRAPHIC DIAMOND RING & LUMINOUS LILIES ENGAGEMENT
   ===================================================================== */
export const PRISM_HOLO_TEMPLATE_ID = 'prism-holo-neon-ring';

export const PRISM_HOLO_PALETTE = {
  primaryBlush: '#38E8FF',
  dustyRose: '#D946EF',
  peach: '#141536',
  champagneGold: '#7CE8FF',
  lightGold: '#E8A8FF',
  ivory: '#060718',
  warmCocoa: '#F0F6FF',
  deepRose: '#38E8FF',
} as const;

export const PRISM_HOLO_DEFAULT_CONTENT: InvitationContent = {
  language: 'en',
  monogram: 'FOREVER IN LIGHT',
  introStanzaOne: 'TWO FREQUENCY HEARTS · ONE ETERNAL RING',
  introStanzaTwo: 'celebrate the glowing engagement of',
  partnerOne: 'ARIA',
  partnerTwo: 'NOAH',
  weddingDate: 'Saturday, 11 September 2027',
  weddingIsoDate: '2027-09-11T20:00:00+00:00',
  weddingTime: '8:00 PM · Rooftop Prism Soirée',
  venueName: 'Skyglass Conservatory Loft',
  venueLocation: 'New York City, New York',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Hudson+Yards,+New+York,+NY',
  additionalMessage:
    'Step into a night of prism light, crystal toasts, and skyline views as we celebrate our engagement under the stars.',
  celebrationDetails: 'CRYSTAL COCKTAILS · SKYLINE TOAST · AFTER-HOURS DJ',
  rsvpDeadline: 'Kindly RSVP by 25 August 2027',
  rsvpEnabled: true,
  maxGuestsPerRsvp: 4,
  rsvpConfig: createEngagementRsvpConfig({
    foodLabel: 'Skyline Tasting Menu',
    foodOptions: [
      'Miso-Glazed Black Cod & Forbidden Rice',
      'Chargrilled Wagyu Medallions & Yuzu Jus',
      'Truffle Maitake & Ricotta Agnolotti (V)',
      'Botanical Lotus Root & Crispy Tofu Tasting (Vegan)',
    ],
    drinkLabel: 'Prism Bar Signature Pour',
    drinkOptions: [
      'Electric Violet Champagne Coupe',
      'Yuzu & Blue Curaçao Crystal Spritz',
      'Lychee Rosewater Martini',
      'Butterfly Pea & Elderflower Tonic (Zero-Proof)',
    ],
    songRequestLabel: 'Track for Our Midnight Skyline Set',
    customFields: [
      {
        id: 'prism-afterparty',
        label: 'Staying for the Midnight Rooftop Light Show?',
        type: 'choice',
        scope: 'party',
        options: ['Count us in!', 'Toast & dinner only'],
      },
    ],
  }),
  musicEnabled: true,
  musicTitle: 'Luminous Prism Nocturne',
  musicUrl: '/media/audio/ambient-theme.mp3',
  familiesLineOne: 'Hosted with joy by both families',
  familiesLineTwo: 'An evening of crystal light & celebration',
  loveStory: [
    {
      id: 'prism-m1',
      chapter: '01',
      year: '2023',
      title: 'The Light Installation Opening',
      location: 'Chelsea Gallery District',
      story:
        'We reached for the last exhibition guide inside a darkened prism room, traded favorite installations, and closed down the late-night ramen bar next door.',
    },
    {
      id: 'prism-m2',
      chapter: '02',
      year: '2025',
      title: 'Neon Nights & Rooftop Summers',
      location: 'Tokyo & Brooklyn',
      story:
        'From Shibuya rain reflections to fire-escape stargazing, every skyline felt brighter simply because we were watching it side by side.',
    },
    {
      id: 'prism-m3',
      chapter: '03',
      year: '2027',
      title: 'The Diamond Beneath the Glass Dome',
      location: 'Skyglass Terrace',
      story:
        'As violet lilies glowed along the glass conservatory balcony, Noah unveiled a solitaire diamond catching every city light—and Aria whispered yes.',
    },
  ],
  welcomeEventTitle: 'Crystal Aperitif & Skyline Terrace',
  welcomeEventVenue: 'Level 42 Glass Atrium',
  welcomeEventDate: 'Saturday, 11 September 2027 · 8:00 PM',
  welcomeEventNote: 'Chilled violet champagne, luminous photo tunnel & ambient electronic cello',
  timeline: [
    {
      id: 'prism-t1',
      time: '8:00 PM',
      title: 'Skyline Arrival & Luminous Aperitif',
      subtitle: 'Crystal coupe welcome, rooftop portraits & live electric strings',
    },
    {
      id: 'prism-t2',
      time: '8:50 PM',
      title: 'The Ring Toast & Light Reveal',
      subtitle: 'Family speeches and a synchronized skyline toast beneath the dome',
    },
    {
      id: 'prism-t3',
      time: '9:30 PM',
      title: 'Late-Evening Tasting & Raw Bar',
      subtitle: 'Chef-curated small plates, oyster tower & crystal dessert bar',
    },
    {
      id: 'prism-t4',
      time: '11:00 PM',
      title: 'Midnight Prism Dancefloor',
      subtitle: 'Vinyl & synth DJ set with skyline espresso martinis until 1:30 AM',
    },
  ],
  dressCodeTitle: 'Modern Luminous Cocktail',
  dressCodeSubtitle:
    'Sleek evening silhouettes in midnight obsidian, iridescent violet, silver satin, crisp ivory, or subtle metallic accents.',
  stayIntro:
    'Private express elevators greet guests in the Skyglass lobby, with boutique Manhattan hotels within three blocks.',
  stayConciergeEmail: '',
  stayBookingCode: 'ARIA-NOAH-PRISM',
  hotels: [
    {
      id: 'prism-h1',
      name: 'Equinox Hotel Hudson Yards',
      distance: '3 min walk to Skyglass Loft',
      note: 'Skyline suites & terrace pool; mention code ARIA-NOAH-PRISM',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Equinox+Hotel+Hudson+Yards,+NY',
    },
    {
      id: 'prism-h2',
      name: 'Skyglass Private Valet & Drop-Off',
      distance: 'West 33rd St Glass Porte-Cochère',
      note: 'Dedicated guest elevator directly to the 42nd floor conservatory',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Hudson+Yards,+New+York,+NY',
    },
  ],
  giftHeadline: 'Celebrating under the city lights with you is all we could ask for.',
  giftNote:
    'No boxed gifts needed—if you would like to leave a wish or contribute toward our future Japanese autumn honeymoon, open our holographic vault below.',
  giftRegistryLabel: 'Aria & Noah’s Honeymoon & Art Fund',
  giftRegistryDetails: 'Registry Note: ARIA-NOAH-2027 · Kyoto Ryokan Escape & First Home Art',
};

export const PRISM_HOLO_TEMPLATE: InvitationTemplateDefinition = {
  id: PRISM_HOLO_TEMPLATE_ID,
  category: 'engagement',
  name: 'Prism Holo',
  subtitle: 'Crystal Ring & Luminous Lilies',
  description:
    'A futuristic cyan-and-violet holo-projector spins a crystal diamond ring into interlocking luminous bands framed by glowing lilies—complete with an interactive 3D Holo-Ring Pulse Scanner, flipping glass story cards, and a 3D Holo-Vault gift reveal.',
  collection: 'Engagement Suite',
  aspectRatio: '9:16',
  palette: PRISM_HOLO_PALETTE,
  openingVideoUrl: '/media/engagement/prism-holo-opening.mp4',
  openingPosterUrl: '/media/engagement/prism-holo-poster.jpg',
  finalBloomFrameUrl: '/media/engagement/prism-holo-final-frame.jpg',
  defaultContent: PRISM_HOLO_DEFAULT_CONTENT,
};

/* =====================================================================
   4. VELVET UNVEIL — MIDNIGHT VELVET ZIPPER & GARDEN LANTERN ENGAGEMENT
   ===================================================================== */
export const VELVET_UNVEIL_TEMPLATE_ID = 'velvet-unveil-lantern-arch';

export const VELVET_UNVEIL_PALETTE = {
  primaryBlush: '#D2A6A2',
  dustyRose: '#143154',
  peach: '#F4ECDD',
  champagneGold: '#C89B48',
  lightGold: '#F5DFAA',
  ivory: '#FAF4E8',
  warmCocoa: '#182A44',
  deepRose: '#143154',
} as const;

export const VELVET_UNVEIL_DEFAULT_CONTENT: InvitationContent = {
  language: 'en',
  monogram: 'WE ARE ENGAGED',
  introStanzaOne: 'BEHIND MIDNIGHT VELVET & GOLDEN LANTERNS',
  introStanzaTwo: 'you are warmly invited to the engagement of',
  partnerOne: 'CLAIRE',
  partnerTwo: 'SEBASTIAN',
  weddingDate: 'Saturday, 22 May 2027',
  weddingIsoDate: '2027-05-22T18:30:00+00:00',
  weddingTime: '6:30 PM · Garden Lantern Soirée',
  venueName: 'The Orangerie Pavilion',
  venueLocation: 'Charleston, South Carolina',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Historic+District+Charleston,+South+Carolina',
  additionalMessage:
    'Step beneath the golden lantern arch and raise a glass with us as we toast a lifetime of love, laughter, and garden evenings.',
  celebrationDetails: 'LANTERN GARDEN · CHAMPAGNE TOWER · STRING QUARTET',
  rsvpDeadline: 'Kindly respond by 1 May 2027',
  rsvpEnabled: true,
  maxGuestsPerRsvp: 4,
  rsvpConfig: createEngagementRsvpConfig({
    foodLabel: 'Orangerie Garden Dinner Menu',
    foodOptions: [
      'Pan-Seared Carolina Flounder & Saffron Beurre Blanc',
      'Herb-Crusted Rack of Lamb & Rosemary Jus',
      'Truffled Wild Mushroom Vol-au-Vent (V)',
      'Heirloom Garden Harvest Tart & Fig Glaze (Vegan)',
    ],
    drinkLabel: 'Lantern Courtyard Pour',
    drinkOptions: [
      'Blanc de Blancs Vintage Champagne',
      'Blush Rose & Peach French 75',
      'Midnight Blueberry Bourbon Smash',
      'White Jasmine & Citrus Spritz (Zero-Proof)',
    ],
    songRequestLabel: 'Favorite Song for Our Garden Courtyard Dance',
  }),
  musicEnabled: true,
  musicTitle: 'Midnight Velvet Strings Serenade',
  musicUrl: '/media/audio/ambient-theme.mp3',
  familiesLineOne: 'Together with their joyful families',
  familiesLineTwo: 'Unveiling a brand-new chapter',
  loveStory: [
    {
      id: 'velvet-m1',
      chapter: '01',
      year: '2022',
      title: 'The Courtyard Jazz Evening',
      location: 'King Street Conservatory',
      story:
        'A warm spring drizzle sent everyone under the brass lantern awning—where a shared table and an effortless conversation lasted past midnight.',
    },
    {
      id: 'velvet-m2',
      chapter: '02',
      year: '2024',
      title: 'Postcards & Coastal Weekends',
      location: 'Savannah & Kiawah',
      story:
        'Bicycles beneath moss-draped oaks, sunrise coffee walks, and building a home full of pressed flowers, warm music, and favorite recipes.',
    },
    {
      id: 'velvet-m3',
      chapter: '03',
      year: '2027',
      title: 'Unveiling Forever Beneath the Lanterns',
      location: 'The Orangerie Arch',
      story:
        'Surrounded by blush garden roses and a single glowing Moroccan brass lantern at twilight, Sebastian opened a midnight velvet box—and Claire said yes.',
    },
  ],
  welcomeEventTitle: 'Twilight Champagne & Rose Courtyard',
  welcomeEventVenue: 'South Lantern Cloister',
  welcomeEventDate: 'Saturday, 22 May 2027 · 6:30 PM',
  welcomeEventNote: 'Chilled champagne tower, raw bar hors d’oeuvres & live chamber quartet',
  timeline: [
    {
      id: 'velvet-t1',
      time: '6:30 PM',
      title: 'Courtyard Arrival & Champagne Tower',
      subtitle: 'Welcome flutes beneath the silk-draped lantern arch',
    },
    {
      id: 'velvet-t2',
      time: '7:20 PM',
      title: 'Family Blessings & Engagement Toast',
      subtitle: 'Heartfelt toasts and the story of the ring under golden twilight',
    },
    {
      id: 'velvet-t3',
      time: '8:00 PM',
      title: 'Candlelit Orangerie Dinner',
      subtitle: 'Three-course coastal garden menu surrounded by blush roses',
    },
    {
      id: 'velvet-t4',
      time: '9:45 PM',
      title: 'Courtyard Dancing & Dessert Salon',
      subtitle: 'French pastries, espresso cordials & dancing beneath fairy lights',
    },
  ],
  dressCodeTitle: 'Midnight Garden Formal',
  dressCodeSubtitle:
    'Refined evening silhouettes in royal midnight navy, antique champagne gold, dusty blush rose, sage leaf, or classic black tie optional.',
  stayIntro:
    'Historic boutique inns are steps away from The Orangerie Pavilion, with complimentary evening carriage & valet arrival.',
  stayConciergeEmail: '',
  stayBookingCode: 'CLAIRE-SEB-2027',
  hotels: [
    {
      id: 'velvet-h1',
      name: 'Hotel Bennett Charleston',
      distance: '5 min stroll to Orangerie Pavilion',
      note: 'Garden-view suites; mention code CLAIRE-SEB-2027 for preferred rate',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Hotel+Bennett+Charleston,+SC',
    },
    {
      id: 'velvet-h2',
      name: 'Orangerie Courtyard Valet Gate',
      distance: 'South Archway Entrance',
      note: 'Complimentary evening valet service starting at 6:00 PM',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Charleston+Historic+District,+SC',
    },
  ],
  giftHeadline: 'Your presence beneath the lanterns is the loveliest treasure.',
  giftNote:
    'No boxed gifts needed—if you wish to share a blessing or contribute to our honeymoon & linen registry, open the midnight velvet keepsake box below.',
  giftRegistryLabel: 'Claire & Sebastian’s Engagement Registry',
  giftRegistryDetails: 'Registry Note: CLAIRE-SEBASTIAN · Provence Honeymoon & Heirloom Table Linen',
};

export const VELVET_UNVEIL_TEMPLATE: InvitationTemplateDefinition = {
  id: VELVET_UNVEIL_TEMPLATE_ID,
  category: 'engagement',
  name: 'Velvet Unveil',
  subtitle: 'Midnight Zipper & Lantern Arch',
  description:
    'Gold-embroidered midnight navy velvet unzips with a gleaming brass zipper to reveal a glowing garden lantern arch and baroque rose-framed parchment—featuring an interactive 3D Brass Zipper Reveal, swaying lantern light, and a double-door velvet keepsake box.',
  collection: 'Engagement Suite',
  aspectRatio: '9:16',
  palette: VELVET_UNVEIL_PALETTE,
  openingVideoUrl: '/media/engagement/velvet-unveil-opening.mp4',
  openingPosterUrl: '/media/engagement/velvet-unveil-poster.jpg',
  finalBloomFrameUrl: '/media/engagement/velvet-unveil-final-frame.jpg',
  defaultContent: VELVET_UNVEIL_DEFAULT_CONTENT,
};

/* =====================================================================
   5. FOREVER EXPRESS — SPLIT-FLAP STATION & ORIENT SALOON ENGAGEMENT
   ===================================================================== */
export const FOREVER_EXPRESS_TEMPLATE_ID = 'forever-express-orient-carriage';

export const FOREVER_EXPRESS_PALETTE = {
  primaryBlush: '#6B1C28',
  dustyRose: '#8A2B36',
  peach: '#F2E7D3',
  champagneGold: '#C6953E',
  lightGold: '#F4DCA4',
  ivory: '#FAF3E3',
  warmCocoa: '#2D1614',
  deepRose: '#6B1C28',
} as const;

export const FOREVER_EXPRESS_DEFAULT_CONTENT: InvitationContent = {
  language: 'en',
  monogram: 'DESTINATION: FOREVER',
  introStanzaOne: 'ALL ABOARD THE ENGAGEMENT EXPRESS —',
  introStanzaTwo: 'celebrate the first-class journey of',
  partnerOne: 'AMELIA',
  partnerTwo: 'ARTHUR',
  weddingDate: 'Saturday, 18 September 2027',
  weddingIsoDate: '2027-09-18T18:00:00+00:00',
  weddingTime: '6:00 PM · Grand Saloon Boarding',
  venueName: 'The Grand Terminus Conservatory',
  venueLocation: 'Edinburgh, Scotland',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Edinburgh+Waverley,+Scotland',
  additionalMessage:
    'Punch your golden boarding pass, step inside the candlelit burgundy saloon, and toast the grandest journey of our lives.',
  celebrationDetails: 'PLATFORM APERITIF · DINING CAR FEAST · JAZZ SALOON',
  rsvpDeadline: 'Confirm your boarding pass by 1 September 2027',
  rsvpEnabled: true,
  maxGuestsPerRsvp: 4,
  rsvpConfig: createEngagementRsvpConfig({
    foodLabel: 'First-Class Dining Car Selection',
    foodOptions: [
      'Highland Venison Medallions & Blackberry Jus',
      'Poached Scottish Salmon & Champagne Velouté',
      'Caramelized Shallot & Gruyère Tartlet (V)',
      'Roasted Heritage Root Wellington (Vegan)',
    ],
    drinkLabel: 'Saloon Bar Refreshment',
    drinkOptions: [
      'Vintage Cuvée Champagne',
      'Orient Express Spiced Pear Negroni',
      'Highland Single Malt Old Fashioned',
      'Smoked Rosemary & Ginger Fizz (Zero-Proof)',
    ],
    songRequestLabel: 'Song for the Grand Saloon Swing Band',
    customFields: [
      {
        id: 'boarding-toast',
        label: 'Joining the Platform 01 Welcome Champagne?',
        type: 'choice',
        scope: 'party',
        options: ['All aboard at 6:00 PM!', 'Joining for the dining saloon'],
      },
    ],
  }),
  musicEnabled: true,
  musicTitle: 'Orient Saloon Strings & Jazz Waltz',
  musicUrl: '/media/audio/ambient-theme.mp3',
  familiesLineOne: 'With warm delight from both families',
  familiesLineTwo: 'Platform 01 · First-Class Engagement Gala',
  loveStory: [
    {
      id: 'express-m1',
      chapter: '01',
      year: 'STOP 01',
      title: 'Platform 4 in the Rain',
      location: 'London King’s Cross',
      story:
        'A delayed evening express, two seats facing across a brass reading lamp, and a borrowed paperback that neither of us ever returned.',
    },
    {
      id: 'express-m2',
      chapter: '02',
      year: 'STOP 02',
      title: 'Across the Alps by Rail',
      location: 'Venice & Lucerne',
      story:
        'Overnight sleeper cabins, morning espresso rolling past snow-dusted peaks, and filling a leather travel journal with ticket stubs and inside jokes.',
    },
    {
      id: 'express-m3',
      chapter: '03',
      year: 'STOP 03',
      title: 'The Split-Flap Board Spelled Forever',
      location: 'Grand Terminus Hall',
      story:
        'As amber station lamps flickered on at dusk and ivory roses lined the private velvet carriage, Arthur knelt with a ring—next stop: forever.',
    },
  ],
  welcomeEventTitle: 'Platform 01 Champagne & Brass Band',
  welcomeEventVenue: 'The Clocktower Promenade',
  welcomeEventDate: 'Saturday, 18 September 2027 · 6:00 PM',
  welcomeEventNote: 'Vintage luggage photo corner, golden boarding-pass check-in & chilled coupes',
  timeline: [
    {
      id: 'express-t1',
      time: '6:00 PM',
      title: 'All Aboard · Platform Aperitif',
      subtitle: 'Collect your brass seat card & welcome champagne under the station clock',
    },
    {
      id: 'express-t2',
      time: '6:55 PM',
      title: 'Whistle Blow · Engagement Toast',
      subtitle: 'Family toasts beneath the golden interlocking rings arch',
    },
    {
      id: 'express-t3',
      time: '7:40 PM',
      title: 'First-Class Candlelit Saloon Dinner',
      subtitle: 'Seasonal three-course dining car feast with curated wines',
    },
    {
      id: 'express-t4',
      time: '9:30 PM',
      title: 'Midnight Jazz Saloon & Dessert Trolley',
      subtitle: 'Live swing quartet, vintage cordials & dancing till the final bell',
    },
  ],
  dressCodeTitle: 'Vintage First-Class Evening Attire',
  dressCodeSubtitle:
    'Timeless luxury travel glamour: rich burgundy velvet, antique brass gold, ivory satin, emerald silk, or tailored dark suiting.',
  stayIntro:
    'Grand railway hotels sit directly across from the Terminus archway, with private vintage taxi departures all evening.',
  stayConciergeEmail: '',
  stayBookingCode: 'FOREVER-EXPRESS',
  hotels: [
    {
      id: 'express-h1',
      name: 'The Balmoral Hotel Edinburgh',
      distance: '2 min walk from the Terminus Arch',
      note: 'Iconic landmark clocktower suites; quote FOREVER-EXPRESS',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=The+Balmoral+Hotel+Edinburgh',
    },
    {
      id: 'express-h2',
      name: 'Grand Terminus Carriage Drop-Off',
      distance: 'Princes Street Lantern Entrance',
      note: 'Step-free courtyard entry and late-evening car service',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Edinburgh+Waverley,+Scotland',
    },
  ],
  giftHeadline: 'Sharing this unforgettable voyage with you means the world.',
  giftNote:
    'No boxed luggage required—if you wish to leave a note or contribute to our honeymoon rail journey across Europe, flip the golden boarding pass below.',
  giftRegistryLabel: 'Amelia & Arthur’s Grand Rail Honeymoon Fund',
  giftRegistryDetails: 'Ticket Reference: FOREVER-2027 · Venice Simplon Sleeper & Amalfi Coast',
};

export const FOREVER_EXPRESS_TEMPLATE: InvitationTemplateDefinition = {
  id: FOREVER_EXPRESS_TEMPLATE_ID,
  category: 'engagement',
  name: 'Forever Express',
  subtitle: 'Split-Flap Station & Velvet Saloon',
  description:
    'A misty vintage railway station flips its mechanical split-flap board to spell FOREVER as a steam locomotive opens into a candlelit burgundy velvet carriage—complete with an interactive 3D Mechanical Split-Flap Board, Platform Story Stops, and a flipping Golden Boarding Pass.',
  collection: 'Engagement Suite',
  aspectRatio: '9:16',
  palette: FOREVER_EXPRESS_PALETTE,
  openingVideoUrl: '/media/engagement/forever-express-opening.mp4',
  openingPosterUrl: '/media/engagement/forever-express-poster.jpg',
  finalBloomFrameUrl: '/media/engagement/forever-express-final-frame.jpg',
  defaultContent: FOREVER_EXPRESS_DEFAULT_CONTENT,
};

export const ENGAGEMENT_TEMPLATES: readonly InvitationTemplateDefinition[] = [
  PRISM_HOLO_TEMPLATE,
  VELVET_UNVEIL_TEMPLATE,
  FOREVER_EXPRESS_TEMPLATE,
  GOLDEN_MEADOW_TEMPLATE,
  MARQUEE_PREMIERE_TEMPLATE,
];
