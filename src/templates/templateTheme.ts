import type {
  EditSectionId,
  InvitationCategory,
  InvitationTemplateDefinition,
  RsvpFormConfig,
} from '../types/invitation';

/**
 * Unified UI theme contract derived for every template (including any future
 * template added to TEMPLATE_REGISTRY) so the editor panel, mobile live-edit
 * chrome, top triggers, RSVP forms, and modals always match the active design.
 */
export interface TemplateUiTheme {
  isDark: boolean;
  appCanvasBg: string;
  sheetBg: string;
  sheetHeaderBg: string;
  cardBg: string;
  subtleSurfaceBg: string;
  inputBg: string;
  borderColor: string;
  strongBorderColor: string;
  inkPrimary: string;
  inkSecondary: string;
  inkMuted: string;
  accent: string;
  accentStrong: string;
  accentContrastText: string;
  accentSoftBg: string;
  triggerBg: string;
  triggerBorder: string;
  triggerIcon: string;
  spotlightRing: string;
  spotlightGlow: string;
  swatchLabels: [string, string, string, string, string, string];
}

export function createDefaultRsvpConfig(): RsvpFormConfig {
  return {
    collectGuestNames: true,
    foodEnabled: true,
    foodLabel: 'Main Course / Food Preference',
    foodOptions: [
      'Herb-Crusted Sea Bass',
      'Braised Beef Tenderloin',
      'Truffle Wild Mushroom Risotto (V)',
      'Seasonal Vegan Tasting',
    ],
    drinkEnabled: true,
    drinkLabel: 'Drink / Beverage Pairing',
    drinkOptions: [
      'Vintage Champagne',
      'Curated Wine Pairing',
      'Signature Botanical Cocktail',
      'Artisanal Mocktail',
      'Sparkling Water & Fine Tea',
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
    songRequestLabel: 'Song That Brings You to the Dance Floor',
    messageEnabled: true,
    messageLabel: 'Personal Wishes for the Couple',
    customFields: [
      {
        id: 'welcome-event',
        label: 'Attending Welcome Celebration?',
        type: 'choice',
        scope: 'party',
        options: ['Yes, joyfully', 'Wedding day only'],
      },
    ],
  };
}

export function normalizeRsvpConfig(
  saved?: Partial<RsvpFormConfig>,
): RsvpFormConfig {
  const defaults = createDefaultRsvpConfig();
  if (!saved) return defaults;
  return {
    collectGuestNames: saved.collectGuestNames ?? defaults.collectGuestNames,
    foodEnabled: saved.foodEnabled ?? defaults.foodEnabled,
    foodLabel:
      typeof saved.foodLabel === 'string' && saved.foodLabel.trim()
        ? saved.foodLabel
        : defaults.foodLabel,
    foodOptions: Array.isArray(saved.foodOptions)
      ? saved.foodOptions
      : defaults.foodOptions,
    drinkEnabled: saved.drinkEnabled ?? defaults.drinkEnabled,
    drinkLabel:
      typeof saved.drinkLabel === 'string' && saved.drinkLabel.trim()
        ? saved.drinkLabel
        : defaults.drinkLabel,
    drinkOptions: Array.isArray(saved.drinkOptions)
      ? saved.drinkOptions
      : defaults.drinkOptions,
    dietaryEnabled: saved.dietaryEnabled ?? defaults.dietaryEnabled,
    dietaryLabel:
      typeof saved.dietaryLabel === 'string' && saved.dietaryLabel.trim()
        ? saved.dietaryLabel
        : defaults.dietaryLabel,
    dietaryOptions: Array.isArray(saved.dietaryOptions)
      ? saved.dietaryOptions
      : defaults.dietaryOptions,
    songRequestEnabled:
      saved.songRequestEnabled ?? defaults.songRequestEnabled,
    songRequestLabel:
      typeof saved.songRequestLabel === 'string' && saved.songRequestLabel.trim()
        ? saved.songRequestLabel
        : defaults.songRequestLabel,
    messageEnabled: saved.messageEnabled ?? defaults.messageEnabled,
    messageLabel:
      typeof saved.messageLabel === 'string' && saved.messageLabel.trim()
        ? saved.messageLabel
        : defaults.messageLabel,
    customFields: Array.isArray(saved.customFields)
      ? saved.customFields
      : defaults.customFields,
  };
}

const CURATED_THEMES: Record<string, TemplateUiTheme> = {
  'elixir-crest-pharmd': {
    isDark: false,
    appCanvasBg: '#EAE7F4',
    sheetBg: '#FAF9FE',
    sheetHeaderBg: '#F1EEF9',
    cardBg: '#FFFFFF',
    subtleSurfaceBg: '#F0ECF9',
    inputBg: '#FFFFFF',
    borderColor: '#D6CCE8',
    strongBorderColor: '#5B2C8E',
    inkPrimary: '#1E1730',
    inkSecondary: '#433560',
    inkMuted: '#6F618C',
    accent: '#5B2C8E',
    accentStrong: '#441D70',
    accentContrastText: '#FFFFFF',
    accentSoftBg: '#EDE5F8',
    triggerBg: 'rgba(250, 249, 254, 0.94)',
    triggerBorder: '#5B2C8E',
    triggerIcon: '#5B2C8E',
    spotlightRing: '#1AB394',
    spotlightGlow: 'rgba(26, 179, 148, 0.32)',
    swatchLabels: [
      'Royal Violet',
      'Clinical Mint',
      'Lab Glass',
      'Tassel Gold',
      'Parchment',
      'Apothecary Ink',
    ],
  },
  'copper-toque-culinary': {
    isDark: false,
    appCanvasBg: '#EDE3D4',
    sheetBg: '#FCF8F1',
    sheetHeaderBg: '#F4EBDC',
    cardBg: '#FFFFFF',
    subtleSurfaceBg: '#F5EDE0',
    inputBg: '#FFFDF9',
    borderColor: '#DEC9B0',
    strongBorderColor: '#B5622E',
    inkPrimary: '#2A1B14',
    inkSecondary: '#543A2C',
    inkMuted: '#7E6150',
    accent: '#B5622E',
    accentStrong: '#8E481D',
    accentContrastText: '#FFFDF9',
    accentSoftBg: '#F9ECE2',
    triggerBg: 'rgba(252, 248, 241, 0.94)',
    triggerBorder: '#B5622E',
    triggerIcon: '#8E481D',
    spotlightRing: '#B5622E',
    spotlightGlow: 'rgba(181, 98, 46, 0.3)',
    swatchLabels: [
      'Burnished Copper',
      'Garden Rosemary',
      'Cream Menu',
      'Flambé Gold',
      'Porcelain',
      'Espresso Ink',
    ],
  },
  'golden-wings-aviation': {
    isDark: false,
    appCanvasBg: '#DAE8F2',
    sheetBg: '#F7FAFD',
    sheetHeaderBg: '#EAF2F8',
    cardBg: '#FFFFFF',
    subtleSurfaceBg: '#ECF3F9',
    inputBg: '#FFFFFF',
    borderColor: '#BFD6E6',
    strongBorderColor: '#B58222',
    inkPrimary: '#12263F',
    inkSecondary: '#304C6D',
    inkMuted: '#5C7794',
    accent: '#183A63',
    accentStrong: '#0F2745',
    accentContrastText: '#FFFFFF',
    accentSoftBg: '#E6F0F8',
    triggerBg: 'rgba(247, 250, 253, 0.94)',
    triggerBorder: '#C89632',
    triggerIcon: '#183A63',
    spotlightRing: '#C89632',
    spotlightGlow: 'rgba(200, 150, 50, 0.34)',
    swatchLabels: [
      'Cockpit Navy',
      'Horizon Sky',
      'Cloud Ivory',
      'Captain Gold',
      'Clear Alabaster',
      'Runway Slate',
    ],
  },
  'golden-tassel-commencement': {
    isDark: false,
    appCanvasBg: '#EFE5D0',
    sheetBg: '#FAF5E8',
    sheetHeaderBg: '#F3E9D2',
    cardBg: '#FFFFFF',
    subtleSurfaceBg: '#F4ECDA',
    inputBg: '#FFFDF8',
    borderColor: '#DFCCA4',
    strongBorderColor: '#C6922B',
    inkPrimary: '#241D14',
    inkSecondary: '#4E3F2B',
    inkMuted: '#78664E',
    accent: '#B88320',
    accentStrong: '#966813',
    accentContrastText: '#FFFDF7',
    accentSoftBg: '#F9EED7',
    triggerBg: 'rgba(250, 245, 232, 0.94)',
    triggerBorder: '#C6922B',
    triggerIcon: '#966813',
    spotlightRing: '#C6922B',
    spotlightGlow: 'rgba(198, 146, 43, 0.32)',
    swatchLabels: [
      'Regalia Gold',
      'Laurel Brass',
      'Ivory Scroll',
      'Sunlit Amber',
      'Parchment',
      'Commencement Ink',
    ],
  },
  'crimson-seal-chronicle': {
    isDark: false,
    appCanvasBg: '#E6D6BC',
    sheetBg: '#F9F0DE',
    sheetHeaderBg: '#EFE1C7',
    cardBg: '#FFFBF2',
    subtleSurfaceBg: '#EFE2C9',
    inputBg: '#FFFDF8',
    borderColor: '#D6BEA0',
    strongBorderColor: '#8E1B24',
    inkPrimary: '#2E1812',
    inkSecondary: '#543328',
    inkMuted: '#7C594B',
    accent: '#8E1B24',
    accentStrong: '#6E121A',
    accentContrastText: '#FFFBF2',
    accentSoftBg: '#F7E3E5',
    triggerBg: 'rgba(249, 240, 222, 0.94)',
    triggerBorder: '#8E1B24',
    triggerIcon: '#8E1B24',
    spotlightRing: '#8E1B24',
    spotlightGlow: 'rgba(142, 27, 36, 0.28)',
    swatchLabels: [
      'Crimson Wax',
      'Library Mahogany',
      'Aged Scroll',
      'Antique Brass',
      'Folio Cream',
      'Velvet Ribbon',
    ],
  },
  'white-coat-ascent': {
    isDark: true,
    appCanvasBg: '#071B25',
    sheetBg: '#0C2532',
    sheetHeaderBg: '#081D28',
    cardBg: '#123242',
    subtleSurfaceBg: '#0E2836',
    inputBg: '#071822',
    borderColor: 'rgba(44, 227, 234, 0.26)',
    strongBorderColor: '#2CE3EA',
    inkPrimary: '#F7F5EE',
    inkSecondary: '#D2E6EC',
    inkMuted: '#8EB2BE',
    accent: '#1FA9B4',
    accentStrong: '#2CE3EA',
    accentContrastText: '#061820',
    accentSoftBg: 'rgba(31, 169, 180, 0.18)',
    triggerBg: 'rgba(10, 36, 49, 0.92)',
    triggerBorder: 'rgba(200, 155, 60, 0.85)',
    triggerIcon: '#E8C675',
    spotlightRing: '#2CE3EA',
    spotlightGlow: 'rgba(44, 227, 234, 0.32)',
    swatchLabels: [
      'Clinical Navy',
      'Surgical Teal',
      'ECG Cyan',
      'Caduceus Gold',
      'Lab Ivory',
      'Deep Slate',
    ],
  },
  'blueprint-horizon': {
    isDark: false,
    appCanvasBg: '#E4E2DC',
    sheetBg: '#FAF9F6',
    sheetHeaderBg: '#F1EFEA',
    cardBg: '#FFFFFF',
    subtleSurfaceBg: '#EEEDE8',
    inputBg: '#FFFFFF',
    borderColor: '#D4CFC6',
    strongBorderColor: '#C86428',
    inkPrimary: '#1E293B',
    inkSecondary: '#475569',
    inkMuted: '#64748B',
    accent: '#C86428',
    accentStrong: '#A64D1A',
    accentContrastText: '#FAF9F6',
    accentSoftBg: '#F9EAE0',
    triggerBg: 'rgba(250, 249, 246, 0.94)',
    triggerBorder: '#C86428',
    triggerIcon: '#1E293B',
    spotlightRing: '#C86428',
    spotlightGlow: 'rgba(200, 100, 40, 0.28)',
    swatchLabels: [
      'Blueprint Slate',
      'Studio Copper',
      'Drafting Paper',
      'Balsa Sand',
      'Graphite Line',
      'Pavilion Charcoal',
    ],
  },
  'voyage-of-us-paper-boat': {
    isDark: false,
    appCanvasBg: '#DCEEEA',
    sheetBg: '#FFFBF4',
    sheetHeaderBg: '#F4EDE1',
    cardBg: '#FFFFFF',
    subtleSurfaceBg: '#EEF5F3',
    inputBg: '#FFFDF9',
    borderColor: '#D6CEBC',
    strongBorderColor: '#1E737D',
    inkPrimary: '#1D3A42',
    inkSecondary: '#465F65',
    inkMuted: '#6D8186',
    accent: '#C94B3E',
    accentStrong: '#A9382D',
    accentContrastText: '#FFFBF4',
    accentSoftBg: '#FBECE9',
    triggerBg: 'rgba(255, 251, 244, 0.92)',
    triggerBorder: '#D4A15A',
    triggerIcon: '#1E737D',
    spotlightRing: '#C94B3E',
    spotlightGlow: 'rgba(201, 75, 62, 0.3)',
    swatchLabels: [
      'Turquoise Sea',
      'Coral Sunset',
      'Scroll Cream',
      'Lantern Gold',
      'Warm Sand',
      'Harbor Ink',
    ],
  },
  'stained-heart-cathedral-prism': {
    isDark: true,
    appCanvasBg: '#19080C',
    sheetBg: '#230C11',
    sheetHeaderBg: '#1A080C',
    cardBg: '#2F1118',
    subtleSurfaceBg: '#250D12',
    inputBg: '#150609',
    borderColor: 'rgba(219, 178, 92, 0.34)',
    strongBorderColor: '#DBB25C',
    inkPrimary: '#FBF3E4',
    inkSecondary: '#E7D5B8',
    inkMuted: '#BE9F8A',
    accent: '#DBB25C',
    accentStrong: '#F2CE7D',
    accentContrastText: '#1D080C',
    accentSoftBg: 'rgba(219, 178, 92, 0.16)',
    triggerBg: 'rgba(30, 10, 14, 0.92)',
    triggerBorder: 'rgba(219, 178, 92, 0.88)',
    triggerIcon: '#F2CE7D',
    spotlightRing: '#DBB25C',
    spotlightGlow: 'rgba(219, 178, 92, 0.34)',
    swatchLabels: [
      'Ruby Glass',
      'Sapphire Ray',
      'Parchment',
      'Cathedral Gold',
      'Amber Flame',
      'Velvet Noir',
    ],
  },
  'sugar-atelier-cake-factory': {
    isDark: false,
    appCanvasBg: '#F7DDE4',
    sheetBg: '#FFF9F5',
    sheetHeaderBg: '#FDECF1',
    cardBg: '#FFFFFF',
    subtleSurfaceBg: '#FCE8EE',
    inputBg: '#FFFFFF',
    borderColor: '#F0C3D0',
    strongBorderColor: '#D66B88',
    inkPrimary: '#452016',
    inkSecondary: '#6F3A2F',
    inkMuted: '#99645A',
    accent: '#C43E67',
    accentStrong: '#A42E53',
    accentContrastText: '#FFF9F5',
    accentSoftBg: '#FDE8EF',
    triggerBg: 'rgba(255, 249, 245, 0.92)',
    triggerBorder: '#E59BB0',
    triggerIcon: '#B8385E',
    spotlightRing: '#D66B88',
    spotlightGlow: 'rgba(214, 107, 136, 0.32)',
    swatchLabels: [
      'Frosting Pink',
      'Berry Glaze',
      'Macaron Cream',
      'Brass Gear',
      'Buttercream',
      'Ganache Cocoa',
    ],
  },
  'retro-mixtape-vinyl-party': {
    isDark: true,
    appCanvasBg: '#1C130E',
    sheetBg: '#251A13',
    sheetHeaderBg: '#1B120D',
    cardBg: '#31231A',
    subtleSurfaceBg: '#201610',
    inputBg: '#160E0A',
    borderColor: 'rgba(243, 181, 82, 0.32)',
    strongBorderColor: '#F3B552',
    inkPrimary: '#FAF1DC',
    inkSecondary: '#E7D4B6',
    inkMuted: '#BCA484',
    accent: '#E27332',
    accentStrong: '#F3B552',
    accentContrastText: '#FFF9EE',
    accentSoftBg: 'rgba(226, 115, 50, 0.18)',
    triggerBg: 'rgba(28, 19, 14, 0.9)',
    triggerBorder: 'rgba(243, 181, 82, 0.85)',
    triggerIcon: '#F3B552',
    spotlightRing: '#38B2B8',
    spotlightGlow: 'rgba(56, 178, 184, 0.32)',
    swatchLabels: [
      'Retro Teal',
      'Tangerine Tape',
      'Liner Cream',
      'Amber VU',
      'Vinyl Gloss',
      'Studio Walnut',
    ],
  },
  'cosmic-orbit-galaxy-bash': {
    isDark: true,
    appCanvasBg: '#090418',
    sheetBg: '#11092A',
    sheetHeaderBg: '#0B051D',
    cardBg: '#180E3A',
    subtleSurfaceBg: '#120A2E',
    inputBg: '#0A051A',
    borderColor: 'rgba(56, 232, 255, 0.3)',
    strongBorderColor: '#38E8FF',
    inkPrimary: '#F4F7FF',
    inkSecondary: '#D2DCFA',
    inkMuted: '#99A6D4',
    accent: '#E639B5',
    accentStrong: '#38E8FF',
    accentContrastText: '#FFFFFF',
    accentSoftBg: 'rgba(230, 57, 181, 0.18)',
    triggerBg: 'rgba(13, 7, 34, 0.9)',
    triggerBorder: 'rgba(56, 232, 255, 0.85)',
    triggerIcon: '#5CF0FF',
    spotlightRing: '#38E8FF',
    spotlightGlow: 'rgba(56, 232, 255, 0.36)',
    swatchLabels: [
      'Nebula Violet',
      'Laser Magenta',
      'Deep Cosmos',
      'Hologram Cyan',
      'Starlight',
      'Orbit Indigo',
    ],
  },
  'jungle-safari-expedition': {
    isDark: false,
    appCanvasBg: '#E6DFC8',
    sheetBg: '#FFF9EE',
    sheetHeaderBg: '#F4EBD7',
    cardBg: '#FFFFFF',
    subtleSurfaceBg: '#F2E7CF',
    inputBg: '#FFFDF8',
    borderColor: '#D8C59E',
    strongBorderColor: '#3D7A44',
    inkPrimary: '#3B2311',
    inkSecondary: '#5B3E26',
    inkMuted: '#83674B',
    accent: '#2B6E3B',
    accentStrong: '#1F552C',
    accentContrastText: '#FFF9EE',
    accentSoftBg: '#E6F2E8',
    triggerBg: 'rgba(255, 249, 238, 0.92)',
    triggerBorder: '#D49A3E',
    triggerIcon: '#2B6E3B',
    spotlightRing: '#E89B2D',
    spotlightGlow: 'rgba(232, 155, 45, 0.34)',
    swatchLabels: [
      'Canopy Green',
      'Macaw Coral',
      'Safari Sand',
      'Sunlit Amber',
      'Scroll Cream',
      'Bark Cocoa',
    ],
  },
  'dino-expedition-jurassic-hatch': {
    isDark: false,
    appCanvasBg: '#E6DAC2',
    sheetBg: '#FBF5E8',
    sheetHeaderBg: '#F2E6CE',
    cardBg: '#FFFFFF',
    subtleSurfaceBg: '#EFE2C6',
    inputBg: '#FFFDF7',
    borderColor: '#D5BF94',
    strongBorderColor: '#3B6E38',
    inkPrimary: '#352212',
    inkSecondary: '#5A3D22',
    inkMuted: '#836647',
    accent: '#C45B24',
    accentStrong: '#9E4315',
    accentContrastText: '#FFF9F0',
    accentSoftBg: '#FBE8DB',
    triggerBg: 'rgba(251, 245, 232, 0.94)',
    triggerBorder: '#C45B24',
    triggerIcon: '#3B6E38',
    spotlightRing: '#C45B24',
    spotlightGlow: 'rgba(196, 91, 36, 0.34)',
    swatchLabels: [
      'Jungle Fern',
      'Volcano Ember',
      'Fossil Sand',
      'Amber Claw',
      'Parchment',
      'Timber Bark',
    ],
  },
  'unicorn-kingdom-cloud-castle': {
    isDark: false,
    appCanvasBg: '#EFE4F8',
    sheetBg: '#FDF9FF',
    sheetHeaderBg: '#F6EEFC',
    cardBg: '#FFFFFF',
    subtleSurfaceBg: '#F4EAFD',
    inputBg: '#FFFFFF',
    borderColor: '#DFC7F2',
    strongBorderColor: '#A855C7',
    inkPrimary: '#3F2357',
    inkSecondary: '#654480',
    inkMuted: '#8C6EA6',
    accent: '#9D4BBF',
    accentStrong: '#7E359E',
    accentContrastText: '#FFFFFF',
    accentSoftBg: '#F5E7FC',
    triggerBg: 'rgba(253, 249, 255, 0.94)',
    triggerBorder: '#D8A84B',
    triggerIcon: '#9D4BBF',
    spotlightRing: '#D8A84B',
    spotlightGlow: 'rgba(216, 168, 75, 0.34)',
    swatchLabels: [
      'Cloud Lilac',
      'Rainbow Pink',
      'Sky Pastel',
      'Royal Crown',
      'Starlight Ivory',
      'Castle Plum',
    ],
  },
  'candy-kingdom-gingerbread-bash': {
    isDark: false,
    appCanvasBg: '#F7E0E7',
    sheetBg: '#FFF8F6',
    sheetHeaderBg: '#FCEBF0',
    cardBg: '#FFFFFF',
    subtleSurfaceBg: '#FBE6EC',
    inputBg: '#FFFFFF',
    borderColor: '#EDC1CF',
    strongBorderColor: '#D64C7D',
    inkPrimary: '#4B241A',
    inkSecondary: '#733F32',
    inkMuted: '#99675B',
    accent: '#D64C7D',
    accentStrong: '#B53564',
    accentContrastText: '#FFFFFF',
    accentSoftBg: '#FDE8F0',
    triggerBg: 'rgba(255, 248, 246, 0.94)',
    triggerBorder: '#E579A0',
    triggerIcon: '#D64C7D',
    spotlightRing: '#D64C7D',
    spotlightGlow: 'rgba(214, 76, 125, 0.34)',
    swatchLabels: [
      'Satin Ribbon',
      'Peppermint',
      'Mint Swirl',
      'Gingerbread',
      'Icing Cream',
      'Cocoa Fudge',
    ],
  },
  'pirate-quest-treasure-island': {
    isDark: false,
    appCanvasBg: '#DDD0B5',
    sheetBg: '#FBF4E4',
    sheetHeaderBg: '#F0E3C7',
    cardBg: '#FFFDF7',
    subtleSurfaceBg: '#EDE0C2',
    inputBg: '#FFFDF9',
    borderColor: '#CFB98B',
    strongBorderColor: '#1B5E73',
    inkPrimary: '#2D1D11',
    inkSecondary: '#523824',
    inkMuted: '#7A5E45',
    accent: '#1B5E73',
    accentStrong: '#124657',
    accentContrastText: '#FFFBF0',
    accentSoftBg: '#E3F1F5',
    triggerBg: 'rgba(251, 244, 228, 0.94)',
    triggerBorder: '#C8922A',
    triggerIcon: '#1B5E73',
    spotlightRing: '#C8922A',
    spotlightGlow: 'rgba(200, 146, 42, 0.34)',
    swatchLabels: [
      'Cove Teal',
      'Crimson Sail',
      'Map Sand',
      'Doubloon Gold',
      'Scroll Ivory',
      'Ship Timber',
    ],
  },
  'barnyard-jamboree-sunny-farm': {
    isDark: false,
    appCanvasBg: '#EFE1C4',
    sheetBg: '#FFFBF0',
    sheetHeaderBg: '#F7ECD5',
    cardBg: '#FFFFFF',
    subtleSurfaceBg: '#F4E6C8',
    inputBg: '#FFFDF8',
    borderColor: '#DFC99B',
    strongBorderColor: '#C4382B',
    inkPrimary: '#3D2314',
    inkSecondary: '#643E26',
    inkMuted: '#8B684C',
    accent: '#C4382B',
    accentStrong: '#9E281E',
    accentContrastText: '#FFFDF8',
    accentSoftBg: '#FDE8E5',
    triggerBg: 'rgba(255, 251, 240, 0.94)',
    triggerBorder: '#D99B29',
    triggerIcon: '#C4382B',
    spotlightRing: '#D99B29',
    spotlightGlow: 'rgba(217, 155, 41, 0.34)',
    swatchLabels: [
      'Barn Red',
      'Meadow Green',
      'Golden Hay',
      'Bunting Blue',
      'Parchment',
      'Fence Timber',
    ],
  },
  'sunset-soiree-rooftop-toast': {
    isDark: false,
    appCanvasBg: '#EFE3D8',
    sheetBg: '#FFFBF5',
    sheetHeaderBg: '#F6EAE2',
    cardBg: '#FFFFFF',
    subtleSurfaceBg: '#F7ECE6',
    inputBg: '#FFFDF9',
    borderColor: '#E2C8B6',
    strongBorderColor: '#6B1C43',
    inkPrimary: '#3C1630',
    inkSecondary: '#66344E',
    inkMuted: '#8D6175',
    accent: '#6B1C43',
    accentStrong: '#4F1230',
    accentContrastText: '#FFF9ED',
    accentSoftBg: '#F8E6EE',
    triggerBg: 'rgba(255, 249, 237, 0.94)',
    triggerBorder: '#D5A755',
    triggerIcon: '#6B1C43',
    spotlightRing: '#D5A755',
    spotlightGlow: 'rgba(213, 167, 85, 0.36)',
    swatchLabels: [
      'Sunset Coral',
      'Velvet Plum',
      'Peach Spritz',
      'Shaker Gold',
      'Ivory Menu',
      'Deep Berry',
    ],
  },
  'golden-meadow-ring-toast': {
    isDark: false,
    appCanvasBg: '#EBDCC8',
    sheetBg: '#FCF7EE',
    sheetHeaderBg: '#F3E7D5',
    cardBg: '#FFFFFF',
    subtleSurfaceBg: '#F5EBDC',
    inputBg: '#FFFDF9',
    borderColor: '#DEC8AE',
    strongBorderColor: '#B96448',
    inkPrimary: '#3E271E',
    inkSecondary: '#6A4738',
    inkMuted: '#926F5E',
    accent: '#B96448',
    accentStrong: '#964C34',
    accentContrastText: '#FFFBF4',
    accentSoftBg: '#F9EAE3',
    triggerBg: 'rgba(252, 247, 238, 0.94)',
    triggerBorder: '#C9994A',
    triggerIcon: '#B96448',
    spotlightRing: '#C9994A',
    spotlightGlow: 'rgba(201, 153, 74, 0.34)',
    swatchLabels: [
      'Dusty Rose',
      'Terracotta',
      'Pampas Sand',
      'Ring Gold',
      'Meadow Cream',
      'Eucalyptus',
    ],
  },
  'marquee-premiere-love-story': {
    isDark: true,
    appCanvasBg: '#0E0B09',
    sheetBg: '#17120E',
    sheetHeaderBg: '#110D0A',
    cardBg: '#221A14',
    subtleSurfaceBg: '#1B1510',
    inputBg: '#0E0B08',
    borderColor: 'rgba(245, 193, 86, 0.32)',
    strongBorderColor: '#F5C156',
    inkPrimary: '#FFF7E6',
    inkSecondary: '#E7D5B8',
    inkMuted: '#B8A286',
    accent: '#F5C156',
    accentStrong: '#FFE08F',
    accentContrastText: '#14100C',
    accentSoftBg: 'rgba(245, 193, 86, 0.16)',
    triggerBg: 'rgba(20, 16, 12, 0.92)',
    triggerBorder: 'rgba(245, 193, 86, 0.88)',
    triggerIcon: '#FFE08F',
    spotlightRing: '#F5C156',
    spotlightGlow: 'rgba(245, 193, 86, 0.36)',
    swatchLabels: [
      'Curtain Teal',
      'Velvet Crimson',
      'Stage Dark',
      'Marquee Gold',
      'Spotlight Ivory',
      'Film Bronze',
    ],
  },
  'prism-holo-neon-ring': {
    isDark: true,
    appCanvasBg: '#060718',
    sheetBg: '#0B0C26',
    sheetHeaderBg: '#07081C',
    cardBg: '#121438',
    subtleSurfaceBg: '#0E1030',
    inputBg: '#06071A',
    borderColor: 'rgba(56, 232, 255, 0.3)',
    strongBorderColor: '#38E8FF',
    inkPrimary: '#F0F6FF',
    inkSecondary: '#CCD9F6',
    inkMuted: '#8FA3D2',
    accent: '#38E8FF',
    accentStrong: '#D946EF',
    accentContrastText: '#050616',
    accentSoftBg: 'rgba(56, 232, 255, 0.14)',
    triggerBg: 'rgba(8, 10, 32, 0.92)',
    triggerBorder: 'rgba(56, 232, 255, 0.85)',
    triggerIcon: '#7CE8FF',
    spotlightRing: '#38E8FF',
    spotlightGlow: 'rgba(56, 232, 255, 0.36)',
    swatchLabels: [
      'Holo Cyan',
      'Prism Lily',
      'Obsidian Void',
      'Diamond Ice',
      'Violet Glow',
      'Deep Cosmos',
    ],
  },
  'velvet-unveil-lantern-arch': {
    isDark: false,
    appCanvasBg: '#DFE4EC',
    sheetBg: '#FAF4E8',
    sheetHeaderBg: '#F1E8D8',
    cardBg: '#FFFFFF',
    subtleSurfaceBg: '#F2EADB',
    inputBg: '#FFFDF9',
    borderColor: '#D8C7A8',
    strongBorderColor: '#143154',
    inkPrimary: '#182A44',
    inkSecondary: '#3E516B',
    inkMuted: '#6A7B92',
    accent: '#143154',
    accentStrong: '#0C213B',
    accentContrastText: '#FAF4E8',
    accentSoftBg: '#E7EEF6',
    triggerBg: 'rgba(250, 244, 232, 0.94)',
    triggerBorder: '#C89B48',
    triggerIcon: '#143154',
    spotlightRing: '#C89B48',
    spotlightGlow: 'rgba(200, 155, 72, 0.34)',
    swatchLabels: [
      'Blush Rose',
      'Midnight Velvet',
      'Ivory Silk',
      'Brass Zipper',
      'Lantern Cream',
      'Royal Navy',
    ],
  },
  'forever-express-orient-carriage': {
    isDark: false,
    appCanvasBg: '#E9DFCE',
    sheetBg: '#FAF3E3',
    sheetHeaderBg: '#F1E5CE',
    cardBg: '#FFFDF8',
    subtleSurfaceBg: '#EFE3CC',
    inputBg: '#FFFDF9',
    borderColor: '#D8C3A0',
    strongBorderColor: '#6B1C28',
    inkPrimary: '#2D1614',
    inkSecondary: '#59342F',
    inkMuted: '#835E56',
    accent: '#6B1C28',
    accentStrong: '#4F121B',
    accentContrastText: '#FAF3E3',
    accentSoftBg: '#F7E6E8',
    triggerBg: 'rgba(250, 243, 227, 0.94)',
    triggerBorder: '#C6953E',
    triggerIcon: '#6B1C28',
    spotlightRing: '#C6953E',
    spotlightGlow: 'rgba(198, 149, 62, 0.34)',
    swatchLabels: [
      'Saloon Burgundy',
      'Velvet Claret',
      'Ticket Cream',
      'Station Brass',
      'Ivory Rose',
      'Espresso Wood',
    ],
  },
  'lantern-lotus-floating-sky': {
    isDark: true,
    appCanvasBg: '#0B172C',
    sheetBg: '#101F3A',
    sheetHeaderBg: '#0A1529',
    cardBg: '#16294B',
    subtleSurfaceBg: '#0E1C35',
    inputBg: '#091325',
    borderColor: 'rgba(247, 185, 85, 0.34)',
    strongBorderColor: '#F7B955',
    inkPrimary: '#FAF0DA',
    inkSecondary: '#E7D4B2',
    inkMuted: '#B8A890',
    accent: '#F7B955',
    accentStrong: '#FFCE7A',
    accentContrastText: '#0C1830',
    accentSoftBg: 'rgba(247, 185, 85, 0.16)',
    triggerBg: 'rgba(13, 25, 48, 0.9)',
    triggerBorder: 'rgba(247, 185, 85, 0.85)',
    triggerIcon: '#FFDF9E',
    spotlightRing: '#F7B955',
    spotlightGlow: 'rgba(247, 185, 85, 0.32)',
    swatchLabels: [
      'Midnight Lake',
      'Lotus Rose',
      'Amber Flame',
      'Lantern Gold',
      'Warm Ivory',
      'Deep Indigo',
    ],
  },
  'sahara-solstice-desert-boho': {
    isDark: false,
    appCanvasBg: '#EAD7C4',
    sheetBg: '#FBF5EC',
    sheetHeaderBg: '#F4E8D9',
    cardBg: '#FFFFFF',
    subtleSurfaceBg: '#F1E2D0',
    inputBg: '#FFFDF9',
    borderColor: '#DFC5AA',
    strongBorderColor: '#C66B43',
    inkPrimary: '#4B2F20',
    inkSecondary: '#744A34',
    inkMuted: '#956D56',
    accent: '#B85B35',
    accentStrong: '#964423',
    accentContrastText: '#FFFBF5',
    accentSoftBg: '#F8E6DA',
    triggerBg: 'rgba(251, 245, 236, 0.92)',
    triggerBorder: '#D49A74',
    triggerIcon: '#A14B29',
    spotlightRing: '#C66B43',
    spotlightGlow: 'rgba(198, 107, 67, 0.28)',
    swatchLabels: [
      'Pampas Sand',
      'Terracotta',
      'Sunset Apricot',
      'Desert Gold',
      'Dune Cream',
      'Canyon Clay',
    ],
  },
  'riad-zellige-mosaic-courtyard': {
    isDark: false,
    appCanvasBg: '#E2E9F2',
    sheetBg: '#FBF7F0',
    sheetHeaderBg: '#F2EBE0',
    cardBg: '#FFFFFF',
    subtleSurfaceBg: '#EFE7DA',
    inputBg: '#FFFDF9',
    borderColor: '#D6C8B4',
    strongBorderColor: '#1A4B84',
    inkPrimary: '#173252',
    inkSecondary: '#395575',
    inkMuted: '#637891',
    accent: '#1A4B84',
    accentStrong: '#123866',
    accentContrastText: '#FBF7F0',
    accentSoftBg: '#E6EFF8',
    triggerBg: 'rgba(251, 247, 240, 0.92)',
    triggerBorder: '#D8A23C',
    triggerIcon: '#1A4B84',
    spotlightRing: '#D89E2E',
    spotlightGlow: 'rgba(216, 158, 46, 0.3)',
    swatchLabels: [
      'Majorelle Blue',
      'Bougainvillea',
      'Saffron Tile',
      'Brass Lantern',
      'Riad Plaster',
      'Terracotta',
    ],
  },
  'grand-overture-royal-opera': {
    isDark: true,
    appCanvasBg: '#26080D',
    sheetBg: '#320B12',
    sheetHeaderBg: '#24070C',
    cardBg: '#421019',
    subtleSurfaceBg: '#2B0910',
    inputBg: '#1E0509',
    borderColor: 'rgba(226, 188, 108, 0.36)',
    strongBorderColor: '#E2BC6C',
    inkPrimary: '#FAF2E3',
    inkSecondary: '#E8D5B7',
    inkMuted: '#C2A88A',
    accent: '#E2BC6C',
    accentStrong: '#F3D792',
    accentContrastText: '#26080D',
    accentSoftBg: 'rgba(226, 188, 108, 0.16)',
    triggerBg: 'rgba(42, 8, 15, 0.92)',
    triggerBorder: 'rgba(226, 188, 108, 0.88)',
    triggerIcon: '#F3D792',
    spotlightRing: '#E6C274',
    spotlightGlow: 'rgba(230, 194, 116, 0.32)',
    swatchLabels: [
      'Opera Crimson',
      'Velvet Ruby',
      'Spotlight Silk',
      'Baroque Gold',
      'Playbill Ivory',
      'Stage Noir',
    ],
  },
  'arcana-of-two-celestial-tarot': {
    isDark: true,
    appCanvasBg: '#190B1F',
    sheetBg: '#200E28',
    sheetHeaderBg: '#17091E',
    cardBg: '#291333',
    subtleSurfaceBg: '#1B0C23',
    inputBg: '#15081B',
    borderColor: 'rgba(224, 184, 102, 0.34)',
    strongBorderColor: '#E0B866',
    inkPrimary: '#FAF0DC',
    inkSecondary: '#E5D3B3',
    inkMuted: '#BBA68A',
    accent: '#E0B866',
    accentStrong: '#F0CE84',
    accentContrastText: '#1A0B20',
    accentSoftBg: 'rgba(224, 184, 102, 0.16)',
    triggerBg: 'rgba(28, 12, 35, 0.9)',
    triggerBorder: 'rgba(224, 184, 102, 0.88)',
    triggerIcon: '#F2D28B',
    spotlightRing: '#E8C270',
    spotlightGlow: 'rgba(232, 194, 112, 0.3)',
    swatchLabels: [
      'Plum Velvet',
      'Celestial Gold',
      'Parchment',
      'Candlelight',
      'Rose Petal',
      'Midnight',
    ],
  },
  'lumiere-cinema-premiere-atelier': {
    isDark: false,
    appCanvasBg: '#DCE4E7',
    sheetBg: '#F9F6F2',
    sheetHeaderBg: '#F1ECE6',
    cardBg: '#FFFFFF',
    subtleSurfaceBg: '#EDE8E2',
    inputBg: '#FFFFFF',
    borderColor: '#CFC8BF',
    strongBorderColor: '#8E7968',
    inkPrimary: '#2B3E47',
    inkSecondary: '#4F636C',
    inkMuted: '#73828A',
    accent: '#4A6873',
    accentStrong: '#344F5A',
    accentContrastText: '#FAF6F1',
    accentSoftBg: '#E6EFF2',
    triggerBg: 'rgba(250, 246, 241, 0.92)',
    triggerBorder: '#B9ABA0',
    triggerIcon: '#3D5964',
    spotlightRing: '#5B7B87',
    spotlightGlow: 'rgba(91, 123, 135, 0.25)',
    swatchLabels: [
      'Slate Cinema',
      'Blush Lily',
      'Warm Ivory',
      'Vintage Bronze',
      'Film Silver',
      'Deep Teal',
    ],
  },
  'chateau-gates-estate-manor': {
    isDark: false,
    appCanvasBg: '#E9EDE8',
    sheetBg: '#FAFBF8',
    sheetHeaderBg: '#F2F5F0',
    cardBg: '#FFFFFF',
    subtleSurfaceBg: '#EEF3EC',
    inputBg: '#FFFFFF',
    borderColor: '#D4DFD3',
    strongBorderColor: '#9DB7A4',
    inkPrimary: '#24382E',
    inkSecondary: '#465F52',
    inkMuted: '#687E72',
    accent: '#4E725E',
    accentStrong: '#385746',
    accentContrastText: '#FCFDFB',
    accentSoftBg: '#E7F0E9',
    triggerBg: 'rgba(250, 251, 248, 0.92)',
    triggerBorder: '#A9C0AE',
    triggerIcon: '#3D5F4D',
    spotlightRing: '#5B826D',
    spotlightGlow: 'rgba(91, 130, 109, 0.24)',
    swatchLabels: [
      'Limestone',
      'Celadon Gate',
      'Blush Rose',
      'Antique Brass',
      'Lily Ivory',
      'Château Moss',
    ],
  },
  'harmonia-sonata-music-box': {
    isDark: false,
    appCanvasBg: '#F2E5D8',
    sheetBg: '#FCF7F1',
    sheetHeaderBg: '#F7EDE2',
    cardBg: '#FFFFFF',
    subtleSurfaceBg: '#F4E8DA',
    inputBg: '#FFFDF9',
    borderColor: '#E5CFAF',
    strongBorderColor: '#C9985A',
    inkPrimary: '#472518',
    inkSecondary: '#6F402B',
    inkMuted: '#8D5F49',
    accent: '#B94726',
    accentStrong: '#96351A',
    accentContrastText: '#FFFBF5',
    accentSoftBg: '#FAEAE2',
    triggerBg: 'rgba(253, 248, 241, 0.92)',
    triggerBorder: '#D4A564',
    triggerIcon: '#B94726',
    spotlightRing: '#C85532',
    spotlightGlow: 'rgba(200, 85, 50, 0.24)',
    swatchLabels: [
      'Silk Ribbon',
      'Crimson Lily',
      'Warm Peach',
      'Harp Gold',
      'Porcelain',
      'Amber Velvet',
    ],
  },
  'azure-horizon-riviera-bloom': {
    isDark: false,
    appCanvasBg: '#E3EDF5',
    sheetBg: '#F8FBFD',
    sheetHeaderBg: '#EFF5FA',
    cardBg: '#FFFFFF',
    subtleSurfaceBg: '#E8F1F8',
    inputBg: '#FFFFFF',
    borderColor: '#C8DBEC',
    strongBorderColor: '#8FB2D4',
    inkPrimary: '#1A3452',
    inkSecondary: '#3C5978',
    inkMuted: '#607B96',
    accent: '#3B6EA5',
    accentStrong: '#285485',
    accentContrastText: '#F8FBFE',
    accentSoftBg: '#E4EFF9',
    triggerBg: 'rgba(248, 251, 253, 0.92)',
    triggerBorder: '#9BBBD8',
    triggerIcon: '#2E5E91',
    spotlightRing: '#4982BC',
    spotlightGlow: 'rgba(73, 130, 188, 0.24)',
    swatchLabels: [
      'Hydrangea Blue',
      'Olive Leaf',
      'Cloud Silk',
      'Coastal Sand',
      'Marble Ivory',
      'Riviera Navy',
    ],
  },
  'aqua-bloom-watercolour-atelier': {
    isDark: false,
    appCanvasBg: '#DFEEED',
    sheetBg: '#F6FBFA',
    sheetHeaderBg: '#ECF6F5',
    cardBg: '#FFFFFF',
    subtleSurfaceBg: '#E5F2F1',
    inputBg: '#FFFFFF',
    borderColor: '#BBDAD9',
    strongBorderColor: '#6EB5B4',
    inkPrimary: '#163C40',
    inkSecondary: '#395E62',
    inkMuted: '#587E81',
    accent: '#2C7274',
    accentStrong: '#1C5658',
    accentContrastText: '#FAFDFC',
    accentSoftBg: '#E2F3F2',
    triggerBg: 'rgba(248, 252, 251, 0.9)',
    triggerBorder: '#A8D1D0',
    triggerIcon: '#2C7274',
    spotlightRing: '#4F9697',
    spotlightGlow: 'rgba(79, 150, 151, 0.25)',
    swatchLabels: [
      'Seafoam Aqua',
      'Coral Lotus',
      'Blush Petal',
      'Celadon',
      'Porcelain Dew',
      'Lagoon Teal',
    ],
  },
  'velvet-solitaire-diamond-atelier': {
    isDark: false,
    appCanvasBg: '#E9EEF5',
    sheetBg: '#FAFBFD',
    sheetHeaderBg: '#F2F5FA',
    cardBg: '#FFFFFF',
    subtleSurfaceBg: '#ECEFF6',
    inputBg: '#FFFFFF',
    borderColor: '#D2DAE7',
    strongBorderColor: '#B4919F',
    inkPrimary: '#2F2631',
    inkSecondary: '#584452',
    inkMuted: '#786674',
    accent: '#7F4F60',
    accentStrong: '#643B4A',
    accentContrastText: '#FCFBFD',
    accentSoftBg: '#F4EAEF',
    triggerBg: 'rgba(250, 251, 253, 0.9)',
    triggerBorder: '#C7D2E3',
    triggerIcon: '#7F4F60',
    spotlightRing: '#9E6B7B',
    spotlightGlow: 'rgba(158, 107, 123, 0.25)',
    swatchLabels: [
      'Rose Velvet',
      'Plum Velvet',
      'Glacier Silk',
      'Platinum',
      'Pearl Ivory',
      'Riviera Blue',
    ],
  },
  'dove-dispatch-marble-atelier': {
    isDark: false,
    appCanvasBg: '#EFE8DA',
    sheetBg: '#FDFBF5',
    sheetHeaderBg: '#F6F1E5',
    cardBg: '#FFFFFF',
    subtleSurfaceBg: '#EFE9DB',
    inputBg: '#FFFDF8',
    borderColor: '#DCD0B8',
    strongBorderColor: '#C4A25D',
    inkPrimary: '#304330',
    inkSecondary: '#4E624D',
    inkMuted: '#707B6B',
    accent: '#3F5D41',
    accentStrong: '#2E4730',
    accentContrastText: '#FFFDF8',
    accentSoftBg: '#EAF0E8',
    triggerBg: 'rgba(255, 253, 248, 0.9)',
    triggerBorder: '#C9A865',
    triggerIcon: '#4A6648',
    spotlightRing: '#C4963F',
    spotlightGlow: 'rgba(196, 150, 63, 0.25)',
    swatchLabels: [
      'Carrara Ivory',
      'Olive Laurel',
      'Sunset Apricot',
      'Beeswax Gold',
      'Warm Marble',
      'Coastal Cypress',
    ],
  },
  'lilac-lumiere-instant-keepsake': {
    isDark: false,
    appCanvasBg: '#EFEAF5',
    sheetBg: '#FCF9FE',
    sheetHeaderBg: '#F4EFFA',
    cardBg: '#FFFFFF',
    subtleSurfaceBg: '#EFE8F7',
    inputBg: '#FFFFFF',
    borderColor: '#D8CBEB',
    strongBorderColor: '#9E8EC4',
    inkPrimary: '#3C2D54',
    inkSecondary: '#5D4B78',
    inkMuted: '#7C6B94',
    accent: '#6F5B9B',
    accentStrong: '#56437F',
    accentContrastText: '#FDFBFE',
    accentSoftBg: '#F0EAF9',
    triggerBg: 'rgba(253, 251, 254, 0.9)',
    triggerBorder: '#C6B7E0',
    triggerIcon: '#7D6BA8',
    spotlightRing: '#8B7BB8',
    spotlightGlow: 'rgba(139, 123, 184, 0.25)',
    swatchLabels: [
      'Wisteria Silk',
      'Eucalyptus Sage',
      'Lavender Mist',
      'Periwinkle',
      'Pearl Paper',
      'Plum Ink',
    ],
  },
  'emerald-iris-imperial-atelier': {
    isDark: true,
    appCanvasBg: '#0E2E21',
    sheetBg: '#102F22',
    sheetHeaderBg: '#0C251B',
    cardBg: '#153B2B',
    subtleSurfaceBg: '#0D271C',
    inputBg: '#0B2319',
    borderColor: 'rgba(214, 176, 91, 0.34)',
    strongBorderColor: '#D6B05B',
    inkPrimary: '#F7EED8',
    inkSecondary: '#D8CDB3',
    inkMuted: '#B2A88F',
    accent: '#D6B05B',
    accentStrong: '#E4C476',
    accentContrastText: '#0E291D',
    accentSoftBg: 'rgba(214, 176, 91, 0.16)',
    triggerBg: 'rgba(15, 53, 38, 0.9)',
    triggerBorder: 'rgba(214, 176, 91, 0.9)',
    triggerIcon: '#F5DFA0',
    spotlightRing: '#E4C476',
    spotlightGlow: 'rgba(228, 196, 118, 0.28)',
    swatchLabels: [
      'Emerald Velvet',
      'Tuscan Cypress',
      'Porcelain Silk',
      '24k Gold',
      'Gilded Glow',
      'Deep Forest',
    ],
  },
  'gilded-keepsake-secret-folio': {
    isDark: false,
    appCanvasBg: '#EAE0D2',
    sheetBg: '#FBF7EF',
    sheetHeaderBg: '#F3EBDD',
    cardBg: '#FFFFFF',
    subtleSurfaceBg: '#F0E6D6',
    inputBg: '#FFFDF9',
    borderColor: '#DFD0B7',
    strongBorderColor: '#B8934A',
    inkPrimary: '#4A392B',
    inkSecondary: '#6B5542',
    inkMuted: '#88725E',
    accent: '#9E7834',
    accentStrong: '#7E5E24',
    accentContrastText: '#FFFBF3',
    accentSoftBg: '#F4EAD6',
    triggerBg: 'rgba(251, 247, 239, 0.9)',
    triggerBorder: 'rgba(201, 166, 96, 0.9)',
    triggerIcon: '#9E7834',
    spotlightRing: '#B8934A',
    spotlightGlow: 'rgba(184, 147, 74, 0.26)',
    swatchLabels: [
      'Linen',
      'Gardenia Sage',
      'Champagne',
      'Antique Gold',
      'Alabaster',
      'Espresso',
    ],
  },
  'petal-atelier-origami-bloom': {
    isDark: false,
    appCanvasBg: '#E6D3C9',
    sheetBg: '#FAF5EE',
    sheetHeaderBg: '#F4EAE0',
    cardBg: '#FCF9F4',
    subtleSurfaceBg: '#EFE4D8',
    inputBg: '#FFFFFF',
    borderColor: '#DFCBB9',
    strongBorderColor: '#C7A56B',
    inkPrimary: '#6B5147',
    inkSecondary: '#7E6157',
    inkMuted: '#967A70',
    accent: '#8C4F50',
    accentStrong: '#733D3E',
    accentContrastText: '#FAF5EE',
    accentSoftBg: '#F3E5E3',
    triggerBg: 'rgba(246, 238, 229, 0.9)',
    triggerBorder: 'rgba(199, 165, 107, 0.85)',
    triggerIcon: '#8C4F50',
    spotlightRing: '#C7A56B',
    spotlightGlow: 'rgba(199, 165, 107, 0.28)',
    swatchLabels: [
      'Blush',
      'Dusty Rose',
      'Peach',
      'Gold',
      'Ivory',
      'Deep Rose',
    ],
  },
};

function hexLuminance(hex: string): number {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return 0.9;
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  return 0.299 * r + 0.587 * g + 0.114 * b;
}

/**
 * Resolves the UI theme for ANY template — using curated tokens for known
 * templates and automatic palette-based derivation for any future template
 * so future additions automatically match the invitation design.
 */
export function getTemplateUiTheme(
  templateOrId: InvitationTemplateDefinition | string,
): TemplateUiTheme {
  const id = typeof templateOrId === 'string' ? templateOrId : templateOrId.id;
  if (CURATED_THEMES[id]) {
    return CURATED_THEMES[id];
  }
  if (typeof templateOrId === 'string') {
    return CURATED_THEMES['petal-atelier-origami-bloom'];
  }

  const p = templateOrId.palette;
  const isDark = hexLuminance(p.ivory) < 0.35;
  return {
    isDark,
    appCanvasBg: p.primaryBlush,
    sheetBg: isDark ? p.warmCocoa : p.ivory,
    sheetHeaderBg: isDark ? p.warmCocoa : p.peach,
    cardBg: isDark ? '#1A2421' : '#FFFFFF',
    subtleSurfaceBg: isDark ? 'rgba(255,255,255,0.08)' : p.peach,
    inputBg: isDark ? 'rgba(0,0,0,0.22)' : '#FFFFFF',
    borderColor: isDark ? 'rgba(255,255,255,0.18)' : p.champagneGold,
    strongBorderColor: p.champagneGold,
    inkPrimary: isDark ? '#FAF8F4' : p.warmCocoa,
    inkSecondary: isDark ? '#DDD6CB' : p.warmCocoa,
    inkMuted: isDark ? '#B7AEA0' : p.dustyRose,
    accent: p.deepRose,
    accentStrong: p.deepRose,
    accentContrastText: '#FFFFFF',
    accentSoftBg: isDark ? 'rgba(255,255,255,0.1)' : p.peach,
    triggerBg: isDark ? 'rgba(20, 26, 24, 0.9)' : 'rgba(255, 253, 250, 0.92)',
    triggerBorder: p.champagneGold,
    triggerIcon: p.deepRose,
    spotlightRing: p.champagneGold,
    spotlightGlow: 'rgba(184, 147, 74, 0.25)',
    swatchLabels: ['Primary', 'Secondary', 'Soft Tint', 'Accent', 'Canvas', 'Ink'],
  };
}

export function getTemplatePaletteSwatches(
  template: InvitationTemplateDefinition,
): Array<{ label: string; hex: string }> {
  const theme = getTemplateUiTheme(template);
  const p = template.palette;
  const hexes = [
    p.primaryBlush,
    p.dustyRose,
    p.peach,
    p.champagneGold,
    p.ivory,
    p.deepRose,
  ];
  return theme.swatchLabels.map((label, idx) => ({
    label,
    hex: hexes[idx] ?? p.ivory,
  }));
}

export const EDIT_SECTION_LABELS: Record<EditSectionId, string> = {
  cover: 'Invitation Cover',
  countdown: 'Families & Countdown',
  story: 'Our Love Story',
  welcome: 'Welcome Celebration',
  timeline: 'Wedding Schedule',
  attire: 'Dress Code',
  stay: 'Travel & Stay',
  gift: 'Wedding Gift',
  rsvp: 'RSVP & Guest Menu',
};

export const BIRTHDAY_EDIT_SECTION_LABELS: Record<EditSectionId, string> = {
  cover: 'Birthday Cover',
  countdown: 'Countdown & Hosts',
  story: 'Birthday Highlights',
  welcome: 'Pre-Party Welcome',
  timeline: 'Party Schedule',
  attire: 'Party Dress Code',
  stay: 'Venue & Directions',
  gift: 'Wish List & Gifts',
  rsvp: 'Party RSVP & Menu',
};

export const ANNIVERSARY_EDIT_SECTION_LABELS: Record<EditSectionId, string> = {
  cover: 'Anniversary Cover',
  countdown: 'Milestone Countdown',
  story: 'Our Years Together',
  welcome: 'Evening Toast',
  timeline: 'Anniversary Schedule',
  attire: 'Evening Dress Code',
  stay: 'Venue & Stay',
  gift: 'Anniversary Keepsake',
  rsvp: 'Anniversary RSVP & Menu',
};

export const GRADUATION_EDIT_SECTION_LABELS: Record<EditSectionId, string> = {
  cover: 'Commencement Cover',
  countdown: 'Graduation Countdown',
  story: 'Academic Milestones',
  welcome: 'Honors Reception',
  timeline: 'Ceremony Schedule',
  attire: 'Regalia & Attire',
  stay: 'Campus & Stay',
  gift: 'Future Fund & Wishes',
  rsvp: 'Graduation RSVP & Menu',
};

export const ENGAGEMENT_EDIT_SECTION_LABELS: Record<EditSectionId, string> = {
  cover: 'Engagement Cover',
  countdown: 'Celebration Countdown',
  story: 'Our Proposal Story',
  welcome: 'Champagne Welcome',
  timeline: 'Engagement Schedule',
  attire: 'Evening Dress Code',
  stay: 'Venue & Travel',
  gift: 'Keepsake & Wishes',
  rsvp: 'Engagement RSVP & Menu',
};

export function getEditSectionLabel(
  section: EditSectionId,
  category?: InvitationCategory,
): string {
  if (category === 'birthday') return BIRTHDAY_EDIT_SECTION_LABELS[section];
  if (category === 'engagement') return ENGAGEMENT_EDIT_SECTION_LABELS[section];
  if (category === 'anniversary') return ANNIVERSARY_EDIT_SECTION_LABELS[section];
  if (category === 'graduation') return GRADUATION_EDIT_SECTION_LABELS[section];
  return EDIT_SECTION_LABELS[section];
}

export interface FocusSectionOptions {
  fieldLabel?: string;
  matchText?: string;
  isEditPulse?: boolean;
  category?: InvitationCategory;
}

const SECTION_FALLBACK_SELECTORS: Record<EditSectionId, string[]> = {
  cover: ['[data-edit-section="cover"]'],
  countdown: [
    '[data-edit-section="countdown"]',
    '#lantern-countdown',
    '#sahara-countdown',
    '#riad-countdown',
    '#overture-countdown',
    '#arcana-countdown',
    '#lumiere-countdown',
    '#chateau-countdown',
    '#harmonia-countdown',
    '#azure-countdown',
    '#aqua-countdown',
    '#solitaire-countdown',
    '#chapter-countdown',
  ],
  story: [
    '[data-edit-section="story"]',
    '#lantern-story',
    '#sahara-story',
    '#riad-story',
    '#overture-story',
    '#arcana-story',
    '#lumiere-story',
    '#chateau-story',
    '#harmonia-story',
    '#azure-story',
    '#aqua-story',
    '#solitaire-story',
    '#chapter-story',
  ],
  welcome: [
    '[data-edit-section="welcome"]',
    '#lantern-welcome',
    '#sahara-welcome',
    '#riad-welcome',
    '#overture-welcome',
    '#arcana-welcome',
    '#lumiere-welcome',
    '#chateau-welcome',
    '#harmonia-welcome',
    '#azure-welcome',
    '#aqua-welcome',
    '#solitaire-welcome',
    '#chapter-welcome',
    '#chapter-celebrations',
  ],
  timeline: [
    '[data-edit-section="timeline"]',
    '#lantern-timeline',
    '#sahara-timeline',
    '#riad-timeline',
    '#overture-timeline',
    '#arcana-timeline',
    '#lumiere-timeline',
    '#chateau-timeline',
    '#harmonia-timeline',
    '#azure-timeline',
    '#aqua-timeline',
    '#solitaire-timeline',
    '#chapter-timeline',
    '#chapter-celebrations',
  ],
  attire: [
    '[data-edit-section="attire"]',
    '#lantern-attire',
    '#sahara-attire',
    '#riad-attire',
    '#overture-attire',
    '#arcana-attire',
    '#lumiere-attire',
    '#chateau-attire',
    '#harmonia-attire',
    '#azure-attire',
    '#aqua-attire',
    '#solitaire-attire',
    '#chapter-attire',
    '#chapter-dresscode',
    '#chapter-dress-code',
  ],
  stay: [
    '[data-edit-section="stay"]',
    '#lantern-stay',
    '#sahara-stay',
    '#riad-stay',
    '#overture-stay',
    '#arcana-stay',
    '#lumiere-stay',
    '#chateau-stay',
    '#harmonia-stay',
    '#azure-stay',
    '#aqua-stay',
    '#solitaire-stay',
    '#chapter-stay',
  ],
  gift: [
    '[data-edit-section="gift"]',
    '#lantern-gift',
    '#sahara-gift',
    '#riad-gift',
    '#overture-gift',
    '#arcana-gift',
    '#lumiere-gift',
    '#chateau-gift',
    '#harmonia-gift',
    '#azure-gift',
    '#aqua-gift',
    '#solitaire-gift',
    '#chapter-gift',
  ],
  rsvp: [
    '[data-edit-section="rsvp"]',
    '#lantern-rsvp',
    '#sahara-rsvp',
    '#riad-rsvp',
    '#overture-rsvp',
    '#arcana-rsvp',
    '#lumiere-rsvp',
    '#chateau-rsvp',
    '#harmonia-rsvp',
    '#azure-rsvp',
    '#aqua-rsvp',
    '#solitaire-rsvp',
    '#chapter-rsvp',
  ],
};

function findMatchingChildElement(
  container: HTMLElement,
  rawNeedle?: string,
): HTMLElement | null {
  const trimmed = rawNeedle?.trim();
  if (!trimmed || trimmed.length < 2) return null;

  const normalized = trimmed.replace(/\s+/g, ' ').toLowerCase();
  const shortNeedle =
    normalized.length > 26 ? normalized.slice(0, 26) : normalized;

  const candidates = container.querySelectorAll<HTMLElement>(
    'h1, h2, h3, h4, p, a, span, li, label, button',
  );

  let bestMatch: HTMLElement | null = null;
  let bestLength = Number.POSITIVE_INFINITY;

  for (const el of candidates) {
    if (el.offsetParent === null) continue;
    const text = (el.textContent ?? '').replace(/\s+/g, ' ').trim().toLowerCase();
    if (!text) continue;
    if (text.includes(shortNeedle) && text.length < bestLength) {
      bestMatch = el;
      bestLength = text.length;
      if (text === normalized) break;
    }
  }

  return bestMatch;
}

/**
 * Smoothly scrolls the active invitation preview container directly to the
 * exact section (and specific edited text/card when available) and applies a
 * crisp, template-colored spotlight + micro-flash so users always see live
 * where their edit landed.
 */
export function focusSectionInPreview(
  previewRoot: HTMLElement | null,
  section: EditSectionId,
  theme: TemplateUiTheme,
  options?: FocusSectionOptions,
): void {
  if (!previewRoot) return;

  // Clear prior spotlight & field-flash rings
  previewRoot
    .querySelectorAll<HTMLElement>('.live-edit-spotlight')
    .forEach((el) => {
      el.classList.remove('live-edit-spotlight', 'live-edit-spotlight-pulse');
      el.removeAttribute('data-editing-label');
    });
  previewRoot
    .querySelectorAll<HTMLElement>('.live-edit-field-flash')
    .forEach((el) => el.classList.remove('live-edit-field-flash'));

  const scrollEl =
    previewRoot.querySelector<HTMLElement>('[data-invitation-scroll]') ??
    Array.from(previewRoot.querySelectorAll<HTMLElement>('div')).find((el) => {
      const style = window.getComputedStyle(el);
      return (
        (style.overflowY === 'auto' || style.overflowY === 'scroll') &&
        el.scrollHeight > el.clientHeight + 20
      );
    });

  let target: HTMLElement | null = null;

  if (section === 'cover') {
    target =
      previewRoot.querySelector<HTMLElement>('[data-edit-section="cover"]') ??
      previewRoot.querySelector<HTMLElement>('article[aria-label*="Cover"]');
  } else {
    const selectors = SECTION_FALLBACK_SELECTORS[section] ?? [];
    for (const selector of selectors) {
      const found = previewRoot.querySelector<HTMLElement>(selector);
      if (found) {
        target = found;
        break;
      }
    }
  }

  if (!target) {
    if (section === 'cover' && scrollEl) {
      scrollEl.scrollTo({ top: 0, behavior: 'smooth' });
    }
    return;
  }

  const labelText =
    options?.fieldLabel ?? getEditSectionLabel(section, options?.category);

  target.style.setProperty('--spotlight-ring', theme.spotlightRing);
  target.style.setProperty('--spotlight-glow', theme.spotlightGlow);
  target.style.setProperty('--spotlight-bg', theme.accent);
  target.style.setProperty('--spotlight-ink', theme.accentContrastText);
  target.setAttribute(
    'data-editing-label',
    options?.isEditPulse ? `Updated · ${labelText}` : `Editing · ${labelText}`,
  );
  target.classList.add('live-edit-spotlight');

  // Force animation restart cleanly on edit pulses
  if (options?.isEditPulse) {
    void target.offsetWidth;
    target.classList.add('live-edit-spotlight-pulse');
  }

  // Locate exact edited text/card inside the section when user edits a field
  const matchedChild = findMatchingChildElement(target, options?.matchText);
  if (matchedChild && matchedChild !== target) {
    matchedChild.style.setProperty('--spotlight-ring', theme.spotlightRing);
    matchedChild.style.setProperty('--spotlight-glow', theme.spotlightGlow);
    void matchedChild.offsetWidth;
    matchedChild.classList.add('live-edit-field-flash');
  }

  if (scrollEl) {
    if (section === 'cover') {
      scrollEl.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const focusNode = matchedChild ?? target;
    const containerRect = scrollEl.getBoundingClientRect();
    const focusRect = focusNode.getBoundingClientRect();

    // Center the edited item/section comfortably inside the visible preview pane
    const viewportHeight = scrollEl.clientHeight;
    const idealPadding = Math.max(20, Math.min(56, viewportHeight * 0.16));
    const centeredOffset =
      focusRect.height < viewportHeight * 0.65
        ? Math.max(16, (viewportHeight - focusRect.height) / 2)
        : idealPadding;

    const desiredScrollTop =
      focusRect.top - containerRect.top + scrollEl.scrollTop - centeredOffset;

    const clampedTop = Math.max(
      0,
      Math.min(desiredScrollTop, scrollEl.scrollHeight - scrollEl.clientHeight),
    );

    // Only scroll if target isn't already comfortably in view
    const currentlyVisibleTop = focusRect.top - containerRect.top;
    const currentlyVisibleBottom = focusRect.bottom - containerRect.top;
    const isComfortablyVisible =
      currentlyVisibleTop >= 12 &&
      currentlyVisibleBottom <= viewportHeight - 36;

    if (!isComfortablyVisible || Math.abs(scrollEl.scrollTop - clampedTop) > 48) {
      scrollEl.scrollTo({
        top: clampedTop,
        behavior: 'smooth',
      });
    }
  } else {
    (matchedChild ?? target).scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    });
  }
}
