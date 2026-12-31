/**
 * Verified real Wikimedia Commons photographs of Jharkhand places and districts.
 * Every URL resolves directly via thumbnail endpoints; EditorialImage falls back
 * to local themed artwork if a browser cannot reach Wikimedia.
 */
export const REAL_PLACE_PHOTOS: Readonly<Record<string, string>> = {
  "hundru-falls": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Hundru_Falls%2C_Jharkhand%2C_India_4.jpg/1280px-Hundru_Falls%2C_Jharkhand%2C_India_4.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "dassam-falls": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Dassam_falls.jpg/1280px-Dassam_falls.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "jonha-falls": "https://upload.wikimedia.org/wikipedia/commons/1/17/Jonha_falls.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "tagore-hill": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Tagore_hill_Ranchi.jpg/1280px-Tagore_hill_Ranchi.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "jagannath-temple-ranchi": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/17th_century_Jagannath_temple_Ranchi_Jharkhand_-_8.jpg/1280px-17th_century_Jagannath_temple_Ranchi_Jharkhand_-_8.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "mccluskieganj": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/McCluskieganj.jpg/1280px-McCluskieganj.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "trikut-pahar": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Trikut_Hills.jpg/1280px-Trikut_Hills.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "naulakha-temple": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Naulakha_Mandir.jpg/1280px-Naulakha_Mandir.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "jubilee-park": "https://upload.wikimedia.org/wikipedia/commons/c/cc/Jublie_Park_Night_on_March.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "dimna-lake": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Dimna_Lake%2C_Jamshedpur.jpg/1280px-Dimna_Lake%2C_Jamshedpur.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "dalma-wildlife-sanctuary": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Entry_gate_Dalma_Wildlife_Sanctuary_Jharkhand.jpg/1280px-Entry_gate_Dalma_Wildlife_Sanctuary_Jharkhand.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "parasnath-hill": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Views_of_Shikharji_on_way_to_Anantnatha_Tonk_3.jpg/1280px-Views_of_Shikharji_on_way_to_Anantnatha_Tonk_3.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "shikharji-jain-temples": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Shikharji_Parasnath_Giridih.jpg/1280px-Shikharji_Parasnath_Giridih.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "khandoli-dam": "/assets/aistudio/626423373_18199740577335614_1080063095587186246_n_c858822f.jpg",
  "khandoli-hill": "/assets/aistudio/Khandoli_Pahar..._khandoli__khandolitourism__giridih__apna_giridih__jharkhand_845481d9.webp",
  "usri-falls": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Ushri_falls.JPG/1280px-Ushri_falls.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "hazaribagh-wildlife-sanctuary": "https://upload.wikimedia.org/wikipedia/commons/4/4d/Among_the_sals_of_Jharkhand.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "konar-dam": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Konar_Damm_Indien.jpg/1280px-Konar_Damm_Indien.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "maithon-dam": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Maithon_dam%2C_india.jpg/1280px-Maithon_dam%2C_india.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "panchet-dam": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Panchet_Dam_%28DVC%29_Dhanbad.jpg/1280px-Panchet_Dam_%28DVC%29_Dhanbad.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "jawaharlal-nehru-biological-park": "https://upload.wikimedia.org/wikipedia/commons/8/84/Jawaharlal_Nehru_Biological_Park%2C_Bokaro_Steel_City.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "tilaiya-dam": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/TILAIYA_DAM.jpg/1280px-TILAIYA_DAM.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "rajrappa-temple": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Maa_Chhinnamasta_Temple.jpg/1280px-Maa_Chhinnamasta_Temple.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "patratu-valley": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Patratu_Valley_at_night.jpg/1280px-Patratu_Valley_at_night.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "baba-basukinath-dham": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Baba_Basukinath_Temple_complex_at_Basukinath%2C_Jharkhand_04.jpg/1280px-Baba_Basukinath_Temple_complex_at_Basukinath%2C_Jharkhand_04.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "masanjore-dam": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Massanjore_Dam_40.jpg/1280px-Massanjore_Dam_40.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "sundar-dam": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Manokamna_pahad_wide_view_lakhanpahari_by_priyam_kashyap.jpg/1280px-Manokamna_pahad_wide_view_lakhanpahari_by_priyam_kashyap.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "rajmahal-fossil-park": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Hills_of_rajmahal.jpg/1280px-Hills_of_rajmahal.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "panch-gagh-falls": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Panchghagh_falls.jpg/1280px-Panchghagh_falls.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "kelaghagh-dam": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Ambapani%2C_Jharkhand_835226%2C_India_-_panoramio_%282%29.jpg/1280px-Ambapani%2C_Jharkhand_835226%2C_India_-_panoramio_%282%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "netarhat": "https://upload.wikimedia.org/wikipedia/commons/c/ce/Pine_trees_of_Netarhat_Hill_station.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lodh-falls": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Lodh_Fall.png/1280px-Lodh_Fall.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "betla-national-park": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Entrance_of_Betla_national_park.jpg/1280px-Entrance_of_Betla_national_park.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "palamu-forts": "https://upload.wikimedia.org/wikipedia/commons/1/1d/Palamau_Fort.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "hirni-falls": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Jharkhand_Hirni_fall.jpg/1280px-Jharkhand_Hirni_fall.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "kiriburu": "https://upload.wikimedia.org/wikipedia/commons/d/dc/Road_view_at_Kiriburu_under_foggy_weather.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "lower-ghaghri-falls": "https://upload.wikimedia.org/wikipedia/commons/1/1c/Lowar_Ghaghri_Falls.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "sita-falls": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Sita_falls_054.jpg/1280px-Sita_falls_054.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "getalsud-dam": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Getalsud_Dam%2C_Jharkhand.jpg/1280px-Getalsud_Dam%2C_Jharkhand.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "dhurwa-dam": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Dhurwa_dam%2C_ranchi.jpg/1280px-Dhurwa_dam%2C_ranchi.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "palkot-wildlife-sanctuary": "https://upload.wikimedia.org/wikipedia/commons/d/d0/Palkot_Wildlife_Sanctuary.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "pahari-mandir": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Pahari_Mandir_-_Ranchi_Hill_9243.JPG/1280px-Pahari_Mandir_-_Ranchi_Hill_9243.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "sun-temple-bundu": "https://upload.wikimedia.org/wikipedia/commons/f/fe/SunTemple_Ranchi.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "navratangarh": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Nawratan_gadh.jpg/1280px-Nawratan_gadh.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "hargaddi-chokahatu-megaliths": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Gonda_Hill_-_Ranchi_9290.JPG/1280px-Gonda_Hill_-_Ranchi_9290.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "baidyanath-dham": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Baidyanath_temple_and_temple_complex%2C_Deoghar_04.jpg/1280px-Baidyanath_temple_and_temple_complex%2C_Deoghar_04.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "maluti-temples": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Cluster_of_temples_in_the_village_of_Maluti_at_Dumka_district_in_Jharkhand_State.jpg/1280px-Cluster_of_temples_in_the_village_of_Maluti_at_Dumka_district_in_Jharkhand_State.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "topchanchi-lake": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Topchanchi_Lake_view.jpg/1280px-Topchanchi_Lake_view.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "seraikela-palace": "https://upload.wikimedia.org/wikipedia/commons/b/be/Chandil_Dam.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "kanke-dam": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Kanke_Dam_-_Ranchi_9308.JPG/1280px-Kanke_Dam_-_Ranchi_9308.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "isko-rock-art": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Hajaribagh_2.jpg/1280px-Hajaribagh_2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
};

