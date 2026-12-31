import type { PlaceDossier } from './placeThemes';

/**
 * Curated historical, geographical, and cultural dossiers for:
 * - Waterfalls & Valleys (14)
 * - Hill Stations, Peaks & Viewpoints (8)
 * - Dams, Lakes & Parks (17)
 * - Wildlife Sanctuaries & Forests (9)
 */
export const PLACE_ARCHIVE_NATURE: Record<string, PlaceDossier> = {
  // ── 1. Waterfalls & Valleys (14) ────────────────────────────────────────────
  'hundru-falls': {
    group: 'waterfalls-valleys',
    theme: 'waterfall',
    era: 'Ancient Subarnarekha Gorge',
    tagline: 'Where the gold-bearing river drops ninety-eight metres in a single thunderous veil.',
    famousFor:
      'One of India’s tallest single-drop plateau waterfalls and the signature cascade of Ranchi, sculpted by the Subarnarekha River plunging over hard Precambrian granite.',
    history:
      'Named after a nearby village and celebrated for generations across the Chotanagpur plateau, Hundru occupies the dramatic fault-line escarpment where the upper Ranchi tableland descends toward the eastern plains. The Subarnarekha—literally "streak of gold"—historically drew prospectors who panned alluvial gold grains along its sandy bends downstream. Today, a winding stairway of over 700 steps descends through dense sal and bamboo slopes to the cool boulder-strewn plunge pool below.',
    highlights: [
      '98 m (322 ft) dramatic plunge on the Subarnarekha River',
      'Sculpted granite potholes and swirling monsoon canyon mist',
      '745 stone steps descending from cliff-top lookout to river pool',
      'Rich alluvial gold-panning lore along the river valley',
    ],
    facts: [
      { label: 'Height', value: '98 m (322 ft)' },
      { label: 'River', value: 'Subarnarekha' },
      { label: 'Geology', value: 'Chotanagpur Granite' },
      { label: 'Elevation', value: '620 m' },
    ],
    bestTime: 'September – February',
  },
  'dassam-falls': {
    group: 'waterfalls-valleys',
    theme: 'waterfall',
    era: 'Kanchi River Escarpment',
    tagline: 'Ten leaping silver ribbons spilling over dark stepped plateau basalt.',
    famousFor:
      'Known in Mundari as "Da’ Song" (pouring water), Dassam is famed for splitting into ten simultaneous gleaming streams across dark terraced rock.',
    history:
      'Located near Taimara village along the Ranchi–Tata corridor, Dassam Falls owes its name to the Mundari expression describing the rhythmic rush of falling water. Shaped by the Kanchi River carving down the southern lip of the Ranchi plateau, the waterfall has long served as a natural landmark separating the cool uplands from the Tamar foothills. Local folklore recalls ancestral trails that crossed above the rapids long before modern highways arrived.',
    highlights: [
      '44 m (144 ft) cascade splitting into ten distinct seasonal streams',
      'Etymology rooted in the Mundari phrase "Da’ Song"',
      'Stepped dark granite amphitheatre ringed by forested ridges',
      'Dramatic misty sunrise reflections across wet rock ledges',
    ],
    facts: [
      { label: 'Height', value: '44 m (144 ft)' },
      { label: 'River', value: 'Kanchi' },
      { label: 'Origin', value: 'Mundari "Da’ Song"' },
      { label: 'Belt', value: 'Bundu – Taimara' },
    ],
    bestTime: 'October – February',
  },
  'jonha-falls': {
    group: 'waterfalls-valleys',
    theme: 'waterfall',
    era: 'Buddhist & Sacred Heritage',
    tagline: 'A serene hanging-valley cascade whispered to have blessed the Buddha’s path.',
    famousFor:
      'Also revered as Gautamdhara, Jonha is a classic hanging-valley waterfall steeped in local tradition linking the quiet gorge to Gautama Buddha.',
    history:
      'Formed where the Gunga and Raru streams meet inside a steep granite ravine, Jonha Falls stands as a textbook geological example of a hanging valley carved by differing erosion rates. Local legend holds that Gautama Buddha once bathed in the cool waters beneath these cliffs, inspiring the construction of a tranquil Buddhist shrine and ashram overlooking the gorge. Generations of pilgrims and nature travellers descend nearly 720 stone steps lined with towering forest canopy to reach the shrine and river pool.',
    highlights: [
      '43 m (141 ft) classic hanging-valley cascade near the Raru–Gunga gorge',
      'Revered as Gautamdhara after legends of Gautama Buddha',
      'Hillside Buddhist shrine and quiet ashram beside the stairway',
      'Scenic rail approach via Gautamdhara station along the valley rim',
    ],
    facts: [
      { label: 'Height', value: '43 m (141 ft)' },
      { label: 'River', value: 'Gunga / Raru' },
      { label: 'Alias', value: 'Gautamdhara' },
      { label: 'Steps', value: '~722 steps' },
    ],
    bestTime: 'September – February',
  },
  'hirni-falls': {
    group: 'waterfalls-valleys',
    theme: 'waterfall',
    era: 'Kolhan – Khunti Forest Belt',
    tagline: 'An emerald curtain of water plunging out of untouched sal wilderness.',
    famousFor:
      'Celebrated for its crystal-clear vertical drop through quiet dense forest on the borderlands of West Singhbhum and Khunti, named for the deer that once roamed its pool.',
    history:
      'Tucked deep inside the verdant hills linking Ranchi, Khunti, and Chaibasa, Hirni Falls sits on the Ramgarha River where the plateau gives way to the Kolhan forest corridor. Its name derives from "hirni" (doe), recalling the herds of spotted deer and barking deer that once frequented the tranquil pool at dusk. Far quieter than the urban falls near Ranchi, Hirni preserves the intimate wilderness atmosphere of southern Jharkhand.',
    highlights: [
      '37 m (121 ft) clear vertical plunge framed by thick sal canopy',
      'Named for the graceful forest deer ("hirni") of the corridor',
      'Elevated steel-and-stone viewpoint overlooking the emerald gorge',
      'Scenic forest highway drive connecting Khunti and Chaibasa',
    ],
    facts: [
      { label: 'Height', value: '37 m (121 ft)' },
      { label: 'River', value: 'Ramgarha' },
      { label: 'Region', value: 'West Singhbhum / Khunti' },
      { label: 'Forest', value: 'Tropical Sal Canopy' },
    ],
    bestTime: 'October – February',
  },
  'panch-gagh-falls': {
    group: 'waterfalls-valleys',
    theme: 'waterfall',
    era: 'Ancient Banai River Folktale',
    tagline: 'Five sparkling streams reunited in a moss-draped granite sanctuary.',
    famousFor:
      'Famous for dividing the Banai River into five distinct parallel waterfalls tumbling gracefully across sculpted granite boulders.',
    history:
      'Set in Khunti district—the historic heartland of Munda heritage—Panchghagh derives its name from "panch" (five) and "ghagh" (stream). According to beloved local folklore, five devoted sisters of a regional chief leapt into the river together when separated from their kin, re-emerging as five inseparable streams flowing side by side. Unlike towering sheer-drop falls, Panchghagh invites travellers close to its shallow singing cascades, making it one of Jharkhand’s gentlest forest retreats.',
    highlights: [
      'Five parallel streams carved across smooth granite ledges',
      'Rooted in the regional folk legend of the five sisters',
      'Clear shallow wading pools flanked by wooded Khunti hills',
      'Close to the historic heritage belt of Birsa Munda’s Ulihatu',
    ],
    facts: [
      { label: 'Streams', value: '5 Parallel Drops' },
      { label: 'River', value: 'Banai' },
      { label: 'District', value: 'Khunti' },
      { label: 'Character', value: 'Terraced Gorge' },
    ],
    bestTime: 'September – March',
  },
  'lodh-falls': {
    group: 'waterfalls-valleys',
    theme: 'waterfall',
    era: 'Highest Cascade in Jharkhand',
    tagline: 'A colossal 143-metre roar echoing deep inside the Palamu highlands.',
    famousFor:
      'Standing at 143 metres (469 ft), Lodh (Budha Ghagh) is Jharkhand’s highest waterfall and one of the mightiest tiered drops in eastern India.',
    history:
      'Known locally as Budha Ghagh for the ancient Budha River that feeds it, Lodh Falls plunges down steep sandstone and quartzite cliffs deep within the Palamu forest belt near Latehar. Its thunderous roar can be heard nearly ten kilometres away after the monsoon rains. For centuries, the surrounding dense sal forest served as a quiet sanctuary and corridor linking the Chotanagpur uplands toward Chhattisgarh’s Surguja plateau.',
    highlights: [
      '143 m (469 ft) multi-tiered drop — highest waterfall in Jharkhand',
      'Thunderous monsoon acoustics audible miles across the valley',
      'Also called Budha Ghagh after the river carving its gorge',
      'Dramatic forested gateway inside the Latehar highlands',
    ],
    facts: [
      { label: 'Height', value: '143 m (469 ft)' },
      { label: 'River', value: 'Burha (Budha)' },
      { label: 'Rank', value: 'Highest in Jharkhand' },
      { label: 'District', value: 'Latehar' },
    ],
    bestTime: 'October – February',
  },
  'lower-ghaghri-falls': {
    group: 'waterfalls-valleys',
    theme: 'waterfall',
    era: 'Netarhat Highland Escarpment',
    tagline: 'A hushed 98-metre ribbon hidden beneath Netarhat’s dense pine canopy.',
    famousFor:
      'Fed by the Ghaghri River below Netarhat Dam, Lower Ghaghri is celebrated for its untouched forest solitude and soaring 98-metre plunge.',
    history:
      'Descending roughly ten kilometres below the Netarhat plateau into a deep wooded canyon, the Ghaghri River—a tributary of the Auranga—drops dramatically off the highland shelf to create Lower Ghaghri Falls. Its canopy of ancient sal, mahogany, and bamboo grows so densely overhead that midday sunlight filters down only in quiet fragmented shafts, earning the valley a reputation as one of Latehar’s most atmospheric wilderness walks.',
    highlights: [
      '98 m (320 ft) sheer cascade carved by the Ghaghri River',
      'Deep shaded forest trail where sunlight barely reaches the floor',
      'Quiet wilderness contrast to Netarhat’s busy sunrise viewpoints',
      'Part of the connected Upper–Lower Ghaghri highland river system',
    ],
    facts: [
      { label: 'Height', value: '98 m (320 ft)' },
      { label: 'River', value: 'Ghaghri' },
      { label: 'Belt', value: 'Netarhat – Latehar' },
      { label: 'Atmosphere', value: 'Dense Forest Gorge' },
    ],
    bestTime: 'October – February',
  },
  'upper-ghaghri-falls': {
    group: 'waterfalls-valleys',
    theme: 'waterfall',
    era: 'Netarhat Dam Outflow',
    tagline: 'The tranquil upper forest step where Netarhat’s highland waters begin their descent.',
    famousFor:
      'Located just downstream of Netarhat Dam, Upper Ghaghri charms visitors with calm terraced cascades framed by pine and sal woods.',
    history:
      'Serving as the gentle prelude to the monumental drop at Lower Ghaghri, Upper Ghaghri forms right where overflow streams from Netarhat’s hillside reservoir wind through mossy rock ledges. Throughout the colonial hill-station era and post-independence retreats, this quiet picnic hollow became a favoured walking route from Netarhat town, valued for its cool highland breeze and crisp mountain springs.',
    highlights: [
      'Gentle 10–30 ft tiered cascade right below Netarhat Dam',
      'Easy walking distance through cool pine-scented woodland',
      'Reflective rock pools ideal for quiet morning photography',
      'Upper source of the Ghaghri River valley system',
    ],
    facts: [
      { label: 'Height', value: '~6–9 m (tiered)' },
      { label: 'River', value: 'Ghaghri' },
      { label: 'Near', value: 'Netarhat Dam' },
      { label: 'District', value: 'Latehar' },
    ],
    bestTime: 'September – March',
  },
  'sadni-falls': {
    group: 'waterfalls-valleys',
    theme: 'waterfall',
    era: 'Sankh River Serpent Gorge',
    tagline: 'A 60-metre serpentine plunge roaring through Gumla’s remote western hills.',
    famousFor:
      'Famed for its dramatic snake-like curving fall on the Sankh River, Sadni (Sadnighagh) ranks among the finest unspoiled waterfalls in the state.',
    history:
      'Located near Rajadera on the edge of the Netarhat–Gumla escarpment, Sadni Falls is sculpted by the Sankh River dropping sixty metres through steep wooded ravines. The Sankh holds historical fame in ancient texts as a river yielding lustrous alluvial diamonds during medieval times, lending quiet historical allure to this mist-shrouded Gumla valley.',
    highlights: [
      '60 m (200 ft) serpent-shaped cascade on the Sankh River',
      'Historically famous river basin linked to medieval diamond lore',
      'Sweeping panoramic valley framing western Gumla highlands',
      'Peaceful forest trails away from heavy urban crowds',
    ],
    facts: [
      { label: 'Height', value: '60 m (200 ft)' },
      { label: 'River', value: 'Sankh' },
      { label: 'District', value: 'Gumla' },
      { label: 'Shape', value: 'Serpentine Tier' },
    ],
    bestTime: 'October – February',
  },
  'usri-falls': {
    group: 'waterfalls-valleys',
    theme: 'waterfall',
    era: 'Giridih Granite Gorge',
    tagline: 'Three crystalline streams splitting ancient rock beneath the shadow of Parasnath.',
    famousFor:
      'A classic three-stream waterfall plunging into a steep granite gorge near Giridih, long cherished by poets, writers, and Bengal-era travellers.',
    history:
      'Carved by the Usri River—a tributary of the Barakar—as it slashes down the northern Chotanagpur ridge near Giridih, Usri Falls splits into three distinct foaming ribbons crashing into a boulder-filled canyon. During the late 19th and early 20th centuries, Giridih emerged as a beloved health retreat for scholars and writers from Bengal (including Jagadish Chandra Bose’s family circle), who frequently visited Usri’s dramatic granite banks.',
    highlights: [
      '12 m (40 ft) dramatic three-stream split inside a narrow granite gorge',
      'Celebrated retreat spot from Giridih’s literary and scientific heritage era',
      'Sculpted pale quartz and gneiss boulders sculpted by centuries of floods',
      'Short wooded approach east of Giridih town',
    ],
    facts: [
      { label: 'Height', value: '~12 m (40 ft)' },
      { label: 'River', value: 'Usri (Barakar basin)' },
      { label: 'Streams', value: '3 Parallel Channels' },
      { label: 'District', value: 'Giridih' },
    ],
    bestTime: 'September – February',
  },
  'rajrappa-waterfall': {
    group: 'waterfalls-valleys',
    theme: 'waterfall',
    era: 'Sacred River Confluence',
    tagline: 'Where the roaring Bhairavi leaps directly into the ancient Damodar gorge.',
    famousFor:
      'One of India’s rare waterfalls meeting a major river at a sacred confluence, framing the ancient Chhinnamasta Shakti Peeth.',
    history:
      'At Rajrappa in Ramgarh district, the smaller Bhairavi (Bhera) River spills roughly thirty feet over dark rocky terraces directly into the broad Damodar River flowing eastward. Geologists highlight Rajrappa as a striking natural example of stream rejuvenation along ancient plateau faults. Spiritually, the misty confluence has anchored Tantric and Shakta devotion for centuries, creating an unforgettable harmony of surging water and sacred architecture.',
    highlights: [
      'Confluence cascade where Bhairavi drops into the Damodar River',
      'Textbook geological site demonstrating river rejuvenation',
      'Frames the iconic Maa Chhinnamasta temple courtyard above the gorge',
      'Quiet boat rides drifting across the calmer emerald stretch below',
    ],
    facts: [
      { label: 'Height', value: '~9 m (30 ft)' },
      { label: 'Rivers', value: 'Bhairavi → Damodar' },
      { label: 'Geology', value: 'Rejuvenated Fault Gorge' },
      { label: 'District', value: 'Ramgarh' },
    ],
    bestTime: 'October – March',
  },
  'salparni-waterfall': {
    group: 'waterfalls-valleys',
    theme: 'waterfall',
    era: 'Hazaribagh Forest Fringe',
    tagline: 'A secluded seasonal cascade hidden among Hazaribagh’s sal-lined hills.',
    famousFor:
      'Prized by hikers and nature photographers for its quiet monsoon cascades and untouched wooded setting near Hazaribagh Wildlife Sanctuary.',
    history:
      'Tucked in the northern wooded tracts near Ichak and the Hazaribagh sanctuary belt, Salparni derives its serene charm from the dense seasonal hill streams that spring to life across the upper Barakar watershed each monsoon. Far less commercialised than state-famous falls, its smooth rock basins and leafy overhanging canopy offer an intimate glimpse of Hazaribagh’s classic "thousand gardens" wilderness.',
    highlights: [
      'Secluded seasonal hill-stream cascade inside wooded terrain',
      'Surrounded by Hazaribagh’s classic sal and deciduous flora',
      'Peaceful monsoon sanctuary away from major tourist traffic',
      'Rich birdlife along the rocky stream corridor',
    ],
    facts: [
      { label: 'Character', value: 'Seasonal Hill Cascade' },
      { label: 'Belt', value: 'Ichak / Sanctuary Fringe' },
      { label: 'District', value: 'Hazaribagh' },
      { label: 'Setting', value: 'Dense Sal Forest' },
    ],
    bestTime: 'July – November',
  },
  'sita-falls': {
    group: 'waterfalls-valleys',
    theme: 'waterfall',
    era: 'Radhu River & Ramayana Lore',
    tagline: 'A graceful 44-metre veil falling beside an ancient stone shrine to Goddess Sita.',
    famousFor:
      'Celebrated for its tranquil forest ambience and deep folk tradition connecting the Radhu River cascade to Goddess Sita of the Ramayana.',
    history:
      'Carved by the Radhu River—a pristine tributary of the Subarnarekha—close to Jonha on Ranchi’s eastern escarpment, Sita Falls drops nearly 44 metres into a sheltered rocky basin. Local legend recounts that Sita rested and prayed beside these secluded waters during the forest exile, giving both the waterfall and the quiet hillside temple overlooking its pool their enduring name.',
    highlights: [
      '43.9 m (144 ft) serene curtain fall on the Radhu River',
      'Historic hillside temple dedicated to Goddess Sita near the plunge pool',
      'Quieter forest sister to nearby Jonha (Gautamdhara) Falls',
      'Shaded sandstone outcrops and emerald monsoon pools',
    ],
    facts: [
      { label: 'Height', value: '43.9 m (144 ft)' },
      { label: 'River', value: 'Radhu' },
      { label: 'District', value: 'Ranchi' },
      { label: 'Tradition', value: 'Ramayana Folklore' },
    ],
    bestTime: 'September – February',
  },
  'patratu-valley': {
    group: 'waterfalls-valleys',
    theme: 'hill',
    era: 'Chotanagpur Escarpment Drive',
    tagline: 'Thirty-two emerald hairpin bends plunging from the Ranchi plateau to Patratu Lake.',
    famousFor:
      'Widely acclaimed as Jharkhand’s most dramatic mountain drive, sweeping down forested escarpment switchbacks toward a shimmering turquoise reservoir.',
    history:
      'Engineered across the steep geological wall dividing Ranchi’s elevated plateau from the lower Damodar Valley basin in Ramgarh district, the Patratu Valley ghat road transformed a historic forest pass into an iconic panorama. From the upper ridge viewpoints, morning cloud ribbons drift directly across the sweeping S-curves before revealing the mirror-calm expanse of Patratu Dam gleaming below.',
    highlights: [
      'Iconic winding hairpin descent uniting Ranchi and Ramgarh',
      'Sweeping sunrise & monsoon cloud panoramas over Patratu Dam',
      'Classic escarpment geology dividing plateau from Damodar basin',
      'Dedicated cliff-edge viewing decks along the valley crest',
    ],
    facts: [
      { label: 'Region', value: 'Ranchi – Ramgarh Border' },
      { label: 'Feature', value: 'Escarpment Ghat Road' },
      { label: 'Elevation Drop', value: '~300 m' },
      { label: 'Vista', value: 'Valley & Dam Basin' },
    ],
    bestTime: 'September – March',
  },

  // ── 2. Hill Stations, Peaks & Viewpoints (8) ────────────────────────────────
  netarhat: {
    group: 'hills-peaks',
    theme: 'hill',
    era: 'Colonial Hill Retreat · Est. 1904',
    tagline: 'The "Queen of Chotanagpur", where crimson dawn ignites rolling pine ridges.',
    famousFor:
      'Jharkhand’s premier hill station, renowned for fiery sunrises over Koel View Point, sunset silhouettes at Magnolia Point, misty pine forests, and its historic residential school.',
    history:
      'Set at over 1,100 metres on the Pat plateau of Latehar district, Netarhat—whose name derives from "Neturhat" (bamboo market)—was discovered by British officials in the early 20th century as a cool summer sanctuary. In 1954, the landmark Netarhat Residential School was founded here on the Gurukul model, cementing the town’s intellectual legacy. Magnolia Point preserves the poignant folklore of a British governor’s daughter, Magnolia, who was said to ride through the pine mist at dusk.',
    highlights: [
      'Magnolia Point sunset ridge steeped in romantic plateau lore',
      'Koel View Point overlooking mist-filled valleys and the Koel River',
      'Whispering British-era pine forests and pear orchards',
      'Historic Netarhat Residential School established in 1954',
    ],
    facts: [
      { label: 'Elevation', value: '1,128 m (3,700 ft)' },
      { label: 'Founded', value: 'Early 1900s (School 1954)' },
      { label: 'Epithet', value: 'Queen of Chotanagpur' },
      { label: 'District', value: 'Latehar' },
    ],
    bestTime: 'October – March',
  },
  'parasnath-hill': {
    group: 'hills-peaks',
    theme: 'hill',
    era: 'Highest Peak · Sacred Antiquity',
    tagline: 'Jharkhand’s crowning summit at 1,365 metres, where stone steps pierce a sea of clouds.',
    famousFor:
      'The highest mountain peak in Jharkhand and the revered summit of Sammed Shikharji, where 20 of the 24 Jain Tirthankaras attained liberation (moksha).',
    history:
      'Named after Lord Parshvanatha, the 23rd Jain Tirthankara who attained nirvana here in the 8th century BCE, Parasnath Hill crowns the eastern edge of the Chotanagpur plateau in Giridih district. Pilgrims undertake the legendary 27 km barefoot ascent from Madhuban along winding forest steps to visit white marble tonks perched on windswept granite crags. Long before modern trekking, both Jain ascetics and local Santhal communities held the towering mountain—known in Santhali as Marang Buru, the Great Mountain—as profoundly sacred.',
    highlights: [
      'Highest elevation in Jharkhand at 1,365 m (4,478 ft)',
      'Sacred Marang Buru summit revered by Santhal heritage traditions',
      'Panoramic sunrise cloud-sea stretching across Giridih and Dhanbad',
      '27 km forested pilgrimage circuit crowned by marble shrines',
    ],
    facts: [
      { label: 'Elevation', value: '1,365 m (4,478 ft)' },
      { label: 'Heritage', value: 'Jain & Santhal (Marang Buru)' },
      { label: 'Trail', value: '~27 km Circuit' },
      { label: 'District', value: 'Giridih' },
    ],
    bestTime: 'October – March',
  },
  'trikut-pahar': {
    group: 'hills-peaks',
    theme: 'hill',
    era: 'Mythic Three-Peaked Ridge',
    tagline: 'Three sculpted granite crowns rising above Deoghar’s ancient forested plains.',
    famousFor:
      'Famous for its three dramatic peaks symbolizing Brahma, Vishnu, and Mahesh, ancient rock-cut cave shrines, and sweeping ridge views near Deoghar.',
    history:
      'Rising sharply roughly 16 km east of Deoghar, Trikut Pahar (also called Trikutachal) features three towering peaks reaching up to 750 metres. Steeped in Ramayana folklore, regional traditions hold that the sage-king Ravana once rested here while carrying the divine Shiva lingam toward Lanka, and that the forested slopes later sheltered contemplative saints. Its dramatic vertical granite spires also serve as the origin ridge of the Mayurakshi River.',
    highlights: [
      'Three towering granite peaks dedicated to the Hindu Trinity',
      'Source ridge of the scenic Mayurakshi River basin',
      'Historic hillside temple of Trikutachal Mahadeva and rock caves',
      'Panoramic twilight views across eastern Santhal Pargana',
    ],
    facts: [
      { label: 'Elevation', value: '750 m (2,460 ft)' },
      { label: 'Peaks', value: '3 Granite Summits' },
      { label: 'River Source', value: 'Mayurakshi' },
      { label: 'District', value: 'Deoghar' },
    ],
    bestTime: 'October – March',
  },
  'tagore-hill': {
    group: 'hills-peaks',
    theme: 'hill',
    era: '1908–1925 · Tagore Family Legacy',
    tagline: 'The serene Morabadi hilltop where Rabindranath’s elder brother composed in solitude.',
    famousFor:
      'Historically named after Jyotirindranath Tagore, painter, playwright, and elder brother of Nobel laureate Rabindranath Tagore, offering Ranchi’s finest sunset panorama.',
    history:
      'Originally known as Morabadi Hill, this 300-foot granite prominence became the quiet refuge of Jyotirindranath Tagore around 1908–1912 following personal loss. Naming his hilltop residence "Shanti Dham" and constructing the striking circular gazebo "Brahma Sthal", he spent his final years here painting, translating literary classics, and contemplating dawn over the Ranchi plateau until his passing in 1925. Today the Ramakrishna Mission Ashram operates an institute at its serene base.',
    highlights: [
      'Former home ("Shanti Dham") of Jyotirindranath Tagore',
      'Historic domed pavilion "Brahma Sthal" crowning the 300 ft summit',
      'Ramakrishna Mission Ashram & literary heritage at the foothills',
      '360-degree sunrise and dusk vistas over Ranchi skyline',
    ],
    facts: [
      { label: 'Height', value: '~91 m (300 ft above city)' },
      { label: 'Legacy', value: 'Jyotirindranath Tagore' },
      { label: 'Period', value: '1908 – 1925' },
      { label: 'District', value: 'Ranchi' },
    ],
    bestTime: 'October – March',
  },
  'canary-hill': {
    group: 'hills-peaks',
    theme: 'hill',
    era: 'Hazaribagh Landmark Outlook',
    tagline: 'Three wooded lakes at its feet and a stone watchtower greeting the first morning light.',
    famousFor:
      'Hazaribagh’s most iconic viewpoint, topped by a classic hilltop observation tower offering sweeping views of misty forests and shimmering town lakes.',
    history:
      'Rising gently on the outskirts of Hazaribagh—whose Persian-derived name means "a thousand gardens"—Canary Hill is draped in quiet woodland and punctuated by three tranquil water bodies nestled around its lower slopes. A winding stairway leads past boulders to the historic hilltop observation pavilion erected to offer 360-degree vistas over Hazaribagh’s plateau horizon, where golden dawns and cool evening winds have welcomed locals for generations.',
    highlights: [
      'Classic hilltop observation tower with 360-degree plateau views',
      'Three peaceful lakes tucked around the wooded foothills',
      'Shaded stone pathway climbing through chirping forest groves',
      'Signature dawn and dusk skyline landmark of Hazaribagh',
    ],
    facts: [
      { label: 'District', value: 'Hazaribagh' },
      { label: 'Feature', value: '360° Watchtower' },
      { label: 'Surroundings', value: '3 Woodland Lakes' },
      { label: 'Epithet', value: 'Land of 1,000 Gardens' },
    ],
    bestTime: 'October – March',
  },
  'sitagarh-hills': {
    group: 'hills-peaks',
    theme: 'prehistoric',
    era: 'Pala Period · 10th–12th Century CE',
    tagline: 'Quiet twin hills concealing a 900-year-old Pala Buddhist monastery and sacred rock lore.',
    famousFor:
      'Site of major Archaeological Survey of India excavations uncovering a 900-year-old Vajrayana Buddhist monastery, statues of Tara and Buddha, and layered multi-faith heritage.',
    history:
      'Situated 12 km from Hazaribagh along the ancient trade corridor linking Varanasi with the historic port of Tamralipti, the Sitagarh Hills (adjacent to Juljul Pahar / Bahoranpur) revealed astonishing archaeological treasures during ASI excavations intensified between 2019 and 2021. Researchers unearthed Pala-era brick monasteries, votive stupas, exquisitely carved sculptures of Buddha in Bhumisparsha Mudra, Tara in Varada Mudra, and syncretic Brahmanical icons. The famous eight-petaled sandstone lotus discovered here even inspired the emblem of Vinoba Bhave University.',
    highlights: [
      '900-year-old Pala-period Buddhist monastery unearthed by ASI',
      'Exquisite sculptures of Buddha, Tara, and votive sandstone stupas',
      'Located along the ancient Varanasi–Tamralipti trade route',
      'Eight-petaled pink sandstone lotus motif inspiring local iconography',
    ],
    facts: [
      { label: 'Period', value: '10th–12th Century CE (Pala)' },
      { label: 'Tradition', value: 'Vajrayana Buddhism & Syncretism' },
      { label: 'Excavator', value: 'Archaeological Survey of India' },
      { label: 'District', value: 'Hazaribagh' },
    ],
    bestTime: 'October – March',
  },
  'khandoli-hill': {
    group: 'hills-peaks',
    theme: 'hill',
    era: 'Volcanic Granite Outcrop',
    tagline: 'A dramatic saddle-shaped granite crest towering over mirror-still reservoir waters.',
    famousFor:
      'Distinctive volcanic granite hill rising sharply beside Khandoli Lake, celebrated for rock climbing, panoramic views, and migratory winter birding.',
    history:
      'Standing roughly 10 km northeast of Giridih, Khandoli Hill rises steeply from flat plains as a striking geological outcrop of weathered dark granite boulders shaped by millennia of monsoon erosion. Viewed from afar, its curved rocky ridge resembles a giant saddle overlooking the shimmering blue expanse of Khandoli Dam built at its base to supply Giridih town. Today it blends gentle trekking and climbing terrain with quiet migratory waterfowl habitats each winter.',
    highlights: [
      'Saddle-shaped volcanic granite hill rising over 600 ft above the plains',
      'Sweeping summit panorama overlooking Khandoli reservoir and Parasnath',
      'Natural boulder terrain prized for trekking and rock climbing',
      'Winter migratory birds gliding across the adjacent blue waters',
    ],
    facts: [
      { label: 'Geology', value: 'Volcanic Granite Outcrop' },
      { label: 'Height', value: '~183 m (600 ft local relief)' },
      { label: 'Landmark', value: 'Adjacent Khandoli Dam' },
      { label: 'District', value: 'Giridih' },
    ],
    bestTime: 'October – March',
  },
  kiriburu: {
    group: 'hills-peaks',
    theme: 'hill',
    era: 'Saranda Highland Twin Towns',
    tagline: 'Twin cloud-swept crests overlooking the sea of 700 forested hills in Saranda.',
    famousFor:
      'Elevated iron-ore ridge towns renowned for Asia’s finest sunrise and sunset panoramas across the misty undulating waves of Saranda Forest.',
    history:
      'Perched above 850 metres inside the biodiverse Saranda wilderness on the Jharkhand–Odisha frontier, the twin highland townships of Kiriburu and Meghahatuburu grew during India’s mid-20th-century industrial mineral era. Yet their enduring renown lies in pure natural spectacle: standing at Sunset Point above Kiriburu, travellers watch amber clouds ripple endlessly across what appears to be seven hundred successive forested ridges—giving Saranda its timeless poetic identity.',
    highlights: [
      'Sweeping cloud-valley sunsets over Saranda’s "700 Hills"',
      'Twin elevated towns — Kiriburu and Meghahatuburu — in deep wilderness',
      'Crisp misty climate and high-altitude iron-rich red ridge vistas',
      'Gateway to Saranda’s ancient sal forests and hidden cascades',
    ],
    facts: [
      { label: 'Elevation', value: '~850–900 m' },
      { label: 'Forest', value: 'Saranda (700 Hills)' },
      { label: 'Belt', value: 'West Singhbhum / Odisha Border' },
      { label: 'Known For', value: 'Sunrise & Sunset Clouds' },
    ],
    bestTime: 'October – March',
  },

  // ── 3. Dams, Lakes & Parks (17) ─────────────────────────────────────────────
  'patratu-dam': {
    group: 'dams-lakes-parks',
    theme: 'lake',
    era: 'Built 1962 · Nalkari River',
    tagline: 'A gleaming blue expanse framed by verdant hills right beneath the Patratu ghat.',
    famousFor:
      'One of Jharkhand’s most picturesque reservoirs, combining shimmering sunset vistas, island boating, and dramatic views of surrounding mountain walls.',
    history:
      'Commissioned in 1962 across the Nalkari River in Ramgarh district, Patratu Dam was originally engineered by the Bihar State Electricity Board to supply continuous water to the Patratu Thermal Power Station. Over the decades, its vast serene water sheet framed by the dramatic escarpment hills of Patratu Valley turned it into the state’s premier lakeside promenade, complete with landscaped shoreline gardens, boating islands, and calm dusk reflections.',
    highlights: [
      'Engineered in 1962 across the scenic Nalkari River',
      'Broad calm lake nestled directly below Patratu Valley’s hairpin cliffs',
      'Sunset cruises and tranquil island-framed shoreline promenade',
      'Cooling microclimate reflecting surrounding Ramgarh hills',
    ],
    facts: [
      { label: 'Completed', value: '1962' },
      { label: 'River', value: 'Nalkari' },
      { label: 'Water Area', value: '~81 sq km catchment' },
      { label: 'District', value: 'Ramgarh' },
    ],
    bestTime: 'October – March',
  },
  'kanke-dam': {
    group: 'dams-lakes-parks',
    theme: 'lake',
    era: 'Completed 1954 · Gonda Hill',
    tagline: 'Mirror-calm northern waters cradled right below Ranchi’s carved Rock Garden.',
    famousFor:
      'One of Ranchi’s oldest major drinking-water reservoirs, prized for serene sunset reflections right beside the rocky outcrops of Gonda Hill.',
    history:
      'Built at the foot of Gonda Hill in northern Ranchi and completed around 1954, Kanke Dam has quietly supplied fresh water to generations of capital residents while anchoring one of the city’s most beloved evening horizons. Immediately rising along its southern edge is the sculpted Rock Garden, where terraced stone steps look straight across the glassy reservoir towards misty northern ridges.',
    highlights: [
      'Developed around 1954 beneath the dramatic boulders of Gonda Hill',
      'Adjacent to Ranchi’s famous Rock Garden overlooking the water',
      'Golden-hour reflections beloved by runners, walkers, and photographers',
      'Historic municipal reservoir serving northern Ranchi',
    ],
    facts: [
      { label: 'Completed', value: '1954' },
      { label: 'Setting', value: 'Foot of Gonda Hill' },
      { label: 'District', value: 'Ranchi' },
      { label: 'Known For', value: 'Sunset & Rock Garden' },
    ],
    bestTime: 'October – March',
  },
  'ranchi-lake': {
    group: 'dams-lakes-parks',
    theme: 'lake',
    era: 'Excavated 1842 · Col. Onsley',
    tagline: 'Historic waters at the heart of the capital mirroring Pahari Mandir’s sacred silhouette.',
    famousFor:
      'Known affectionately as Bada Talab, Ranchi Lake is a 19th-century heritage waterbody directly beneath Pahari Mandir Hill.',
    history:
      'Excavated in 1842 by British agent Colonel Thomas Onsley using local labour at the southern foothills of Ranchi Hill (Richi Buru), Ranchi Lake was created to stabilise the town’s groundwater table and provide a dependable civic reservoir. Over nearly two centuries, the shimmering sheet of water became inseparable from the skyline of Pahari Mandir above it, culminating in serene reflections of the temple steps and the towering statue rising from the central islet.',
    highlights: [
      'Excavated in 1842 by British agent Colonel Onsley',
      'Classic foreground reflection beneath the 468 steps of Pahari Mandir',
      'Known historically as Bada Talab in the heart of Ranchi',
      'Centuries-old anchor of Ranchi’s urban hydrology and festivals',
    ],
    facts: [
      { label: 'Created', value: '1842' },
      { label: 'Builder', value: 'Colonel Onsley' },
      { label: 'Alias', value: 'Bada Talab' },
      { label: 'District', value: 'Ranchi' },
    ],
    bestTime: 'October – March',
  },
  'getalsud-dam': {
    group: 'dams-lakes-parks',
    theme: 'lake',
    era: 'Opened 1971 · Subarnarekha',
    tagline: 'Expansive azure reservoir powering Ranchi’s eastern highlands.',
    famousFor:
      'A vast artificial lake (Rukka Dam) across the Subarnarekha River combining hydroelectric engineering with serene dawn island vistas.',
    history:
      'Completed in 1971 in Ormanjhi block roughly 35 km east of Ranchi, Getalsud Dam—widely known as Rukka Dam—impounds the upper Subarnarekha River to generate hydroelectricity via the Sikidiri project while sustaining Ranchi’s municipal and industrial water supply. Its sweeping expanse creates wide horizons reminiscent of a tranquil inland sea, ringed by quiet farming ridges and migratory winter birds.',
    highlights: [
      'Constructed across the Subarnarekha River and opened in 1971',
      'Powers the Sikidiri hydroelectric station while supplying Ranchi',
      'Expansive shimmering horizons dotted with serene water birds',
      'Peaceful dawn drive east of Ormanjhi',
    ],
    facts: [
      { label: 'Completed', value: '1971' },
      { label: 'River', value: 'Subarnarekha' },
      { label: 'Alias', value: 'Rukka Dam' },
      { label: 'District', value: 'Ranchi' },
    ],
    bestTime: 'October – March',
  },
  'dhurwa-dam': {
    group: 'dams-lakes-parks',
    theme: 'lake',
    era: 'Completed 1963 · Hatia Project',
    tagline: 'Wide glass-calm waters born during India’s pioneering industrial renaissance.',
    famousFor:
      'Known as Hatia Dam, Dhurwa is a serene 1963 reservoir constructed with Soviet collaboration to nurture the Heavy Engineering Corporation.',
    history:
      'Built across the upper Subarnarekha basin and completed in 1963 with Soviet engineering assistance, Dhurwa (Hatia) Dam arose alongside Ranchi’s historic Heavy Engineering Corporation (HEC)—celebrated as the "mother of factories" in independent India. Stretching wide along gentle embankments on the city’s southwestern edge, the reservoir has matured into a quiet sunset haven favoured for breezy evening drives and expansive twilight reflections.',
    highlights: [
      'Completed in 1963 with Indo-Soviet engineering collaboration',
      'Constructed to support the historic Heavy Engineering Corporation (HEC)',
      'Broad open skies offering dramatic monsoon and dusk reflections',
      'Peaceful lakeside embankments on Ranchi’s southwestern rim',
    ],
    facts: [
      { label: 'Completed', value: '1963' },
      { label: 'River', value: 'Subarnarekha' },
      { label: 'Alias', value: 'Hatia Dam' },
      { label: 'District', value: 'Ranchi' },
    ],
    bestTime: 'October – March',
  },
  'dimna-lake': {
    group: 'dams-lakes-parks',
    theme: 'lake',
    era: 'Constructed 1944 · Dalma Foothills',
    tagline: 'Still sapphire waters mirroring the ancient forested slopes of Dalma.',
    famousFor:
      'Jamshedpur’s iconic hillside reservoir constructed by Tata Steel in 1944, famed for pristine reflections and serene boating under the Dalma ridge.',
    history:
      'Commissioned by Tata Steel between 1940 and 1944 to secure clean drinking and industrial water for the growing planned city of Jamshedpur, Dimna Lake sits tucked directly beneath the green forested wall of the Dalma Wildlife Sanctuary. Its remarkably clear, calm waters reflect shifting blue-hour skies and cloud banks drifting down the Dalma hills, making it one of eastern India’s most graceful man-made lakes.',
    highlights: [
      'Completed in 1944 by Tata Steel for Jamshedpur city',
      'Dramatic backdrop formed by the steep Dalma mountain range',
      'Peaceful water sports, rowing, and dawn shoreline walks',
      'Gateway reservoir bordering Dalma Wildlife Sanctuary',
    ],
    facts: [
      { label: 'Completed', value: '1944' },
      { label: 'Builder', value: 'Tata Steel' },
      { label: 'Backdrop', value: 'Dalma Hills' },
      { label: 'District', value: 'East Singhbhum' },
    ],
    bestTime: 'October – March',
  },
  'jubilee-park': {
    group: 'dams-lakes-parks',
    theme: 'lake',
    era: 'Inaugurated 1958 · 225 Acres',
    tagline: 'A grand Mughal-inspired botanical sanctuary glowing around Jayanti Sarovar.',
    famousFor:
      'Gifted to Jamshedpur on Tata Steel’s golden jubilee in 1958, Jubilee Park is celebrated for its vast Mughal-style rose gardens, illuminated fountains, and the tranquil Jayanti Sarovar lake.',
    history:
      'Designed by celebrated landscape architect Gustav Hermann Krumbiegel—who also shaped Mysore’s Brindavan Gardens—Jubilee Park spans more than 225 acres across the heart of Jamshedpur. Formally dedicated to the citizens by Prime Minister Jawaharlal Nehru in 1958 to mark 50 years of Tata Steel, its sweeping avenues unfold around the calm waters of Jayanti Sarovar, linking historic civic pride with lush ecological serenity.',
    highlights: [
      '225+ acre landmark designed by Gustav Hermann Krumbiegel',
      'Inaugurated in 1958 marking Tata Steel’s 50th golden jubilee',
      'Centred around the peaceful reflective waters of Jayanti Sarovar',
      'Mughal-style symmetry, rare rose collections, and evening fountains',
    ],
    facts: [
      { label: 'Opened', value: '1958' },
      { label: 'Area', value: '~225 Acres' },
      { label: 'Architect', value: 'G. H. Krumbiegel' },
      { label: 'District', value: 'East Singhbhum' },
    ],
    bestTime: 'November – February',
  },
  'hudco-lake': {
    group: 'dams-lakes-parks',
    theme: 'lake',
    era: 'Telco Hilltop Retreat',
    tagline: 'An elevated green-rimmed oasis rising quietly above Jamshedpur’s eastern skyline.',
    famousFor:
      'A serene hilltop man-made lake in Telco Colony framed by landscaped gardens, Sumant Moolgaokar Park, and tranquil views near Bhubaneshwari Temple.',
    history:
      'Developed as an ecological buffer and civic water feature beside Tata Motors’ planned Telco township, Hudco Lake sits cradled inside rolling green contours adjacent to Sumant Moolgaokar Park and the forested flank of Bhubaneshwari Hill. Over time it evolved into a quiet refuge where shaded footpaths, gently curving water edges, and sweeping breeze-cooled lookouts invite unhurried morning walks.',
    highlights: [
      'Quiet hillside reservoir inside Jamshedpur’s Telco green belt',
      'Adjacent to Sumant Moolgaokar Park and forested walking trails',
      'Paired easily with a sunset climb to Bhubaneshwari Temple',
      'Calm water reflections framed by manicured ridges',
    ],
    facts: [
      { label: 'Location', value: 'Telco, Jamshedpur' },
      { label: 'Paired With', value: 'Sumant Moolgaokar Park' },
      { label: 'District', value: 'East Singhbhum' },
      { label: 'Character', value: 'Hillside Garden Lake' },
    ],
    bestTime: 'October – March',
  },
  'maithon-dam': {
    group: 'dams-lakes-parks',
    theme: 'lake',
    era: 'Built 1957 · DVC Third Dam',
    tagline: 'Wooded islands drifting across a vast Barakar reservoir called "Mother’s Abode".',
    famousFor:
      'Built across the Barakar River under the Damodar Valley Corporation in 1957, Maithon features South Asia’s first underground hydropower station and a 65 sq km island-dotted lake.',
    history:
      'Taking its poetic name from "Mai Ka Than" (abode of Goddess Kalyaneshwari), Maithon Dam was inaugurated by Jawaharlal Nehru in 1957 as the third landmark project of the Damodar Valley Corporation (DVC). Rising 50 metres high across the Barakar River along the Jharkhand–West Bengal border, it achieved pioneering engineering renown with its underground hydroelectric power station carved directly inside rock. Today, tiny emerald islands scattered across its vast calm waters make Maithon a dream for sunset boating.',
    highlights: [
      'Inaugurated in 1957 — third major dam of the DVC network',
      'Named after the revered nearby shrine of Goddess Kalyaneshwari',
      'Houses South Asia’s first underground hydroelectric station',
      '65 sq km lake scattered with serene wooded islands and boating routes',
    ],
    facts: [
      { label: 'Completed', value: '1957' },
      { label: 'Height', value: '50 m (165 ft)' },
      { label: 'River', value: 'Barakar' },
      { label: 'District', value: 'Dhanbad' },
    ],
    bestTime: 'October – March',
  },
  'panchet-dam': {
    group: 'dams-lakes-parks',
    theme: 'lake',
    era: 'Opened 1959 · DVC Fourth Dam',
    tagline: 'Broad silver waters commanded by the dramatic dark silhouette of Panchet Hill.',
    famousFor:
      'The final first-phase Damodar Valley Corporation dam opened in 1959, framed memorably by ancient Panchet Hill and historic Panchkot fort ruins.',
    history:
      'Completed across the main Damodar River and inaugurated on December 6, 1959, Panchet Dam crowned the original four-dam flood-control vision of the Damodar Valley Corporation—transforming a river once dubbed the "Sorrow of Bengal" into a vital engine of irrigation and power. Towering behind its southern shoreline stands the brooding silhouette of Panchet Hill, home to the ancient stone remnants of the historic Panchkot royal lineage.',
    highlights: [
      'Inaugurated December 6, 1959 as the fourth Phase-1 DVC dam',
      'Spans the main Damodar River under towering Panchet Hill',
      'Near the historic ruins of the ancient Panchkot kingdom',
      'Wide breezy horizon prized for dusk views and birdwatching',
    ],
    facts: [
      { label: 'Completed', value: '1959' },
      { label: 'Height', value: '45 m (148 ft)' },
      { label: 'River', value: 'Damodar' },
      { label: 'District', value: 'Dhanbad' },
    ],
    bestTime: 'October – March',
  },
  'topchanchi-lake': {
    group: 'dams-lakes-parks',
    theme: 'lake',
    era: 'Created 1924 · Parasnath Foothills',
    tagline: 'A century-old mirror lake cradled gently beneath the mist of Parasnath Hill.',
    famousFor:
      'Constructed in 1924 to serve Jharia and Dhanbad, this tranquil foothill lake lies inside a protected sanctuary framed by Parasnath’s misty ridges.',
    history:
      'Nestled at the foot of the towering Parasnath massif along the historic Grand Trunk Road corridor, Topchanchi Lake was built in 1924 as an artificial water reservoir feeding the Jharia–Dhanbad belt. Surrounded by rolling dry-deciduous woodlands later notified as a wildlife sanctuary, its calm green embankments and century-old charm offer a quiet reflective stopover linking Dhanbad’s heritage to the sacred peak above.',
    highlights: [
      'Centenary-era artificial reservoir established in 1924',
      'Nestled directly below the misty eastern slopes of Parasnath Hill',
      'Encircled by a tranquil 8.75 sq km wildlife sanctuary forest',
      'Classic shaded embankment along the historic Grand Trunk Road belt',
    ],
    facts: [
      { label: 'Established', value: '1924' },
      { label: 'Backdrop', value: 'Parasnath Ridge' },
      { label: 'Area', value: '8.75 sq km sanctuary' },
      { label: 'District', value: 'Dhanbad' },
    ],
    bestTime: 'October – March',
  },
  'tilaiya-dam': {
    group: 'dams-lakes-parks',
    theme: 'lake',
    era: 'Inaugurated 1953 · First DVC Dam',
    tagline: 'India’s pioneering post-independence concrete dam across the sparkling Barakar.',
    famousFor:
      'Historic first dam built under the Damodar Valley Corporation in 1953, famed for its grand 36 sq km reservoir framed by quiet Koderma hills.',
    history:
      'Inaugurated on February 21, 1953 by Prime Minister Jawaharlal Nehru—who hailed such projects as the "temples of modern India"—Tilaiya Dam stands as the very first dam erected by the Damodar Valley Corporation. Built across the Barakar River in Koderma district, its concrete wall tamed monsoon floods and brought hydroelectricity to eastern India while sculpting a gleaming mountain-rimmed lake beloved for winter boating and quiet sunrise drives.',
    highlights: [
      'First dam built under the Damodar Valley Corporation (1953)',
      'Inaugurated by PM Jawaharlal Nehru on February 21, 1953',
      'Broad 36 sq km reservoir wrapped by Koderma’s mica-rich hills',
      'Popular winter sanctuary for migratory waterfowl and dawn views',
    ],
    facts: [
      { label: 'Inaugurated', value: 'Feb 21, 1953' },
      { label: 'Height', value: '30.3 m (99.3 ft)' },
      { label: 'River', value: 'Barakar' },
      { label: 'District', value: 'Koderma' },
    ],
    bestTime: 'October – March',
  },
  'konar-dam': {
    group: 'dams-lakes-parks',
    theme: 'lake',
    era: 'Completed 1955 · DVC Second Dam',
    tagline: 'Peaceful indigo waters carved into the quiet forested hills of Hazaribagh.',
    famousFor:
      'The second dam built under the Damodar Valley Corporation in 1955, treasured for its uncrowded serenity, expansive embankment, and lush mountain frame.',
    history:
      'Constructed across the Konar River—a vital tributary of the Damodar—and completed in 1955, Konar Dam followed Tilaiya as the second major milestone of the Damodar Valley Corporation. Rising nearly 49 metres in height, its long stone-faced earthen dam traps crystal-clear highland runoff against dark wooded Hazaribagh slopes, remaining refreshingly peaceful compared to busier eastern reservoirs.',
    highlights: [
      'Second landmark dam of the Damodar Valley Corporation (1955)',
      'Nearly 49 m high earthen-concrete barrier across the Konar River',
      'Uncrowded serene shoreline surrounded by dense Hazaribagh forest',
      'Classic blue-hour mirror reflections along the wide crest road',
    ],
    facts: [
      { label: 'Completed', value: '1955' },
      { label: 'Height', value: '49 m (160 ft)' },
      { label: 'River', value: 'Konar' },
      { label: 'District', value: 'Hazaribagh' },
    ],
    bestTime: 'October – March',
  },
  'hazaribagh-jheel': {
    group: 'dams-lakes-parks',
    theme: 'lake',
    era: 'Excavated 1831 · Colonial Era',
    tagline: 'Three quiet interconnected lakes mirroring Hazaribagh’s leafy nineteenth-century avenues.',
    famousFor:
      'A historic triad of tree-lined lakes dug in 1831 during the building of Hazaribagh Central Jail, now the calm heart of the town’s heritage walk.',
    history:
      'Formed in 1831 when British administrators excavated vast quantities of clay soil to construct the walls and buildings of Hazaribagh Central Jail, the rainwater-filled basins matured into a serene chain of three stepped lakes known as Hazaribagh Jheel. Framed by heritage bungalows, broad banyan avenues, and gentle evening breezes, the lake remains a cherished emblem of Hazaribagh’s calm 19th-century charm.',
    highlights: [
      'Created in 1831 during construction of Hazaribagh Central Jail',
      'Three interconnected stepped lakes fringed with heritage avenues',
      'Favoured sunset promenade for boating and quiet reflection',
      'Preserves the calm garden-town character of old Hazaribagh',
    ],
    facts: [
      { label: 'Created', value: '1831' },
      { label: 'Layout', value: '3 Interconnected Lakes' },
      { label: 'Origin', value: 'Colonial Heritage Basin' },
      { label: 'District', value: 'Hazaribagh' },
    ],
    bestTime: 'October – March',
  },
  'masanjore-dam': {
    group: 'dams-lakes-parks',
    theme: 'lake',
    era: 'Completed 1955 · Canada Dam',
    tagline: 'A towering granite wall spanning the forested Mayurakshi gorge of Santhal Pargana.',
    famousFor:
      'Affectionately called Canada Dam for Canadian assistance in its 1955 construction, Massanjore is famed for dramatic gorge walls and sweeping hill-framed waters.',
    history:
      'Completed in 1955 across the rushing Mayurakshi ("peacock-eyed") River inside a dramatic gorge near Dumka, Massanjore Dam stands apart from the DVC system as the centerpiece of the Mayurakshi Irrigation Project. Built with technical and financial assistance from the Government of Canada, it earned the enduring nickname "Canada Dam". Towering masonry ramparts frame deep blue waters backed by undulating forest hills along the Jharkhand–West Bengal corridor.',
    highlights: [
      'Built in 1955 with Canadian aid — fondly known as "Canada Dam"',
      '47.25 m high masonry wall across the Mayurakshi River gorge',
      'Dramatic hill-locked reservoir on the Santhal Pargana frontier',
      'Peaceful terraced viewpoints framing the sunlit blue basin',
    ],
    facts: [
      { label: 'Completed', value: '1955' },
      { label: 'Height', value: '47.25 m (155 ft)' },
      { label: 'River', value: 'Mayurakshi' },
      { label: 'Alias', value: 'Canada Dam' },
    ],
    bestTime: 'October – March',
  },
  'birsa-jaivik-udyan': {
    group: 'dams-lakes-parks',
    theme: 'wildlife',
    era: 'Established 1994 · 104 Hectares',
    tagline: 'A serene biological sanctuary beside Getalsud’s cool forest waters in Ormanjhi.',
    famousFor:
      'Named after tribal icon Bhagwan Birsa Munda, this expansive 104-hectare biological park blends natural sal enclosures, India’s large freshwater aquarium, and botanical trails.',
    history:
      'Opened on January 26, 1994 along the forested banks of the Getalsud reservoir in Ormanjhi, Bhagwan Birsa Biological Park (Birsa Jaivik Udyan) was conceived as a naturalistic ex-situ conservation sanctuary reflecting the rich biodiversity of Chotanagpur. Spanning over 104 hectares of undulating woodland, it shelters Royal Bengal tigers, Asiatic lions, sloth bears, Himalayan deer, and vibrant botanical gardens alongside Jharkhand’s signature freshwater fish aquarium.',
    highlights: [
      'Inaugurated January 26, 1994 across 104 hectares of natural woodland',
      'Named in honour of revered tribal leader Bhagwan Birsa Munda',
      'Naturalistic enclosures alongside the tranquil Getalsud waterfront',
      'Includes a celebrated freshwater aquarium and butterfly conservatory',
    ],
    facts: [
      { label: 'Established', value: 'Jan 26, 1994' },
      { label: 'Area', value: '104 Hectares' },
      { label: 'Location', value: 'Ormanjhi, Ranchi' },
      { label: 'Waterfront', value: 'Getalsud Basin' },
    ],
    bestTime: 'October – March',
  },
  'nakshatra-van': {
    group: 'dams-lakes-parks',
    theme: 'wildlife',
    era: 'Opened 2004 · Raj Bhavan Garden',
    tagline: 'A celestial garden where ancient Indian astronomy blooms in twenty-seven sacred trees.',
    famousFor:
      'Created opposite Raj Bhavan in Ranchi, Nakshatra Van arranges 27 sacred trees representing the 27 lunar constellations (nakshatras) of traditional Indian astrology.',
    history:
      'Conceived by the Jharkhand Forest Department with its foundation laid on November 15, 2002—the state’s foundation anniversary—and opened to the public during Van Mahotsav in 2004, Nakshatra Van translates classical Indian celestial lore into living landscape architecture. Every visitor can walk directly to the living tree corresponding to their birth nakshatra and zodiac sign while enjoying soothing medicinal groves, fountains, and serene shaded lawns.',
    highlights: [
      'Living circular grove mapping 27 constellations to 27 sacred tree species',
      'Dedicated medicinal herb gardens and tranquil central water features',
      'Foundation laid Nov 15, 2002; opened to public during Van Mahotsav 2004',
      'Calm botanical sanctuary directly opposite Jharkhand Raj Bhavan',
    ],
    facts: [
      { label: 'Opened', value: '2004' },
      { label: 'Concept', value: '27 Lunar Nakshatras' },
      { label: 'Location', value: 'Opposite Raj Bhavan, Ranchi' },
      { label: 'Developer', value: 'Jharkhand Forest Dept.' },
    ],
    bestTime: 'October – March',
  },

  // ── 4. Wildlife Sanctuaries & Forests (9) ───────────────────────────────────
  'betla-national-park': {
    group: 'wildlife-forests',
    theme: 'wildlife',
    era: 'Est. 1932 · Project Tiger 1973',
    tagline: 'One of India’s original nine tiger reserves, guarding ancient forts beneath tall sal.',
    famousFor:
      'Site of the world’s first tiger census in 1932 and home to Palamu Tiger Reserve, elephants, gaur, waterfalls, and the haunting 17th-century Palamu Forts.',
    history:
      'Betla—an acronym for Bison, Elephant, Tiger, Leopard, and Axis-axis—occupies a historic chapter in global wildlife conservation. In 1932, the world’s very first pugmark tiger census was conducted in Palamu’s dense sal forests. In 1973–74, it became one of India’s original nine Project Tiger reserves, later notified as a national park in 1986. Uniquely, Betla merges untamed Chotanagpur wilderness with Chero royal heritage, sheltering the moss-covered Palamu Forts right inside its core jungle corridor.',
    highlights: [
      'Site of the world’s first recorded tiger census in 1932',
      'One of India’s first nine Project Tiger reserves (1973–74)',
      'Over 226 sq km national park inside the larger 1,129 sq km tiger reserve',
      'Shelters elephants, gaur, sambar, sloth bears, and the twin Palamu Forts',
    ],
    facts: [
      { label: 'Census Milestone', value: '1932 (World First)' },
      { label: 'Project Tiger', value: '1973–74' },
      { label: 'National Park', value: '1986 (226 sq km)' },
      { label: 'District', value: 'Latehar' },
    ],
    bestTime: 'November – March',
  },
  'dalma-wildlife-sanctuary': {
    group: 'wildlife-forests',
    theme: 'wildlife',
    era: 'Est. 1975 · 195 sq km Ridge',
    tagline: 'Ancient volcanic ridges sheltering Jharkhand’s majestic Asiatic elephant corridor.',
    famousFor:
      'Rising dramatically above Jamshedpur, Dalma is celebrated as a vital migratory sanctuary for wild Asiatic elephants, mist-veiled hilltops, and the hilltop Shiva cave shrine.',
    history:
      'Notified in 1975 along the jagged Dalma hill range stretching north of the Subarnarekha valley, this 195 sq km sanctuary protects one of eastern India’s most ancient volcanic ridges. Historically famed for the seasonal movement of Asiatic elephant herds traveling between Jharkhand, West Bengal, and Odisha, Dalma also hosts barking deer, giant squirrels, peacocks, and the revered hilltop temple of Dalma Mai and Lord Shiva offering cloud-level vistas over Jamshedpur.',
    highlights: [
      'Notified in 1975 across 195 sq km of volcanic hill forest',
      'Premier migratory corridor for wild Asiatic elephants in eastern India',
      'Hilltop Dalma peak (~915 m) with sweeping misty sunrise panoramas',
      'Ancient forest cave shrines and tranquil dawn jungle drives',
    ],
    facts: [
      { label: 'Established', value: '1975' },
      { label: 'Area', value: '195 sq km' },
      { label: 'Max Elevation', value: '~915 m (Dalma Peak)' },
      { label: 'District', value: 'East Singhbhum' },
    ],
    bestTime: 'November – February',
  },
  'hazaribagh-wildlife-sanctuary': {
    group: 'wildlife-forests',
    theme: 'wildlife',
    era: 'Est. 1955 · 186 sq km Reserve',
    tagline: 'Ten classic watchtowers overlooking quiet sal valleys and mirror waterholes.',
    famousFor:
      'Established in 1955 across rolling deciduous hills, Hazaribagh Wildlife Sanctuary is famed for serene watchtower silhouettes, spotted deer herds, and dense sal canopies.',
    history:
      'Declared a wildlife sanctuary in 1955 in the scenic undulating uplands north of Hazaribagh town, this 186 sq km reserve occupies an altitude averaging over 600 metres. Dotted with historic salt licks, serene waterholes, and ten elevated watchtowers connected by winding forest tracks, the sanctuary long earned admiration from naturalists for its luminous early-morning mists and thriving populations of sambar, nilgai, wild boar, chital, and rich raptors.',
    highlights: [
      'Protected since 1955 across 186 sq km of rolling Chotanagpur hills',
      'Ten scenic forest watchtowers overlooking natural waterholes',
      'Home to sambar, chital, nilgai, barking deer, and diverse birdlife',
      'Cool upland microclimate averaging 615 m above sea level',
    ],
    facts: [
      { label: 'Established', value: '1955' },
      { label: 'Area', value: '186 sq km' },
      { label: 'Watchtowers', value: '10 Towers' },
      { label: 'District', value: 'Hazaribagh' },
    ],
    bestTime: 'October – March',
  },
  'palkot-wildlife-sanctuary': {
    group: 'wildlife-forests',
    theme: 'wildlife',
    era: 'Est. 1990 · Nagvanshi Heritage Belt',
    tagline: 'Ancient boulder caves and silent forests once guarding the Nagvanshi royal capital.',
    famousFor:
      'Notified in 1990 across 183 sq km in Gumla and Simdega, Palkot blends rugged wildlife hills with historic caves linked to both the Nagvanshi rulers and Ramayana lore.',
    history:
      'Stretching across granite hills between Gumla and Simdega, Palkot Wildlife Sanctuary was established on March 22, 1990 to conserve dry-deciduous forests inhabited by sloth bears, leopards, spotted deer, and porcupines. Beyond its ecology, the sanctuary sits in a deeply storied landscape: local tradition connects its towering caverns (such as Gobarsilli and Malmalpur) to the Ramayana era, while nearby Palkot village once served as the historic seat of the medieval Nagvanshi dynasty.',
    highlights: [
      'Established March 22, 1990 spanning ~183 sq km of granite ridges',
      'Rich wildlife corridor for sloth bears, jackals, deer, and raptors',
      'Steep boulder caverns steeped in Nagvanshi and Ramayana folklore',
      'Uncrowded wilderness trails across western South Chotanagpur',
    ],
    facts: [
      { label: 'Established', value: 'March 22, 1990' },
      { label: 'Area', value: '183.18 sq km' },
      { label: 'District', value: 'Gumla / Simdega' },
      { label: 'Terrain', value: 'Granite Hills & Forest' },
    ],
    bestTime: 'October – March',
  },
  'udhwa-lake-bird-sanctuary': {
    group: 'wildlife-forests',
    theme: 'lake',
    era: 'Est. 1991 · Ramsar Site 2025',
    tagline: 'Jharkhand’s first Ramsar Wetland, welcoming thousands of migratory wings along the Ganga.',
    famousFor:
      'Declared Jharkhand’s first Ramsar Wetland of International Importance on February 1, 2025, sheltering two shimmering oxbow lakes beside the mighty Ganga floodplain.',
    history:
      'Situated in Sahibganj district near the historic banks of the Ganga, Udhwa Lake Bird Sanctuary encompasses two linked backwater lakes—Pataura and Berhale—spanning 565 hectares. Established as a sanctuary in 1991 and elevated to global recognition as Jharkhand’s very first Ramsar site in February 2025, its reed beds and shallow waters serve as a critical winter refuge for migratory waterfowl arriving from Siberia, Central Asia, and the high Himalayas.',
    highlights: [
      'Jharkhand’s first Ramsar Wetland of International Importance (2025)',
      'Two serene floodplain lakes: Pataura and Berhale',
      'Winter destination for Siberian & Central Asian migratory birds',
      'Historic link to the ancient Rajmahal – Ganga river corridor',
    ],
    facts: [
      { label: 'Sanctuary Est.', value: '1991' },
      { label: 'Ramsar Status', value: 'February 1, 2025' },
      { label: 'Area', value: '5.65 sq km (565 ha)' },
      { label: 'District', value: 'Sahibganj' },
    ],
    bestTime: 'November – February',
  },
  'lawalong-wildlife-sanctuary': {
    group: 'wildlife-forests',
    theme: 'wildlife',
    era: 'Est. 1978 · Chatra Plateau',
    tagline: 'Rugged wooded ravines and quiet river valleys flanking the historic Chotanagpur frontier.',
    famousFor:
      'Established in 1978 across over 207 sq km in Chatra district, Lawalong safeguards dry-deciduous woodlands rich in ungulates, wild birds, and unspoiled streams.',
    history:
      'Notified on August 7, 1978 along the southwestern forested rim of Chatra district bordering Palamu, Lawalong Wildlife Sanctuary forms a vital ecological bridge across Jharkhand’s northern plateau. Carved by rocky rivulets and rolling ridges of sal, bamboo, and mahua, it shelters sambar, spotted deer, nilgai, wild boar, and sloth bears—preserving an authentic quietness treasured by field ecologists.',
    highlights: [
      'Protected since August 7, 1978 across ~207–211 sq km',
      'Crucial ecological corridor linking Chatra and Palamu forest belts',
      'Lush mahua, sal, and bamboo canopy supporting diverse mammals & birds',
      'Secluded rural landscapes free from commercial resort sprawl',
    ],
    facts: [
      { label: 'Established', value: 'Aug 7, 1978' },
      { label: 'Area', value: '~211 sq km' },
      { label: 'District', value: 'Chatra' },
      { label: 'Habitat', value: 'Dry Deciduous & Bamboo' },
    ],
    bestTime: 'October – March',
  },
  'koderma-wildlife-sanctuary': {
    group: 'wildlife-forests',
    theme: 'wildlife',
    era: 'Est. 1985 · 150.62 sq km',
    tagline: 'Dry deciduous ridges sweeping quietly down from the historic mica hills to the plains.',
    famousFor:
      'Protected since 1985 across 150.62 sq km in northern Jharkhand, offering quiet sal-and-bamboo forests rich in birds, sloth bears, and serene hillside vistas.',
    history:
      'Notified in 1985 across the picturesque northern escarpment of Koderma district near the Jharkhand–Bihar border, this 150.62 sq km sanctuary protects woodlands historically famed for glittering subterranean mica deposits. Rolling slopes of sal, kendu, palash, and bamboo glow fiery amber during spring blossoms and shelter sambar, spotted deer, hyenas, sloth bears, and vibrant woodland birds.',
    highlights: [
      'Notified in 1985 covering 150.62 sq km of northern hills',
      'Springtime forest floor glowing with crimson palash blossoms',
      'Vital watershed framing the northern rim of the Chotanagpur plateau',
      'Peaceful eco-trails near Tilaiya Dam and Dhwajadhari Hill',
    ],
    facts: [
      { label: 'Established', value: '1985' },
      { label: 'Area', value: '150.62 sq km' },
      { label: 'District', value: 'Koderma' },
      { label: 'Flora', value: 'Sal, Palash & Bamboo' },
    ],
    bestTime: 'October – March',
  },
  'mahuadanr-wolf-sanctuary': {
    group: 'wildlife-forests',
    theme: 'wildlife',
    era: 'Est. 1976 · India’s Only Wolf Reserve',
    tagline: 'A singular 63 sq km grassland-forest refuge dedicated to the elusive Indian grey wolf.',
    famousFor:
      'Established on June 23, 1976 in the serene Chechari Valley of Latehar, Mahuadanr is India’s first and only wildlife sanctuary dedicated specifically to the Indian grey wolf.',
    history:
      'Nestled within the lush bowl-shaped Chechari Valley surrounded by Netarhat’s lofty ridges, Mahuadanr Wolf Sanctuary was notified on June 23, 1976 following pioneering ecological studies documenting healthy breeding packs of *Canis lupus pallipes* (Indian grey wolf) in its rocky dens and scrubland valleys. Spanning roughly 63.25 sq km, it stands as one of India’s rarest single-species conservation successes, harmoniously tucked amidst indigenous villages and quiet mountain streams.',
    highlights: [
      'India’s first and only sanctuary dedicated to the Indian grey wolf',
      'Notified June 23, 1976 across 63.25 sq km in the Chechari Valley',
      'Dramatic bowl valley ringed by towering Netarhat highland cliffs',
      'Rare grassland-and-scrubland denning habitat for endangered packs',
    ],
    facts: [
      { label: 'Established', value: 'June 23, 1976' },
      { label: 'Area', value: '63.25 sq km' },
      { label: 'Flagship Species', value: 'Indian Grey Wolf' },
      { label: 'District', value: 'Latehar' },
    ],
    bestTime: 'November – March',
  },
  'saranda-forest': {
    group: 'wildlife-forests',
    theme: 'wildlife',
    era: '820 sq km · "Land of 700 Hills"',
    tagline: 'Asia’s largest contiguous sal forest rippling endlessly across seven hundred misty peaks.',
    famousFor:
      'Sprawling across 820 sq km in West Singhbhum, Saranda is celebrated as Asia’s largest sal forest and the ancestral homeland of the Ho community.',
    history:
      'Derived from the Ho word "Seren" (seven hundred) and "Da" (water/hills), Saranda unfolds across roughly 820 square kilometres of emerald ridges in southwestern Jharkhand, with a core wildlife sanctuary covering over 314 sq km. Ancient sal trees rise so straight and thickly overhead that early travellers described forest corridors where midday felt like gentle twilight. Beyond sheltering wild elephants, giant squirrels, and flying lizards, Saranda cradles centuries-old Ho cultural stewardship and the towering crests of Kiriburu and Meghahatuburu.',
    highlights: [
      'Asia’s largest dense sal forest spanning ~820 sq km',
      'Poetically celebrated as the "Land of Seven Hundred Hills"',
      'Vital elephant habitat linking Jharkhand, Odisha, and Chhattisgarh',
      'Deep ancestral ecological bond with indigenous Ho communities',
    ],
    facts: [
      { label: 'Total Spread', value: '~820 sq km' },
      { label: 'Core Sanctuary', value: '~314.65 sq km' },
      { label: 'Dominant Tree', value: 'Shorea robusta (Sal)' },
      { label: 'District', value: 'West Singhbhum' },
    ],
    bestTime: 'October – March',
  },
};
