export type CloudMoodId = 'dawn' | 'mist' | 'twilight';

export interface CloudMoodPalette {
  id: CloudMoodId;
  label: string;
  /** Subtle CSS wash layered cleanly over the stationary native photograph */
  photoOverlayCss: string;
  cloudLight: string;
  cloudShadow: string;
  sunGlow: string;
  cloudWarmth: number;
}

export const CLOUD_MOODS: readonly CloudMoodPalette[] = [
  {
    id: 'dawn',
    label: 'Natural Dawn',
    photoOverlayCss: 'transparent',
    cloudLight: '#fff4e6',
    cloudShadow: '#58748c',
    sunGlow: '#ffcf86',
    cloudWarmth: 0.92,
  },
  {
    id: 'mist',
    label: 'Blue Mist',
    photoOverlayCss: 'rgba(14, 52, 70, 0.28)',
    cloudLight: '#eaf6f9',
    cloudShadow: '#2f5368',
    sunGlow: '#a6e4ec',
    cloudWarmth: 0.2,
  },
  {
    id: 'twilight',
    label: 'Twilight Gold',
    photoOverlayCss: 'rgba(14, 18, 38, 0.36)',
    cloudLight: '#f2cfb0',
    cloudShadow: '#26344b',
    sunGlow: '#f5a264',
    cloudWarmth: 1.0,
  },
] as const;

export function getCloudMood(id: CloudMoodId): CloudMoodPalette {
  return CLOUD_MOODS.find((m) => m.id === id) ?? CLOUD_MOODS[0];
}

export const PARASNATH_HERO_PHOTO =
  '/assets/aistudio/Misty_Sunrise_Temple_Ridge_d1e859e4.png';

/** Exact native aspect ratio (1672 x 941 ≈ 16:9) so cloud mask & temple cutout stay locked */
export const PARASNATH_PHOTO_ASPECT = 1672 / 941;

/** Glowing golden sunrise disk on the far upper-left horizon of the photo */
export const PARASNATH_SUN_UV: [number, number] = [0.036, 0.835];

/** Low-to-medium clouds drifting naturally with clearly visible mountain breeze */
export const PARASNATH_FIXED_CLOUD_DENSITY = 0.72;
export const PARASNATH_FIXED_WIND_SPEED = 0.62;
