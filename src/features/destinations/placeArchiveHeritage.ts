import type { PlaceDossier } from './placeThemes';

/**
 * Curated historical, spiritual, and archaeological dossiers for:
 * - Temples & Pilgrimage Centers (14)
 * - Historical, Cultural & Archaeological Sites (8)
 * - Additional pre-existing Jharkhand destinations so every route feels rich
 */
export const PLACE_ARCHIVE_HERITAGE: Record<string, PlaceDossier> = {
  // ── 5. Temples & Pilgrimage Centers (14) ────────────────────────────────────
  'baidyanath-dham': {
    group: 'temples-pilgrimage',
    theme: 'temple',
    era: '1596 CE Structure · Ancient Jyotirlinga',
    tagline: 'One of India’s twelve sacred Jyotirlingas, glowing with timeless devotion in Deoghar.',
    famousFor:
      'Revered simultaneously as a Jyotirlinga and a Shakti Peeth, Baba Baidyanath Dham draws millions of saffron-clad Kanwariya pilgrims every Shravan.',
    history:
      'Set in the ancient sanctuary town of Deoghar ("Abode of the Gods"), Baidyanath Dham enshrines the revered Kamna Lingam—one of the twelve sacred Jyotirlingas of Lord Shiva—and is honoured in the Shakta tradition as a Shakti Peeth where Goddess Sati’s heart is believed to have fallen. Sacred legend recounts how Ravana performed intense penance here, offering his heads one by one before Lord Shiva appeared as a healer (*Vaidya*). The towering lotus-crowned main sanctum seen today was rebuilt in 1596 by King Puran Mal of Gidhaur, anchoring a courtyard of twenty-two historic temples.',
    highlights: [
      'Rare dual distinction as both Jyotirlinga and Shakti Peeth',
      '72 ft tall main shrine rebuilt in 1596 by King Puran Mal of Gidhaur',
      'Sacred complex uniting 22 shrines linked by crimson threads to Parvati Temple',
      'Global focus of the month-long Shravani Mela barefoot pilgrimage',
    ],
    facts: [
      { label: 'Tradition', value: 'Jyotirlinga & Shakti Peeth' },
      { label: 'Rebuilt', value: '1596 CE (Raja Puran Mal)' },
      { label: 'Complex', value: '22 Temples' },
      { label: 'District', value: 'Deoghar' },
    ],
    bestTime: 'October – March (Shravan in Jul–Aug)',
  },
  'baba-basukinath-dham': {
    group: 'temples-pilgrimage',
    theme: 'temple',
    era: 'Revered 17th-Century Lineage',
    tagline: 'The sacred "court of Baba" completing the timeless pilgrimage from Deoghar.',
    famousFor:
      'Twin spiritual culmination of Deoghar’s Baidyanath pilgrimage, deeply cherished across eastern India as the ancient shrine of Basukinath Mahadeva.',
    history:
      'Located in Dumka district roughly 43 km from Deoghar, Basukinath Dham holds an indispensable place in the spiritual circuit of Santhal Pargana: tradition holds that a pilgrimage to Baba Baidyanath remains incomplete without offering prayers here. Its history is intertwined with both Hindu mythology of the churning ocean (*Samudra Manthan*, invoking the serpent king Vasuki) and regional heritage remembering Basuki Tatme, a devout tribal farmer who first uncovered the sacred lingam in dense forest centuries ago.',
    highlights: [
      'Essential second shrine completing the Baidyanath Dham pilgrimage',
      'Known affectionately as the "Court of Lord Shiva" (Faujdari Baba)',
      'Honours regional folk memory of devotee Basuki Tatme',
      'Luminous brass-lamp evening aarti across the serene temple tank',
    ],
    facts: [
      { label: 'Deity', value: 'Lord Shiva (Basukinath)' },
      { label: 'Circuit', value: 'Baidyanath – Basukinath' },
      { label: 'Festival', value: 'Shravani Mela & Maha Shivaratri' },
      { label: 'District', value: 'Dumka' },
    ],
    bestTime: 'October – March',
  },
  'shikharji-jain-temples': {
    group: 'temples-pilgrimage',
    theme: 'temple',
    era: '8th Century BCE Sacred Peak',
    tagline: 'White marble tonks gleaming silently along the skyward crest of Sammed Shikharji.',
    famousFor:
      'The most revered tirtha (pilgrimage) in Jainism, where twenty of the twenty-four Tirthankaras attained nirvana along windswept forested mountain crags.',
    history:
      'Beginning at the tranquil marble dharma-shalas of Madhuban in the foothills of Giridih, the sacred Sammed Shikharji pilgrimage weaves roughly 27 kilometres over forested ridges and stone steps across Parasnath Hill. Twenty-four sculpted white marble shrines (*tonks*)—including the supreme peak dedicated to Lord Parshvanatha (the 23rd Tirthankara, 8th century BCE) and the monumental Jal Mandir—mark places of meditation and liberation revered continuously for millennia across Digambara and Shvetambara traditions.',
    highlights: [
      'Sanctifies the moksha sites of 20 out of 24 Jain Tirthankaras',
      '27 km barefoot mountain circuit starting from historic Madhuban',
      'Glistening white marble tonks resting against dawn clouds',
      'Iconic Jal Mandir and serene 20th-century reconstructed shrines',
    ],
    facts: [
      { label: 'Tradition', value: 'Digambara & Shvetambara Jain' },
      { label: 'Tirthankaras', value: '20 Attained Moksha' },
      { label: 'Elevation', value: '1,365 m (Summit Tonk)' },
      { label: 'District', value: 'Giridih' },
    ],
    bestTime: 'October – March',
  },
  'rajrappa-temple': {
    group: 'temples-pilgrimage',
    theme: 'temple',
    era: 'Ancient Shakti Peeth · Tantric Seat',
    tagline: 'A crimson-pillared Shakti sanctuary poised dramatically above two meeting rivers.',
    famousFor:
      'One of India’s most renowned Shakti Peeths dedicated to Goddess Chhinnamasta, celebrated for its fearless iconography and striking river-confluence setting.',
    history:
      'Perched dramatically on stone cliffs where the rushing Bhairavi River leaps directly into the Damodar gorge, Rajrappa has drawn Tantric seekers, devotees, and historians for centuries. Its main temple honours Maa Chhinnamasta—one of the ten Mahavidyas symbolizing selfless sacrifice and the perpetual cycle of creation and dissolution. Carved stone gateways, centuries-old ritual drums, and the surrounding cluster of Mahavidya and Surya shrines echo strong architectural kinship with Odisha and eastern Tantric traditions.',
    highlights: [
      'Revered Shakti Peeth dedicated to Goddess Chhinnamasta (Mahavidya)',
      'Dramatic cliffside perch directly over the Bhairavi–Damodar confluence',
      'Surrounded by shrines to the ten Mahavidyas and Sun God',
      'Atmospheric evening aarti accompanied by temple bells and river roar',
    ],
    facts: [
      { label: 'Tradition', value: 'Shakti Peeth (Mahavidya)' },
      { label: 'Confluence', value: 'Bhairavi & Damodar' },
      { label: 'Architecture', value: 'Eastern Tantric Style' },
      { label: 'District', value: 'Ramgarh' },
    ],
    bestTime: 'October – March',
  },
  'jagannath-temple-ranchi': {
    group: 'temples-pilgrimage',
    theme: 'temple',
    era: 'Built 1691 CE · Nagvanshi Era',
    tagline: 'A seventeenth-century Kalinga-style sentinel crowning a serene Ranchi hilltop.',
    famousFor:
      'Built in 1691 by Nagvanshi King Ani Nath Shahdeo in the exact spirit of Puri’s Jagannath Temple, celebrated for its monumental hilltop Rath Yatra.',
    history:
      'Commanding panoramic views over southern Ranchi from a 100-foot hillock in Dhurwa, the Jagannath Temple was constructed in 1691 CE by King Ani Nath Shahdeo of Barkagarh—a devoted ruler of the historic Nagvanshi lineage. Deeply inspired by the grand temple of Puri in Odisha, its white stone shikhara and carved halls shelter Lord Jagannath, Balabhadra, and Subhadra. After parts of the centuries-old edifice collapsed in 1990, master artisans lovingly rebuilt it in traditional stone by 1992 while honouring its exact 17th-century heritage.',
    highlights: [
      'Commissioned in 1691 CE by Nagvanshi king Ani Nath Shahdeo',
      'Kalinga architectural silhouette echoing Puri’s iconic shrine',
      'Hosts Ranchi’s grand annual Rath Yatra drawing tens of thousands',
      'Sweeping twilight horizon across Dhurwa and Hatia plateau',
    ],
    facts: [
      { label: 'Founded', value: '1691 CE (Rebuilt 1992)' },
      { label: 'Patron', value: 'King Ani Nath Shahdeo' },
      { label: 'Style', value: 'Kalinga / Puri-Inspired' },
      { label: 'District', value: 'Ranchi' },
    ],
    bestTime: 'October – March (Rath Yatra Jun–Jul)',
  },
  'pahari-mandir': {
    group: 'temples-pilgrimage',
    theme: 'temple',
    era: '1857 Freedom Site · Shrine c. 1905',
    tagline: '468 stone steps uniting sacred devotion to Lord Shiva with India’s freedom struggle.',
    famousFor:
      'Historically known as "Phansi Tongri" (Hanging Hill), Pahari Mandir is India’s first temple where the National Tricolour is hoisted alongside sacred flags.',
    history:
      'Rising 350 feet above Ranchi Lake in the heart of the capital, this ancient hill—known in Mundari as Richi Buru—bears a solemn colonial history: during the 1857 uprising and independence movement, British authorities hanged numerous freedom fighters at its summit, earning it the grim name *Phansi Tongri*. In the early 1900s, a shrine to Lord Shiva (*Pahari Baba*) was consecrated at the crest. On August 15, 1947, freedom fighter K.C. Das unfurled the Indian Tricolour here to honour the martyrs, establishing a proud patriotic tradition honoured every Independence and Republic Day.',
    highlights: [
      '468 climbing steps rising 350 ft directly above historic Ranchi Lake',
      'Former 1857 martyrdom site historically known as "Phansi Tongri"',
      'First temple in India where the National Tricolour is ceremonially hoisted',
      'Unrivalled 360-degree skyline sunrise overlooking all of Ranchi',
    ],
    facts: [
      { label: 'Elevation', value: '652 m (2,140 ft)' },
      { label: 'Steps', value: '468 Stone Steps' },
      { label: 'Historic Name', value: 'Phansi Tongri / Richi Buru' },
      { label: 'District', value: 'Ranchi' },
    ],
    bestTime: 'October – March',
  },
  'sun-temple-bundu': {
    group: 'temples-pilgrimage',
    theme: 'temple',
    era: 'Consecrated July 10, 1994',
    tagline: 'A gleaming stone chariot drawn by seven rearing horses across Bundu’s calm sky.',
    famousFor:
      'Crafted as a monumental celestial chariot of Lord Surya with eighteen carved wheels and seven galloping horses, rising above a serene Chhath Puja pond.',
    history:
      'Nestled along the scenic Ranchi–Jamshedpur highway at Edalhatu near Bundu, the Surya Mandir was envisioned and built by the charitable trust Sanskriti Vihar led by Shri Sita Ram Maroo. Its foundation stone was laid on October 24, 1991, and the presiding Sun deity was consecrated on July 10, 1994. Echoing the timeless Konark chariot idiom in luminous white marble and warm sandstone, the temple’s 18 oversized wheels and 7 life-sized horses create a memorable silhouette mirrored in the adjoining sacred pond—especially luminous during Chhath Puja.',
    highlights: [
      'Architectural tribute to the celestial chariot of Lord Surya',
      'Features 18 intricately carved wheels and 7 life-sized galloping horses',
      'Consecrated on July 10, 1994 by Sanskriti Vihar trust',
      'Reflective sacred pond glowing brightly during Chhath Puja',
    ],
    facts: [
      { label: 'Consecrated', value: 'July 10, 1994' },
      { label: 'Design', value: '18 Wheels · 7 Horses' },
      { label: 'Location', value: 'Bundu (NH-33 / NH-43)' },
      { label: 'District', value: 'Ranchi' },
    ],
    bestTime: 'October – March',
  },
  'deori-mandir': {
    group: 'temples-pilgrimage',
    theme: 'temple',
    era: '10th–12th Century CE · Mortar-Free',
    tagline: 'Seven centuries of interlocking stone where Brahmin and tribal priests worship together.',
    famousFor:
      'A 700-year-old interlocking mortar-free shrine housing a rare 16-armed idol of Goddess Durga, celebrated for shared rituals led jointly by Pahan tribal priests and Brahmins.',
    history:
      'Standing in Diuri village near Tamar along the Ranchi–Jamshedpur road, Deori Mandir dates back roughly seven centuries to the 10th–12th century CE. Legend credits the King of Tamar with building the original sanctum by carefully stacking immense stone blocks completely without mortar, cement, or binding lime. Out of reverence for a regional belief warning against altering the original stonework, newer protective domes were thoughtfully raised around the untouched inner shrine. Today, Deori remains a shining emblem of Jharkhand’s syncretic harmony, with traditional tribal *Pahans* performing core prayers alongside Brahmin priests.',
    highlights: [
      'Ancient mortar-free interlocking stone sanctum dating ~700 years',
      'Rare 16-armed ("Solha Bhuji") idol of Goddess Durga',
      'Unique shared liturgy led jointly by tribal Pahans and Brahmin priests',
      'Beloved modern pilgrimage landmark along the Tamar corridor',
    ],
    facts: [
      { label: 'Period', value: '10th–12th Century CE' },
      { label: 'Masonry', value: 'Dry Interlocking Stone' },
      { label: 'Deity', value: '16-Armed Maa Durga' },
      { label: 'District', value: 'Ranchi (Tamar)' },
    ],
    bestTime: 'October – March',
  },
  'bhadrakali-temple-itkhori': {
    group: 'temples-pilgrimage',
    theme: 'temple',
    era: '9th–10th Century CE · Tri-Faith Hub',
    tagline: 'A luminous riverbank sanctuary where Hindu, Buddhist, and Jain legacies meet in stone.',
    famousFor:
      'One of India’s rare tri-religion pilgrimage complexes uniting Maa Bhadrakali, the Sahasralinga Mahadev, Buddhist votive stupas, and Jain Tirthankara footprints.',
    history:
      'Resting quietly beside the Mohani River at Itkhori in Chatra district, the Maa Bhadrakali complex houses a striking black-stone image of the Goddess carved during the Pala period (9th–10th century CE) during the reign of King Mahendra Pala II. Local Buddhist legend links the very name "Itkhori" to *It-Khoi* ("here I lost it"), recalling Prince Siddhartha’s silent meditation here before enlightenment. Excavations inside the complex also revealed the famous monolith *Sahasralinga* (a thousand-and-eight miniature Shiva lingams), a Pala Buddhist stupa, and sacred relics honouring the 10th Jain Tirthankara Sitalnath.',
    highlights: [
      'Rare convergence of Hindu, Buddhist, and Jain sacred heritage',
      'Pala-era black basalt idol of Maa Bhadrakali (9th–10th c. CE)',
      'Remarkable carved Sahasralinga (1,008 miniature Shiva lingams)',
      'Site of the revered annual Itkhori Mahotsav cultural festival',
    ],
    facts: [
      { label: 'Era', value: '9th–10th Century CE (Pala)' },
      { label: 'Faiths', value: 'Hindu · Buddhist · Jain' },
      { label: 'River', value: 'Mohani' },
      { label: 'District', value: 'Chatra' },
    ],
    bestTime: 'October – March',
  },
  'kauleshwari-devi-temple': {
    group: 'temples-pilgrimage',
    theme: 'temple',
    era: 'Ancient Kolhua Hill · Tri-Faith',
    tagline: 'A 1,575-foot skyward sanctuary honoured alike by Shakta, Buddhist, and Jain pilgrims.',
    famousFor:
      'Perched atop Kolhua Hill near Hunterganj, Kauleshwari is celebrated as a revered Shakti Peeth beside ancient rock-cut Jain Tirthankara caves and Buddhist meditation relics.',
    history:
      'Rising dramatically above Chatra’s northern frontier, Kolhua Hill has been revered across millennia as an unbroken haven of ascetic contemplation. Hindu tradition honours the summit shrine of Maa Kauleshwari Devi as a Shakti Peeth protecting lineage (*kul*), while recalling legends of Lord Rama and the Pandavas pausing on the flat crest known as *Akash Lochan* ("Sky Eye"). For Jains, rock-cut caves and sacred footprints (*charan paduka*) connect the hill directly to the 10th Tirthankara Sitalnath and the 23rd Tirthankara Parshvanatha. Buddhist stone reliefs nearby complete this extraordinary tapestry of coexistence.',
    highlights: [
      'Revered summit Shakti Peeth atop 1,575 ft Kolhua Hill',
      'Rock-cut Digambar Jain caves & footprints of Sitalnath & Parshvanatha',
      'Early Buddhist sculptures echoing ancient regional monastic routes',
      'Panoramic "Akash Lochan" viewpoint sweeping over Chatra & Gaya',
    ],
    facts: [
      { label: 'Elevation', value: '480 m (1,575 ft)' },
      { label: 'Hill Name', value: 'Kolhua Hill' },
      { label: 'Faiths', value: 'Shakta · Jain · Buddhist' },
      { label: 'District', value: 'Chatra' },
    ],
    bestTime: 'October – March',
  },
  'luguburu-ghantabari': {
    group: 'temples-pilgrimage',
    theme: 'temple',
    era: 'Ancient Santhal Spiritual Capital',
    tagline: 'The sacred mountain parliament where Lugu Baba codified Santhal heritage and Sarna faith.',
    famousFor:
      'The supreme spiritual pilgrimage centre of the Santhal community worldwide, drawing lakhs of devotees every Kartik Purnima to the foot of Lugu Hill in Bokaro.',
    history:
      'Set beneath the soaring misty crest of Lugu Pahar at Lalpania in Bokaro district, Luguburu Ghantabari Dhoromgarh holds timeless reverence in Santhal oral history reaching back to the ancient *Sosnok’ Jug*. Tradition holds that the ancestral sage Lugu Baba convened a historic twelve-year assembly (*Dorbar*) here, laying down the Santhal social code, customary governance, lifecycle rituals, and indigenous Sarna philosophy. High up the rugged forested slope waits *Ghiri Dolan*, the sacred natural meditation cave. Each Kartik Purnima, the Government of Jharkhand honours the gathering as a vibrant State Festival uniting indigenous pilgrims from across India, Nepal, and Bangladesh.',
    highlights: [
      'Supreme international pilgrimage centre of the Santhal community',
      'Site of Lugu Baba’s legendary 12-year ancestral Dorbar council',
      'Sacred hilltop cave shrine (Ghiri Dolan) reached via forest trek',
      'Recognised State Festival gathering every Kartik Purnima full moon',
    ],
    facts: [
      { label: 'Tradition', value: 'Santhal / Sarna Faith' },
      { label: 'Annual Event', value: 'Kartik Purnima (Nov)' },
      { label: 'Recognition', value: 'Jharkhand State Festival' },
      { label: 'District', value: 'Bokaro (Lalpania)' },
    ],
    bestTime: 'October – February (Kartik Purnima)',
  },
  'bhubaneshwari-temple': {
    group: 'temples-pilgrimage',
    theme: 'temple',
    era: 'Founded 1978 · Telco Crest',
    tagline: 'A gleaming South-Indian gopuram crowning Jamshedpur’s eastern twilight horizon.',
    famousFor:
      'Perched atop a leafy 500-foot hill in Telco Colony, this radiant temple dedicated to Goddess Bhubaneshwari unites classic Dravidian architecture with panoramic views over Jamshedpur.',
    history:
      'Conceived in 1978 under the spiritual guidance of Swami Ranga Rajan Ji Maharaj, the Bhubaneshwari Temple rises cleanly atop an elevated forested ridge overlooking eastern Jamshedpur and neighbouring Hudco Lake. Crafted in graceful southern temple idioms unusual in Chotanagpur, its luminous sanctum honours Goddess Bhubaneshwari—one of the ten Mahavidyas revered as the sovereign mistress of the universe. Peaceful twilight winds and sweeping city views have made it one of Kolhan’s most calming evening sanctuaries.',
    highlights: [
      'Construction begun in 1978 under Swami Ranga Rajan Ji Maharaj',
      'Graceful hilltop sanctuary overlooking Telco, Hudco Lake & Dalma ridge',
      'Dedicated to Goddess Bhubaneshwari, sovereign Mahavidya deity',
      'Distinctive calm terrace framing Jamshedpur’s sunset skyline',
    ],
    facts: [
      { label: 'Founded', value: '1978' },
      { label: 'Setting', value: 'Telco Hill (~500 ft)' },
      { label: 'Deity', value: 'Maa Bhubaneshwari' },
      { label: 'District', value: 'East Singhbhum' },
    ],
    bestTime: 'October – March',
  },
  'naulakha-temple': {
    group: 'temples-pilgrimage',
    theme: 'temple',
    era: 'Built 1940–1948 · ₹9 Lakh Grant',
    tagline: 'A soaring 146-foot marble sanctuary sculpted in serene Belur Math grace.',
    famousFor:
      'Named for the nine lakh rupees donated by Rani Charushila Devi of Kolkata, this radiant Radha-Krishna shrine recalls the iconic symmetry of Ramakrishna’s Belur Math.',
    history:
      'Rising 146 feet amidst peaceful gardens roughly 2 km from Baidyanath Dham, Naulakha Mandir owes its name and origin to the extraordinary generosity of Rani Charushila Devi of Kolkata’s Pathuriaghata royal lineage. Guided spiritually by Swami Balananda Brahmachari after enduring personal tragedy, she donated nine lakh (*nau-lakh*) rupees to erect this radiant monument beginning in 1940 and consecrated in 1948. Blending Hindu, Mughal, and European dome proportions in the unmistakable spirit of Belur Math, its quiet white marble halls offer serene respite from Deoghar’s bustling lanes.',
    highlights: [
      'Funded by Rani Charushila Devi’s historic ₹9 lakh donation (1940–1948)',
      '146 ft architectural elegance inspired directly by Kolkata’s Belur Math',
      'Dedicated to Radha-Krishna with serene marble halls and floral gardens',
      'Tranquil spiritual counterbalance close to Baba Baidyanath Dham',
    ],
    facts: [
      { label: 'Built', value: '1940 – 1948' },
      { label: 'Height', value: '44.5 m (146 ft)' },
      { label: 'Patron', value: 'Rani Charushila Devi' },
      { label: 'District', value: 'Deoghar' },
    ],
    bestTime: 'October – March',
  },
  tapovan: {
    group: 'temples-pilgrimage',
    theme: 'temple',
    era: 'Ancient Meditation Caves',
    tagline: 'Quiet forest caverns once sheltering sage Valmiki beneath Deoghar’s sunlit boulders.',
    famousFor:
      'A serene hilltop retreat of natural granite caves and ancient Shiva shrines, celebrated as the quiet hermitage of sage Valmiki and 20th-century mystic Balananda Brahmachari.',
    history:
      'Located 10 km southeast of Deoghar, Tapovan—literally "forest of penance"—combines striking stacked boulder formations with profound spiritual calm. Regional epics associate its deepest cave with Sage Valmiki, who is said to have meditated here while composing portions of the Ramayana. In the 20th century, the revered ascetic Swami Balananda Brahmachari revived Tapovan as a living sanctuary of contemplation, drawing seekers to its winding rock passages, hilltop Taponath Mahadeva temple, and wide pastoral vistas.',
    highlights: [
      'Ancient boulder cave shrines linked to Sage Valmiki’s penance',
      'Spiritual hermitage revitalized by Swami Balananda Brahmachari',
      'Shaded granite hilltop topped by Taponath Mahadeva temple',
      'Scenic quiet rock-climbing trails overlooking eastern Jharkhand',
    ],
    facts: [
      { label: 'Meaning', value: 'Forest of Penance' },
      { label: 'Key Shrine', value: 'Taponath Mahadeva' },
      { label: 'Distance', value: '10 km SE of Deoghar' },
      { label: 'District', value: 'Deoghar' },
    ],
    bestTime: 'October – March',
  },

  // ── 6. Historical, Cultural & Archaeological Sites (8) ──────────────────────
  'palamu-forts': {
    group: 'historical-archaeological',
    theme: 'royal',
    era: '1658–1674 CE · Chero Dynasty',
    tagline: 'Twin jungle citadels preserving the sculpted stone gateway of a proud Chero golden age.',
    famousFor:
      'Two evocative 17th-century hilltop forts rising amidst Betla’s sal forest, famed for the intricately carved Nagpuri Gate installed by Chero King Maharaja Medini Rai.',
    history:
      'Rising dramatically along the forested banks of the Auranga River inside the Palamu Tiger Reserve belt, the Old Fort (*Purana Qila*) and New Fort (*Naya Qila*) stand as the finest military monuments of the Chero dynasty. Maharaja Medini Rai (reigned 1658–1674)—remembered fondly in local lore as a benevolent golden-age ruler—built the commanding New Fort higher up the ridge. After defeating the Nagvanshi forces at Doisa (Navratangarh), Medini Rai famously carried back their monumental carved stone entrance, the celebrated **Nagpuri Gate**, and set it proudly into the Palamu citadel before subsequent Mughal campaigns under Daud Khan transformed the region.',
    highlights: [
      'Twin Old & New hill citadels of the 17th-century Chero dynasty',
      'Built during the golden reign of Maharaja Medini Rai (1658–1674)',
      'Features the exquisite 40-foot-tall carved Nagpuri Gate trophy',
      'Atmospheric moss-clad arches rising directly out of Betla’s sal canopy',
    ],
    facts: [
      { label: 'Period', value: '1658 – 1674 CE' },
      { label: 'Dynasty', value: 'Chero (Medini Rai)' },
      { label: 'Iconic Feature', value: 'Carved Nagpuri Gate' },
      { label: 'District', value: 'Latehar / Palamu Belt' },
    ],
    bestTime: 'October – March',
  },
  'maluti-temples': {
    group: 'historical-archaeological',
    theme: 'heritage',
    era: '17th–19th Century · 72 Surviving Shrines',
    tagline: 'A remarkable village gallery of miniature terracotta temples frozen in golden dusk.',
    famousFor:
      'Home to 72 surviving intricately carved Bengal-style terracotta temples built between the 17th and 19th centuries by the Baj Basanta dynasty instead of royal palaces.',
    history:
      'Hidden on the quiet Jharkhand–West Bengal border in Dumka district, the village of Maluti preserves one of India’s most astonishing clusters of terracotta art. According to celebrated history, the Baj Basanta dynasty began when a humble Brahmin scholar named Basanta caught and returned a prized escaped hawk (*baj*) belonging to Sultan Alauddin Husain Shah of Gaur, receiving Maluti as a tax-free estate in reward. Rather than building lavish personal palaces, successive generations of the devout royal family dedicated their wealth to raising **108 miniature brick temples** carved with delicate terracotta reliefs depicting the Ramayana, Mahabharata, and Goddess Maulikshya—of which 72 grace the village lanes today.',
    highlights: [
      '72 surviving temples (from an original 108) across a single village',
      'Built by the Baj Basanta royal lineage (17th–19th centuries)',
      'Intricate baked-clay reliefs illustrating Ramayana & Mahabharata epics',
      'Presided over by the revered family shrine of Goddess Maulikshya',
    ],
    facts: [
      { label: 'Period', value: '17th – 19th Century CE' },
      { label: 'Surviving', value: '72 of 108 Temples' },
      { label: 'Dynasty', value: 'Baj Basanta' },
      { label: 'District', value: 'Dumka' },
    ],
    bestTime: 'October – March',
  },
  navratangarh: {
    group: 'historical-archaeological',
    theme: 'royal',
    era: '1636–1640 CE · ASI Monument',
    tagline: 'The diamond-ransomed royal capital of the Nagvanshi kings rising from quiet green moats.',
    famousFor:
      'Constructed by 45th Nagvanshi King Durjan Shah after winning freedom from Mughal captivity, Navratangarh (Doisa Garh) is a Monument of National Importance famed for its five-storeyed palace ruins.',
    history:
      'Located in Sisai block of Gumla district, Navratangarh—also known as Doisa Garh—became the fortified capital of the ancient Nagvanshi dynasty between 1636 and 1640 CE. Its builder, the 45th king **Durjan Shah**, had been imprisoned in Gwalior Fort by Mughal Emperor Jahangir for withholding tribute—until he famously earned freedom for himself and fellow captive princes by proving his unmatched eye for distinguishing genuine diamonds. Upon returning home, he shifted his seat from Khukhragarh to naturally sheltered Doisa, raising a grand five-storeyed (traditionally recalled as nine-storeyed) palace encircled by deep moats, courts, secret bathing tunnels, treasury chambers, and inscribed 17th-century shrines. It was protected by the Archaeological Survey of India in 2009.',
    highlights: [
      'Monument of National Importance protected by the ASI since 2009',
      'Raised (1636–1640) by King Durjan Shah after Gwalior Fort diamond test',
      'Multi-storeyed stone palace complex with deep moat & royal court ruins',
      'Inscribed late-17th-century Jagannath and Durga temples on site',
    ],
    facts: [
      { label: 'Built', value: '1636 – 1640 CE' },
      { label: 'Founder', value: 'King Durjan Shah' },
      { label: 'Protection', value: 'ASI National Monument (2009)' },
      { label: 'District', value: 'Gumla (Sisai)' },
    ],
    bestTime: 'October – March',
  },
  'hargaddi-chokahatu-megaliths': {
    group: 'historical-archaeological',
    theme: 'prehistoric',
    era: 'Living Megalithism · Centuries Old',
    tagline: 'Seven acres of silent ancestral stones in the Mundari "Land of Mourning".',
    famousFor:
      'One of India’s largest living megalithic sites, containing over 7,000 ancestral Munda dolmens, burial slabs (*sasandiris*), and standing menhirs still honoured today.',
    history:
      'Derived from the Mundari words for "Land of Mourning", Hargaddi Chokahatu in the Tamar–Sonahatu belt of Ranchi district preserves an extraordinary phenomenon rare anywhere on Earth: **living megalithism**. Spread across roughly seven acres, early colonial records by T.F. Peppe and Colonel E.T. Dalton (published in the *Journal of the Asiatic Society of Bengal* in 1873) documented upwards of 7,000 to 8,000 stone dolmens, flat capstones, and towering menhirs (*birdiri*). Later studied deeply by anthropologist S.C. Roy, these *sasandiris* serve as active family memorial stones where Munda communities continue placing ancestral remains—an unbroken bridge between prehistoric stone craft and living heritage.',
    highlights: [
      'Over 7,000–8,000 documented stone dolmens, circles, and menhirs',
      'Rare example of unbroken "living megalithism" in Munda culture',
      'First recorded academically by Col. E.T. Dalton in 1871–1873',
      'Candidate heritage landmark championed for global recognition',
    ],
    facts: [
      { label: 'Scale', value: '7+ Acres · 7,000+ Stones' },
      { label: 'Meaning', value: '"Land of Mourning" (Mundari)' },
      { label: 'First Survey', value: 'Col. E.T. Dalton (1873)' },
      { label: 'District', value: 'Ranchi (Sonahatu)' },
    ],
    bestTime: 'October – March',
  },
  'isko-rock-art': {
    group: 'historical-archaeological',
    theme: 'prehistoric',
    era: 'Mesolithic – Chalcolithic · Disc. 1991',
    tagline: 'Ten thousand years of ochre deer and dancing silhouettes echoing living village murals.',
    famousFor:
      'Discovered in 1991 by cultural activist Bulu Imam, Isko’s 30-metre sandstone shelter preserves Jharkhand’s first Mesolithic cave paintings—strikingly mirrored in living Khovar and Sohrai tribal art.',
    history:
      'Nestled inside the scenic Barkagaon Valley 32 km west of Hazaribagh town, the Isko rock shelter marks one of eastern India’s greatest prehistoric revelations. Tipped off by Jesuit missionary Father Tony Herbert, activist and heritage pioneer **Bulu Imam** formally documented the site in 1991. Dating from the Mesolithic to Chalcolithic eras (spanning back roughly 10,000 years), the vast 30.5-metre sandstone overhang displays red-ochre, white, and charcoal motifs of deer, bison, reptiles, geometric labyrinths, and dancing human figures. Remarkably, Imam revealed a direct visual lineage linking these prehistoric cave emblems to the living *Khovar* (marriage) and *Sohrai* (harvest) mud-wall murals painted by local tribal women to this day.',
    highlights: [
      '30.5-metre sandstone gallery dating back ~10,000 years',
      'Discovered & brought to global renown by Bulu Imam in 1991',
      'Ochre & cream motifs of bison, deer, labyrinths, and dancers',
      'Direct living cultural link to Hazaribagh’s Sohrai & Khovar wall art',
    ],
    facts: [
      { label: 'Period', value: 'Mesolithic – Chalcolithic' },
      { label: 'Discovered', value: '1991 (Bulu Imam)' },
      { label: 'Span', value: '30.5 m Painted Shelter' },
      { label: 'District', value: 'Hazaribagh (Barkagaon)' },
    ],
    bestTime: 'October – March',
  },
  'teliagarhi-fort': {
    group: 'historical-archaeological',
    theme: 'royal',
    era: '13th–17th Century · Gateway of Bengal',
    tagline: 'The narrow stone bottleneck between the Rajmahal Hills and the mighty Ganga.',
    famousFor:
      'Immortalised as the "Gateway of Bengal", Teliagarhi guarded the sole strategic mountain-river pass fought over by Bakhtiyar Khilji, Sher Shah Suri, Humayun, and Prince Khurram.',
    history:
      'Wedged dramatically along a narrow defensive defile where the dark basalt slopes of the Rajmahal Hills drop straight to the southern banks of the Ganga in Sahibganj district, Teliagarhi functioned for centuries as the military key to Bengal. Invading armies from Bakhtiyar Khilji in the early 1200s to the defining 1538 confrontation between Afghan strategist **Sher Shah Suri** and Mughal Emperor **Humayun** all hinged upon holding this pass. Chronicler Abul Fazl called it Bengal’s decisive threshold, and Prince Khurram (later Emperor Shah Jahan) battled Mughal loyalists along these very ramparts. Named after a local Teli zamindar who built or held the earliest stronghold, its weathered stone bastions quietly overlook the river plains today.',
    highlights: [
      'Celebrated in medieval chronicles as the "Gateway / Key of Bengal"',
      'Decisive 1538 battleground between Sher Shah Suri and Humayun',
      'Strategic chokepoint squeezed between Rajmahal Hills and Ganga',
      'Later contested by rebellious Prince Khurram (Shah Jahan)',
    ],
    facts: [
      { label: 'Epithet', value: 'Gateway of Bengal' },
      { label: 'Key Clash', value: '1538 (Sher Shah vs Humayun)' },
      { label: 'Geography', value: 'Rajmahal Hills – Ganga Pass' },
      { label: 'District', value: 'Sahibganj' },
    ],
    bestTime: 'October – March',
  },
  'tribal-research-institute': {
    group: 'historical-archaeological',
    theme: 'heritage',
    era: 'Founded 1953 · Morabadi, Ranchi',
    tagline: 'Seven decades safeguarding the living wisdom, scripts, and artistry of 32 communities.',
    famousFor:
      'Established in 1953 in Morabadi, the Dr. Ram Dayal Munda Tribal Welfare Research Institute is eastern India’s premier archival museum celebrating Jharkhand’s indigenous heritage.',
    history:
      'Founded in 1953 in the leafy academic quarter of Morabadi beside Tagore Hill, the Dr. Ram Dayal Munda Tribal Welfare Research Institute (TRI) was established to document, preserve, and celebrate the languages, customary laws, folk art, and socio-economic traditions of Jharkhand’s diverse tribal communities. For over thirty years from 1974 to 2009, its campus also housed the original Ranchi Museum before its expanded collections relocated to Hotwar. Today, the institute’s evocative heritage museum, craft library, and life-sized ethnographic dioramas preserve timeless expressions of Munda, Santhal, Oraon, Ho, Birhor, and Asur life.',
    highlights: [
      'Established in 1953 — named after scholar Dr. Ram Dayal Munda',
      'Ethnographic galleries illuminating 32 indigenous tribal traditions',
      'Preserves historic weapons, musical instruments, textiles & masks',
      'Home to a respected archival research library on Chotanagpur studies',
    ],
    facts: [
      { label: 'Established', value: '1953' },
      { label: 'Honouree', value: 'Dr. Ram Dayal Munda' },
      { label: 'Location', value: 'Morabadi, Ranchi' },
      { label: 'Focus', value: 'Ethnography & Living Culture' },
    ],
    bestTime: 'Year-round (Closed Mondays)',
  },
  'state-museum-hotwar': {
    group: 'historical-archaeological',
    theme: 'heritage',
    era: 'Inaugurated Sept 10, 2009',
    tagline: 'Jharkhand’s grand contemporary treasury spanning fossils, Chhau masks, and royal stone.',
    famousFor:
      'Inaugurated in 2009 at Hotwar, this expansive modern museum houses rare prehistoric tools, Pala Buddhist & Jain sculptures, medieval inscriptions, and vibrant Chotanagpur art.',
    history:
      'Growing out of the original Ranchi Museum established inside the Tribal Research Institute in 1974, the collections steadily expanded until a dedicated, spacious institution became essential. Officially inaugurated on **September 10, 2009** in the Hotwar complex east of Ranchi, the State Museum presents Jharkhand’s layered story across meticulously curated galleries—from Palaeolithic hand-axes and Harappan-era links to Pala-period Buddhist and Jain statuary, medieval Nagvanshi bronzes, tribal brassware, exquisite Seraikela Chhau masks, and regional painting traditions.',
    highlights: [
      'Inaugurated September 10, 2009 expanding the 1974 Ranchi Museum',
      'Curated galleries: Prehistoric, Sculpture, Ethnology, Pottery & Art',
      'Pala-period Buddhist, Jain, and Brahmanical stone masterpieces',
      'Showcases regional Sohrai murals, Dokra craft & Chhau dance masks',
    ],
    facts: [
      { label: 'Inaugurated', value: 'Sept 10, 2009' },
      { label: 'Predecessor', value: 'Ranchi Museum (1974)' },
      { label: 'Location', value: 'Hotwar, Ranchi' },
      { label: 'District', value: 'Ranchi' },
    ],
    bestTime: 'Year-round (Closed Mondays)',
  },

  // ── Additional existing destinations preserved seamlessly ───────────────────
  'rock-garden': {
    group: 'dams-lakes-parks',
    theme: 'hill',
    era: 'Carved Hillside Promenade',
    tagline: 'Sculpted stone terraces cantilevered directly over the glassy calm of Kanke Dam.',
    famousFor: 'Carved atop the natural granite boulders of Gonda Hill overlooking Kanke Dam with sweeping sunset walkways.',
    history:
      'Built directly onto the dramatic natural rock formations of Gonda Hill in northern Ranchi, the Rock Garden transforms raw Precambrian granite outcrops into stepped gardens, shaded pavilions, and suspension-style bridges looking straight out across Kanke Dam. It remains one of Ranchi’s most evocative dusk overlooks.',
    highlights: ['Sculpted along natural granite outcrops of Gonda Hill', 'Direct sunset views across shimmering Kanke Dam', 'Connected stone terraces and arched lookout pavilions'],
    facts: [{ label: 'Setting', value: 'Gonda Hill' }, { label: 'Overlooks', value: 'Kanke Dam' }, { label: 'District', value: 'Ranchi' }],
    bestTime: 'October – March',
  },
  mccluskieganj: {
    group: 'historical-archaeological',
    theme: 'heritage',
    era: 'Founded 1933 · Anglo-Indian Haven',
    tagline: 'A quiet colonial hamlet of mossy bungalows tucked inside misty sal groves.',
    famousFor: 'Founded in 1933 as a planned Anglo-Indian settlement nicknamed "Mini London" amidst cool forested hills.',
    history:
      'Envisioned in 1933 by colonist and railway official Ernest Timothy McCluskie, this serene highland township west of Ranchi drew hundreds of Anglo-Indian families seeking a rural homeland set within lush sal forests. Today its sloping red-tiled bungalows, quiet orchards, and crisp misty winters preserve a poignant architectural chapter of Jharkhand history.',
    highlights: ['Founded in 1933 by Ernest Timothy McCluskie', 'Historic Anglo-Indian bungalows nestled in sal woods', 'Crisp misty winter climate west of Ranchi'],
    facts: [{ label: 'Founded', value: '1933' }, { label: 'Founder', value: 'E. T. McCluskie' }, { label: 'District', value: 'Ranchi' }],
    bestTime: 'October – February',
  },
  'ulihatu-birsa-munda': {
    group: 'historical-archaeological',
    theme: 'heritage',
    era: 'Born Nov 15, 1875 · Ulgulan',
    tagline: 'The sacred forested birthplace of Dharti Aaba Bhagwan Birsa Munda.',
    famousFor: 'Birthplace and revered memorial village of legendary freedom leader Birsa Munda, whose birthday marks Jharkhand Statehood Day.',
    history:
      'Born in this quiet wooded village of Khunti district on November 15, 1875, Birsa Munda led the historic *Ulgulan* ("Great Tumult") against colonial forest and land oppression at the turn of the 20th century. Honoured lovingly as *Dharti Aaba* (Father of the Earth), his enduring legacy inspired the founding of Jharkhand itself on November 15, 2000.',
    highlights: ['Birthplace of freedom icon Birsa Munda (1875–1900)', 'Inspires Jharkhand Foundation Day (November 15)', 'Preserved ancestral memorial grounds amidst Khunti hills'],
    facts: [{ label: 'Born', value: 'Nov 15, 1875' }, { label: 'Movement', value: 'Ulgulan (1899–1900)' }, { label: 'District', value: 'Khunti' }],
    bestTime: 'October – March',
  },
  'seraikela-palace': {
    group: 'historical-archaeological',
    theme: 'royal',
    era: 'UNESCO Chhau Cradle · 17th c.',
    tagline: 'Royal sandstone courtyards resonating with the masked rhythm of Seraikela Chhau.',
    famousFor: 'Historic seat of the Seraikela royal house that nurtured the world-famous masked Chhau dance inscribed by UNESCO.',
    history:
      'Standing quietly near the Kharkai River, the heritage palace of Seraikela became a celebrated patron court for eastern India’s distinctive *Seraikela Chhau* masked dance—recognized by UNESCO as Intangible Cultural Heritage of Humanity. Each spring during Chaitra Parva, rhythmic drums still echo across the royal courtyard.',
    highlights: ['Historic royal patron court of Seraikela Chhau dance', 'Chhau inscribed on UNESCO Intangible Cultural Heritage list', 'Vibrant annual Chaitra Parva mask-dance festival'],
    facts: [{ label: 'Tradition', value: 'Seraikela Chhau' }, { label: 'Festival', value: 'Chaitra Parva (Apr)' }, { label: 'District', value: 'Seraikela Kharsawan' }],
    bestTime: 'October – April',
  },
};