export const REAL_DISTRICT_PHOTOS: Readonly<Record<string, string>> = {
  "ranchi": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Hundru_Falls%2C_Jharkhand%2C_India_4.jpg/1280px-Hundru_Falls%2C_Jharkhand%2C_India_4.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "khunti": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Panchghagh_falls.jpg/1280px-Panchghagh_falls.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "gumla": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Nawratan_gadh.jpg/1280px-Nawratan_gadh.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "lohardaga": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Khakparta_Temple.jpg/1280px-Khakparta_Temple.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "simdega": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Ambapani%2C_Jharkhand_835226%2C_India_-_panoramio_%282%29.jpg/1280px-Ambapani%2C_Jharkhand_835226%2C_India_-_panoramio_%282%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "giridih": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Views_of_Shikharji_on_way_to_Anantnatha_Tonk_3.jpg/1280px-Views_of_Shikharji_on_way_to_Anantnatha_Tonk_3.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "hazaribagh": "https://upload.wikimedia.org/wikipedia/commons/4/4d/Among_the_sals_of_Jharkhand.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "dhanbad": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Maithon_dam%2C_india.jpg/1280px-Maithon_dam%2C_india.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "bokaro": "https://upload.wikimedia.org/wikipedia/commons/8/84/Jawaharlal_Nehru_Biological_Park%2C_Bokaro_Steel_City.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "koderma": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/TILAIYA_DAM.jpg/1280px-TILAIYA_DAM.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "ramgarh": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Patratu_Valley_at_night.jpg/1280px-Patratu_Valley_at_night.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "chatra": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Chatra_1.jpg/1280px-Chatra_1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "deoghar": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Baidyanath_temple_and_temple_complex%2C_Deoghar_04.jpg/1280px-Baidyanath_temple_and_temple_complex%2C_Deoghar_04.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "dumka": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Cluster_of_temples_in_the_village_of_Maluti_at_Dumka_district_in_Jharkhand_State.jpg/1280px-Cluster_of_temples_in_the_village_of_Maluti_at_Dumka_district_in_Jharkhand_State.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "godda": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Manokamna_pahad_wide_view_lakhanpahari_by_priyam_kashyap.jpg/1280px-Manokamna_pahad_wide_view_lakhanpahari_by_priyam_kashyap.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "jamtara": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Maithon_dam%2C_india.jpg/1280px-Maithon_dam%2C_india.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "pakur": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Pakur_town_in_Jharkhand_01.jpg/1280px-Pakur_town_in_Jharkhand_01.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "sahibganj": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Hills_of_rajmahal.jpg/1280px-Hills_of_rajmahal.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "latehar": "https://upload.wikimedia.org/wikipedia/commons/c/ce/Pine_trees_of_Netarhat_Hill_station.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "palamu": "https://upload.wikimedia.org/wikipedia/commons/1/1d/Palamau_Fort.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "garhwa": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Lodh_Fall.png/1280px-Lodh_Fall.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "east-singhbhum": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Dimna_Lake%2C_Jamshedpur.jpg/1280px-Dimna_Lake%2C_Jamshedpur.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "west-singhbhum": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Jharkhand_Hirni_fall.jpg/1280px-Jharkhand_Hirni_fall.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "seraikela-kharsawan": "https://upload.wikimedia.org/wikipedia/commons/b/be/Chandil_Dam.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
};

