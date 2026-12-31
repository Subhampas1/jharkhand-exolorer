export type PlaceThemeId =
  | 'waterfall'
  | 'hill'
  | 'lake'
  | 'wildlife'
  | 'temple'
  | 'heritage'
  | 'royal'
  | 'prehistoric';

export type PlaceCollectionGroup =
  | 'waterfalls-valleys'
  | 'hills-peaks'
  | 'dams-lakes-parks'
  | 'wildlife-forests'
  | 'temples-pilgrimage'
  | 'historical-archaeological';

export interface PlaceCollectionMeta {
  id: PlaceCollectionGroup;
  label: string;
  shortLabel: string;
  description: string;
  defaultTheme: PlaceThemeId;
}

export const PLACE_COLLECTIONS: readonly PlaceCollectionMeta[] = [
  {
    id: 'waterfalls-valleys',
    label: 'Waterfalls & Valleys',
    shortLabel: 'Waterfalls',
    description: 'Granite gorges, hanging valleys, and monsoon cascades across the Chotanagpur escarpment.',
    defaultTheme: 'waterfall',
  },
  {
    id: 'hills-peaks',
    label: 'Hill Stations, Peaks & Viewpoints',
    shortLabel: 'Hills & Peaks',
    description: 'Cloud-draped summits, dawn ridges, and quiet plateau lookouts.',
    defaultTheme: 'hill',
  },
  {
    id: 'dams-lakes-parks',
    label: 'Dams, Lakes & Parks',
    shortLabel: 'Lakes & Parks',
    description: 'Historic reservoirs, river-valley dams, botanical retreats, and reflective urban lakes.',
    defaultTheme: 'lake',
  },
  {
    id: 'wildlife-forests',
    label: 'Wildlife Sanctuaries & Forests',
    shortLabel: 'Wildlife',
    description: 'Sal canopies, tiger reserves, wetlands, and protected biodiversity corridors.',
    defaultTheme: 'wildlife',
  },
  {
    id: 'temples-pilgrimage',
    label: 'Temples & Pilgrimage Centers',
    shortLabel: 'Temples',
    description: 'Sacred Jyotirlingas, Shakti Peeths, Jain peaks, and ancestral pilgrimage shrines.',
    defaultTheme: 'temple',
  },
  {
    id: 'historical-archaeological',
    label: 'Historical, Cultural & Archaeological Sites',
    shortLabel: 'History & Culture',
    description: 'Terracotta shrines, royal forts, living megaliths, prehistoric rock art, and tribal archives.',
    defaultTheme: 'heritage',
  },
] as const;

export interface PlaceThemeConfig {
  id: PlaceThemeId;
  moodLabel: string;
  accentHex: string;
  accentSoftHex: string;
  heroGlowCss: string;
  scrimGradientCss: string;
  borderTintCss: string;
  effectDescription: string;
}