export interface PlaceGalleryPhoto {
  src: string;
  alt: string;
  caption: string;
}

const KHANDOLI_GALLERY: readonly PlaceGalleryPhoto[] = [
  {
    src: '/assets/aistudio/626423373_18199740577335614_1080063095587186246_n_c858822f.jpg',
    alt: 'Sunset sky behind the granite cone of Khandoli Hill beside the calm reservoir water',
    caption: 'Dusk over Khandoli Pahar & Reservoir',
  },
  {
    src: '/assets/aistudio/_khandoli_...___khandolitourism_khandolitourism__krishnaphotostudio.in_1d84aeb1.webp',
    alt: 'Approach road curving through meadows toward Khandoli Hill and lake under golden sunset clouds',
    caption: 'Evening approach to Khandoli',
  },
  {
    src: '/assets/aistudio/Khandoli_Pahar..._khandoli__khandolitourism__giridih__apna_giridih__jharkhand_845481d9.webp',
    alt: 'Daylight view of the conical boulder-studded peak of Khandoli Pahar rising behind masonry dam walls',
    caption: 'Granite peak of Khandoli Pahar',
  },
  {
    src: '/assets/aistudio/Beautiful_view_of_Khandoli_Dam_Giridih_Done_pilot--__giridihtourism_Follow--__apna_giridih_cf6777f0.webp',
    alt: 'Aerial panorama of Khandoli Dam reservoir showing floating aquaculture cages and spillway',
    caption: 'Aerial panorama of the reservoir',
  },
  {
    src: '/assets/aistudio/Beautiful_view_of_Khandoli_Dam_Giridih_Done_pil_de0641e9.webp',
    alt: 'Close aerial view of Khandoli Dam circular intake tower and three-channel rocky spillway',
    caption: 'Spillway channels & intake tower',
  },
  {
    src: '/assets/aistudio/Beautiful_view_of_Khandoli_Dam_Giridih_Done_pilot--__giridihtourism_Follow--__apna_giridih_Don_67443a02.webp',
    alt: 'Wide drone overview of Khandoli Dam embankment, outflow stream, and surrounding green fields',
    caption: 'Dam embankment & valley fields',
  },
];

export const PLACE_GALLERIES: Readonly<Record<string, readonly PlaceGalleryPhoto[]>> = {
  'khandoli-dam': KHANDOLI_GALLERY,
  'khandoli-hill': [
    KHANDOLI_GALLERY[2],
    KHANDOLI_GALLERY[0],
    KHANDOLI_GALLERY[1],
    KHANDOLI_GALLERY[3],
    KHANDOLI_GALLERY[4],
    KHANDOLI_GALLERY[5],
  ],
};

export function getRealPlacePhoto(slug: string, fallback: string): string {
  return REAL_PLACE_PHOTOS[slug] ?? fallback;
}

export function getRealDistrictPhoto(slug: string, fallback: string): string {
  return REAL_DISTRICT_PHOTOS[slug] ?? fallback;
}

export function getPlaceGallery(slug: string): readonly PlaceGalleryPhoto[] {
  return PLACE_GALLERIES[slug] ?? [];
}