export const PLACE_THEMES: Record<PlaceThemeId, PlaceThemeConfig> = {
  waterfall: {
    id: 'waterfall',
    moodLabel: 'Cascade & Canyon Mist',
    accentHex: '#9adbe6',
    accentSoftHex: '#d5f2f7',
    heroGlowCss:
      'radial-gradient(ellipse 68% 58% at 24% 26%, rgba(142, 218, 232, 0.24), transparent 66%), radial-gradient(ellipse 55% 45% at 78% 72%, rgba(92, 168, 164, 0.20), transparent 65%)',
    scrimGradientCss:
      'linear-gradient(180deg, rgba(24, 52, 70, 0.30) 0%, rgba(26, 56, 76, 0.14) 38%, rgba(32, 62, 84, 0.72) 78%, rgba(35, 65, 87, 1) 100%)',
    borderTintCss: 'rgba(154, 219, 230, 0.30)',
    effectDescription: 'Drifting canyon mist ribbons & rising spray',
  },
  hill: {
    id: 'hill',
    moodLabel: 'Ridge Dawn & Cloud Sea',
    accentHex: '#f0cfa0',
    accentSoftHex: '#faead0',
    heroGlowCss:
      'radial-gradient(ellipse 70% 54% at 18% 22%, rgba(246, 208, 144, 0.26), transparent 64%), radial-gradient(ellipse 65% 50% at 84% 68%, rgba(164, 198, 222, 0.24), transparent 66%)',
    scrimGradientCss:
      'linear-gradient(180deg, rgba(26, 50, 68, 0.26) 0%, rgba(28, 56, 76, 0.12) 38%, rgba(34, 62, 84, 0.70) 78%, rgba(35, 65, 87, 1) 100%)',
    borderTintCss: 'rgba(240, 207, 160, 0.32)',
    effectDescription: 'Warm sunrise shafts & alpine clouds',
  },
  lake: {
    id: 'lake',
    moodLabel: 'Blue-Hour Reflection',
    accentHex: '#b2d6ed',
    accentSoftHex: '#e1f0fa',
    heroGlowCss:
      'radial-gradient(ellipse 72% 48% at 74% 24%, rgba(242, 204, 148, 0.20), transparent 62%), radial-gradient(ellipse 80% 48% at 32% 82%, rgba(108, 166, 204, 0.28), transparent 68%)',
    scrimGradientCss:
      'linear-gradient(180deg, rgba(22, 48, 68, 0.28) 0%, rgba(24, 54, 76, 0.14) 40%, rgba(32, 60, 82, 0.74) 80%, rgba(35, 65, 87, 1) 100%)',
    borderTintCss: 'rgba(178, 214, 237, 0.30)',
    effectDescription: 'Horizon water shimmer & skimming mist',
  },
  wildlife: {
    id: 'wildlife',
    moodLabel: 'Sal Canopy & Sunbeams',
    accentHex: '#b2d8aa',
    accentSoftHex: '#dff0da',
    heroGlowCss:
      'radial-gradient(ellipse 64% 58% at 38% 18%, rgba(240, 212, 142, 0.20), transparent 60%), radial-gradient(ellipse 68% 54% at 68% 76%, rgba(82, 144, 108, 0.26), transparent 66%)',
    scrimGradientCss:
      'linear-gradient(180deg, rgba(22, 48, 56, 0.30) 0%, rgba(24, 52, 64, 0.16) 38%, rgba(32, 60, 80, 0.76) 78%, rgba(35, 65, 87, 1) 100%)',
    borderTintCss: 'rgba(178, 216, 170, 0.30)',
    effectDescription: 'Slanted forest sunbeams & drifting fireflies',
  },
  temple: {
    id: 'temple',
    moodLabel: 'Sacred Lamp & Incense',
    accentHex: '#f5c787',
    accentSoftHex: '#fce8c8',
    heroGlowCss:
      'radial-gradient(ellipse 66% 52% at 66% 24%, rgba(248, 198, 118, 0.26), transparent 64%), radial-gradient(ellipse 58% 48% at 24% 78%, rgba(206, 142, 82, 0.20), transparent 66%)',
    scrimGradientCss:
      'linear-gradient(180deg, rgba(32, 48, 66, 0.28) 0%, rgba(34, 52, 70, 0.14) 36%, rgba(34, 62, 84, 0.76) 78%, rgba(35, 65, 87, 1) 100%)',
    borderTintCss: 'rgba(245, 199, 135, 0.34)',
    effectDescription: 'Rising diya embers & warm incense haze',
  },
  heritage: {
    id: 'heritage',
    moodLabel: 'Terracotta & Archival Gold',
    accentHex: '#e8b688',
    accentSoftHex: '#f8dec4',
    heroGlowCss:
      'radial-gradient(ellipse 68% 54% at 22% 24%, rgba(232, 166, 112, 0.26), transparent 64%), radial-gradient(ellipse 56% 48% at 80% 72%, rgba(164, 108, 76, 0.20), transparent 66%)',
    scrimGradientCss:
      'linear-gradient(180deg, rgba(34, 48, 64, 0.28) 0%, rgba(34, 50, 68, 0.16) 38%, rgba(34, 62, 84, 0.78) 80%, rgba(35, 65, 87, 1) 100%)',
    borderTintCss: 'rgba(232, 182, 136, 0.32)',
    effectDescription: 'Warm sandstone dust & archival dusk glow',
  },
  royal: {
    id: 'royal',
    moodLabel: 'Citadel & Amber Dusk',
    accentHex: '#ebc082',
    accentSoftHex: '#f9e6c8',
    heroGlowCss:
      'radial-gradient(ellipse 68% 56% at 18% 28%, rgba(234, 180, 102, 0.26), transparent 62%), radial-gradient(ellipse 62% 52% at 80% 66%, rgba(128, 92, 68, 0.22), transparent 66%)',
    scrimGradientCss:
      'linear-gradient(180deg, rgba(32, 48, 64, 0.32) 0%, rgba(32, 50, 68, 0.16) 38%, rgba(34, 62, 84, 0.78) 80%, rgba(35, 65, 87, 1) 100%)',
    borderTintCss: 'rgba(235, 192, 130, 0.34)',
    effectDescription: 'Citadel torchlight haze & amber embers',
  },
  prehistoric: {
    id: 'prehistoric',
    moodLabel: 'Ochre Stone & Antiquity',
    accentHex: '#e3ac80',
    accentSoftHex: '#f6d8be',
    heroGlowCss:
      'radial-gradient(ellipse 64% 52% at 30% 42%, rgba(222, 140, 88, 0.26), transparent 62%), radial-gradient(ellipse 62% 52% at 78% 72%, rgba(112, 82, 64, 0.24), transparent 66%)',
    scrimGradientCss:
      'linear-gradient(180deg, rgba(32, 48, 64, 0.32) 0%, rgba(32, 50, 68, 0.18) 38%, rgba(34, 62, 84, 0.80) 80%, rgba(35, 65, 87, 1) 100%)',
    borderTintCss: 'rgba(227, 172, 128, 0.32)',
    effectDescription: 'Warm ochre cave light & fine mineral dust',
  },
};

export interface PlaceFact {
  label: string;
  value: string;
}

export interface PlaceDossier {
  group: PlaceCollectionGroup;
  theme: PlaceThemeId;
  era: string;
  tagline: string;
  famousFor: string;
  history: string;
  highlights: readonly string[];
  facts: readonly PlaceFact[];
  bestTime: string;
}
