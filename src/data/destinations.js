// Authentic Dalaguete, Cebu sample destination catalog & media assets
// Automatically used as fallback when Supabase credentials are not yet configured,
// and matches supabase/seed.sql verbatim for seamless migration.

const BASE = import.meta.env.BASE_URL;

// Prefix root-relative asset paths (e.g. '/images/x.jpg' from Supabase) with the deploy base
export const withBase = (path) =>
  typeof path === 'string' && path.startsWith('/') && !path.startsWith(BASE)
    ? `${BASE}${path.slice(1)}`
    : path;

export const MEDIA = {
  heroPanorama: `${BASE}images/hero-dalaguete-panorama.jpg`,
  osmenaPeak: `${BASE}images/osmena-peak.jpg`,
  osmenaPeak2: `${BASE}images/osmena-peak-2.jpg`,
  osmenaPeak3: `${BASE}images/osmena-peak-3.jpg`,
  osmenaPeak4: `${BASE}images/osmena-peak-4.jpg`,
  osmenaPeak5: `${BASE}images/osmena-peak-5.jpg`,
  beachPark: `${BASE}images/dalaguete-beach-park.jpg`,
  beachPark2: `${BASE}images/dalaguete-beach-park-2.jpg`,
  beachPark3: `${BASE}images/dalaguete-beach-park-3.jpg`,
  beachPark4: `${BASE}images/dalaguete-beach-park-4.jpg`,
  casayReserve: `${BASE}images/casay-coastal-reserve.jpg`,
  obongSpring: `${BASE}images/obong-spring.jpg`,
  obongSpring2: `${BASE}images/obong-spring-2.jpg`,
  obongSpring3: `${BASE}images/obong-spring-3.jpg`,
  obongSpring4: `${BASE}images/obong-spring-4.jpg`,
  obongCoastalPools: `${BASE}images/obong-coastal-pools.jpg`,
  sanGuillermo: `${BASE}images/san-guillermo-church.jpg`,
  heritagePlaza: `${BASE}images/heritage-town-plaza.jpg`,
  sanGuillermoAltar: `${BASE}images/san-guillermo-altar.jpg`,
  sanGuillermoBelfry: `${BASE}images/san-guillermo-belfry.jpg`,
  sanGuillermoNave: `${BASE}images/san-guillermo-nave.jpg`,
  kandungawPeak: `${BASE}images/kandungaw-peak.jpg`,
  kandungawPeak2: `${BASE}images/kandungaw-peak-2.jpg`,
  kandungawPeak3: `${BASE}images/kandungaw-peak-3.jpg`,
  kandungawPeak4: `${BASE}images/kandungaw-peak-4.jpg`,
  kandungawPeak5: `${BASE}images/kandungaw-peak-5.jpg`,
  mantalongonHighlands: `${BASE}images/mantalongon-highlands.jpg`,
  mountainRoad: `${BASE}images/dalaguete-mountain-road.jpg`,
  sampleAvatar:
    'https://lh3.googleusercontent.com/aida/ALJJyrBvaBb-F4jNLqFPAB63GJzVX_i6cGhVyVUx-ZVjZv0RhDBF_wet5_ZapOykq6Bfbk9hKpzd6aEm2ESaKnMUWGfCa63Mgl2ChrZ6_aW5PTxeaW5iMMhVrZWGq-npzbny5rZ5WdlgJM9JJS2XLfVLpONHgvu3gG6_A9-CAZYpJ5VzWQGBhesdvK9X3t9oL5_wtXZHKHor_HfSokxkhSxNdKgrydxbSNbZdMv6NPArZmZoLVb4I7d_qd4vXA',
};

export const HOMEPAGE_GALLERY = [
  {
    src: MEDIA.osmenaPeak3,
    title: 'Golden Hour at Osmeña Peak',
    area: 'Mantalongon',
    slug: 'osmena-peak',
    span: 'md:col-span-2 md:row-span-2',
  },
  {
    src: MEDIA.kandungawPeak3,
    title: 'Summit Flag at Kandungaw Peak',
    area: 'Maloray / Mantalongon',
    slug: 'kandungaw-peak',
    span: '',
  },
  {
    src: MEDIA.obongSpring3,
    title: 'Emerald Canopy of Obong Spring',
    area: 'Obong',
    slug: 'obong-spring',
    span: '',
  },
  {
    src: MEDIA.heritagePlaza,
    title: 'San Guillermo Church & Plaza',
    area: 'Poblacion',
    slug: 'heritage-town-plaza',
    span: '',
  },
  {
    src: MEDIA.casayReserve,
    title: 'Turquoise Cove in Casay',
    area: 'Casay',
    slug: 'casay-coastal-reserve',
    span: '',
  },
  {
    src: MEDIA.sanGuillermoAltar,
    title: 'Baroque Retablo & Vaulted Ceiling',
    area: 'Poblacion',
    slug: 'san-guillermo-church',
    span: '',
  },
  {
    src: MEDIA.beachPark4,
    title: 'Quiet Morning Along the Shore',
    area: 'Casay',
    slug: 'dalaguete-beach-park',
    span: '',
  },
  {
    src: MEDIA.osmenaPeak2,
    title: 'Sunrise Over the Karst Peaks',
    area: 'Mantalongon',
    slug: 'osmena-peak',
    span: 'md:col-span-2',
  },
  {
    src: MEDIA.kandungawPeak4,
    title: 'Above the Clouds on Limestone Ridges',
    area: 'Mantalongon',
    slug: 'kandungaw-peak',
    span: '',
  },
  {
    src: MEDIA.obongSpring4,
    title: 'Refreshing Local Spring Basin',
    area: 'Obong',
    slug: 'obong-spring',
    span: '',
  },
  {
    src: MEDIA.sanGuillermoBelfry,
    title: 'Coral-Stone Heritage Bell Tower',
    area: 'Poblacion',
    slug: 'san-guillermo-church',
    span: '',
  },
  {
    src: MEDIA.beachPark3,
    title: 'Beachside Camping Under Palms',
    area: 'Casay',
    slug: 'dalaguete-beach-park',
    span: '',
  },
];

export const CATEGORIES = [
  {
    id: 'Mountains',
    label: 'Mountains',
    icon: 'terrain',
    mapIcon: 'landscape',
    description: 'Cool highland peaks, ridges, and vegetable terraces.',
  },
  {
    id: 'Beaches',
    label: 'Beaches',
    icon: 'beach_access',
    mapIcon: 'beach_access',
    description: 'Clear coastal waters and tranquil seaside parks.',
  },
  {
    id: 'Springs',
    label: 'Springs',
    icon: 'water',
    mapIcon: 'water',
    description: 'Natural freshwater pools and shaded coastal springs.',
  },
  {
    id: 'Nature',
    label: 'Nature',
    icon: 'forest',
    mapIcon: 'park',
    description: 'Scenic eco-trails, gardens, and natural habitats.',
  },
  {
    id: 'Heritage',
    label: 'Heritage',
    icon: 'account_balance',
    mapIcon: 'church',
    description: 'Historic churches, watchtowers, and cultural landmarks.',
  },
  {
    id: 'Adventure',
    label: 'Adventure',
    icon: 'hiking',
    mapIcon: 'hiking',
    description: 'Outdoor treks, sunrise climbs, and local quests.',
  },
];

export const DESTINATIONS = [
  {
    id: 'dest-osmena-peak',
    slug: 'osmena-peak',
    name: 'Osmeña Peak',
    category: 'Mountains',
    destination_type: 'Popular Attraction',
    area: 'Mantalongon',
    address: 'Barangay Mantalongon, Dalaguete, Cebu',
    short_description:
      'Highland ridge viewpoint offering sweeping vistas of jagged green peaks and southern Cebu coastlines.',
    description:
      "Set in the cool highlands of Barangay Mantalongon, Osmeña Peak is one of Dalaguete's most recognizable natural landmarks. Its cluster of jagged green hills overlooks surrounding vegetable terraces and distant coastal waters across southern Cebu.",
    secondary_description:
      "Visitors typically pair a short walk up the ridge with quiet sightseeing, mountain photography, and a stop through Mantalongon's highland market area.",
    highlights: [
      {
        icon: 'landscape',
        title: 'Panoramic Ridge Views',
        description: 'Wide sightlines over terraced hills and coastal horizons.',
      },
      {
        icon: 'air',
        title: 'Cool Highland Climate',
        description: 'Refreshing mountain breeze throughout the morning and dusk.',
      },
      {
        icon: 'hiking',
        title: 'Accessible Trail',
        description: 'Well-trodden footpath suitable for casual hikers and families.',
      },
      {
        icon: 'wb_twilight',
        title: 'Sunrise & Sunset Spot',
        description: 'Soft golden light across the peaks on clear days.',
      },
    ],
    things_to_do: [
      'Take a short ridge walk and scenic lookout',
      'Capture sunrise or late-afternoon landscape photos',
      'Experience cool mountain air in Mantalongon',
      'Visit nearby highland vegetable farms and stalls',
    ],
    opening_hours: null,
    entrance_fee: null,
    best_time_to_visit:
      'Early morning or late afternoon for clearer ridge views and cooler weather.',
    transportation_info:
      'Reachable via local motorcycle transport or private vehicle from Dalaguete town center toward Mantalongon.',
    facilities: null,
    travel_tips:
      'Wear sturdy footwear for uneven paths, bring a light jacket for mountain winds, and carry drinking water.',
    crowd_level: 'Low',
    latitude: 9.8219,
    longitude: 123.4439,
    image_url: MEDIA.osmenaPeak,
    gallery: [
      MEDIA.osmenaPeak,
      MEDIA.osmenaPeak2,
      MEDIA.osmenaPeak3,
      MEDIA.osmenaPeak4,
      MEDIA.osmenaPeak5,
      MEDIA.heroPanorama,
    ],
    is_featured: true,
    is_hidden_gem: false,
    qr_code_token: 'DATA-QR-OSMENA-01',
    challenge_points: 100,
    fun_fact:
      'At approximately 1,013 meters above sea level, Osmeña Peak is the highest point in Cebu Province.',
  },
  {
    id: 'dest-beach-park',
    slug: 'dalaguete-beach-park',
    name: 'Dalaguete Beach Park',
    category: 'Beaches',
    destination_type: 'Popular Attraction',
    area: 'Casay',
    address: 'Barangay Casay, Dalaguete, Cebu',
    short_description:
      'Calm coastal shoreline and shaded beachside grounds suited for relaxed morning and sunset visits.',
    description:
      'Dalaguete Beach Park offers a calm stretch of southern Cebu coastline with gentle waters, shaded coastal trees, and open views looking across the Bohol Strait.',
    secondary_description:
      'It is a favorite local gathering place for morning swims, quiet seaside picnics, and unhurried coastal strolls.',
    highlights: [
      {
        icon: 'beach_access',
        title: 'Calm Shoreline',
        description: 'Gentle coastal waters suited for relaxed wading and swimming.',
      },
      {
        icon: 'park',
        title: 'Shaded Picnic Grounds',
        description: 'Tree-lined spaces overlooking the Bohol Strait.',
      },
      {
        icon: 'wb_sunny',
        title: 'Sunrise Horizon',
        description: 'Clear eastward views across the sea at daybreak.',
      },
      {
        icon: 'directions_walk',
        title: 'Easy Highway Access',
        description: 'Conveniently located along the Cebu South coastal road.',
      },
    ],
    things_to_do: [
      'Enjoy a calm morning swim along the shore',
      'Relax under shaded seaside picnic areas',
      'Watch the sunrise over the Bohol Strait',
      'Stroll along the breezy coastal embankment',
    ],
    opening_hours: null,
    entrance_fee: null,
    best_time_to_visit:
      'Early morning for calm tides or late afternoon for cooler sea breezes.',
    transportation_info:
      'Directly accessible via southern Cebu bus, tricycle, or private vehicle along the national highway in Casay.',
    facilities: null,
    travel_tips:
      'Bring sun protection, drinking water, and reusable bags to help keep the coastline clean.',
    crowd_level: 'Low',
    latitude: 9.7932,
    longitude: 123.5419,
    image_url: MEDIA.beachPark,
    gallery: [
      MEDIA.beachPark,
      MEDIA.beachPark4,
      MEDIA.beachPark2,
      MEDIA.beachPark3,
      MEDIA.casayReserve,
    ],
    is_featured: true,
    is_hidden_gem: false,
    qr_code_token: 'DATA-QR-BEACH-02',
    challenge_points: 75,
    fun_fact:
      'Dalaguete faces the Bohol Strait, where clear mornings often reveal the silhouette of Bohol Island on the horizon.',
  },
  {
    id: 'dest-obong-spring',
    slug: 'obong-spring',
    name: 'Obong Spring',
    category: 'Springs',
    destination_type: 'Popular Attraction',
    area: 'Obong',
    address: 'Barangay Obong, Dalaguete, Cebu',
    short_description:
      'Clear freshwater spring shaded by heritage trees near the coast, offering a refreshing local stop.',
    description:
      'Obong Spring is a naturally flowing cold freshwater pool framed by stone walls and mature heritage trees just meters from the open sea in Barangay Obong.',
    secondary_description:
      'Its cool mineral-clear waters make it one of the most refreshing stops in Dalaguete after hiking the Mantalongon highlands.',
    highlights: [
      {
        icon: 'water',
        title: 'Natural Cold Spring',
        description: 'Constantly refreshed clear freshwater basin.',
      },
      {
        icon: 'forest',
        title: 'Heritage Tree Canopy',
        description: 'Mature trees provide cool shade throughout the day.',
      },
      {
        icon: 'waves',
        title: 'Spring Meets Sea',
        description: 'Freshwater channels flow directly beside the coastal tide.',
      },
      {
        icon: 'groups',
        title: 'Community Landmark',
        description: 'A cherished local resting place welcoming respectful visitors.',
      },
    ],
    things_to_do: [
      'Cool off in the shaded freshwater spring pool',
      'Relax beneath mature coastal balete and heritage trees',
      'Pair your visit with an afternoon coastal walk in Obong',
      'Sample local snacks sold by community vendors nearby',
    ],
    opening_hours: null,
    entrance_fee: null,
    best_time_to_visit:
      'Mid-morning to early afternoon when sunlight filters cleanly through the canopy.',
    transportation_info:
      'Located just south of Dalaguete Poblacion along the national highway toward Barangay Obong.',
    facilities: null,
    travel_tips:
      'Bring a change of clothes and sandals with good grip for damp stone steps around the pool.',
    crowd_level: 'Moderate',
    latitude: 9.7448,
    longitude: 123.5349,
    image_url: MEDIA.obongSpring,
    gallery: [
      MEDIA.obongSpring,
      MEDIA.obongSpring3,
      MEDIA.obongSpring4,
      MEDIA.obongCoastalPools,
      MEDIA.obongSpring2,
    ],
    is_featured: true,
    is_hidden_gem: false,
    qr_code_token: 'DATA-QR-OBONG-03',
    challenge_points: 75,
    fun_fact:
      'Obong Spring mixes cool underground mountain spring water right beside the saltwater coastline of southern Cebu.',
  },
  {
    id: 'dest-san-guillermo',
    slug: 'san-guillermo-church',
    name: 'San Guillermo Church',
    category: 'Heritage',
    destination_type: 'Cultural Landmark',
    area: 'Poblacion',
    address: 'Barangay Poblacion, Dalaguete, Cebu',
    short_description:
      'Historic coral-stone church and quiet plaza in Dalaguete town center.',
    description:
      'San Guillermo de Aquitania Church anchors Dalaguete Poblacion with its enduring coral-stone masonry, ornate heritage interiors, and serene plaza surroundings.',
    secondary_description:
      'Adjacent to the church are historic civic landmarks and coastal watchtower ruins that tell the story of Dalaguete through the centuries.',
    highlights: [
      {
        icon: 'account_balance',
        title: 'Coral-Stone Architecture',
        description: 'Hand-carved stone walls reflecting centuries of Cebuano craftsmanship.',
      },
      {
        icon: 'history_edu',
        title: 'Cultural Heritage Hub',
        description: 'Surrounded by historic plazas, kiosks, and coastal landmarks.',
      },
      {
        icon: 'photo_camera',
        title: 'Architectural Details',
        description: 'Timeless facade and tranquil courtyard ideal for heritage walks.',
      },
      {
        icon: 'location_city',
        title: 'Town Center Access',
        description: 'Easy walking distance to local cafes, bakeries, and markets.',
      },
    ],
    things_to_do: [
      'Admire the historic coral-stone facade and belfry',
      'Walk across the quiet heritage town plaza',
      'Visit nearby coastal watchtower remnants (bantayan)',
      'Try traditional local pastries from nearby Poblacion bakeries',
    ],
    opening_hours: null,
    entrance_fee: null,
    best_time_to_visit:
      'Morning or late afternoon for comfortable walking around the plaza grounds.',
    transportation_info:
      'Located right in Poblacion along the Cebu South Road, easily reached by bus or local tricycle.',
    facilities: null,
    travel_tips:
      'Dress respectfully when entering the parish and observe quiet hours during liturgical services.',
    crowd_level: 'Low',
    latitude: 9.7606,
    longitude: 123.5354,
    image_url: MEDIA.sanGuillermo,
    gallery: [
      MEDIA.sanGuillermo,
      MEDIA.heritagePlaza,
      MEDIA.sanGuillermoAltar,
      MEDIA.sanGuillermoBelfry,
      MEDIA.sanGuillermoNave,
    ],
    is_featured: true,
    is_hidden_gem: false,
    qr_code_token: 'DATA-QR-CHURCH-04',
    challenge_points: 80,
    fun_fact:
      'Constructed in the 18th–19th century from cut coral stone, the church is dedicated to Saint William of Aquitaine.',
  },
  {
    id: 'dest-kandungaw-peak',
    slug: 'kandungaw-peak',
    name: 'Kandungaw Peak',
    category: 'Adventure',
    destination_type: 'Hidden Gem',
    area: 'Mantalongon',
    address: 'Barangay Maloray / Mantalongon, Dalaguete, Cebu',
    short_description:
      'Quiet limestone ridge trail with morning cloud views away from main crowds.',
    description:
      "Kandungaw Peak is one of Dalaguete's quietest highland adventures, offering dramatic limestone outcrops, grassy ridgelines, and sweeping mountain valley panoramas.",
    secondary_description:
      'Its peaceful footpaths appeal to hikers looking for uncrowded mountain ridges and expansive sunrise skies.',
    highlights: [
      {
        icon: 'hiking',
        title: 'Scenic Ridge Trek',
        description: 'Rewarding limestone trail with panoramic mountain drops.',
      },
      {
        icon: 'cloud',
        title: 'Morning Cloud Sea',
        description: 'Frequent cool valley mist during early sunrise hours.',
      },
      {
        icon: 'landscape',
        title: 'Uncrowded Viewpoints',
        description: 'Quiet hidden highland ridge away from busy routes.',
      },
      {
        icon: 'explore',
        title: 'Local Guided Experience',
        description: 'Community trail guides share local folklore and ridge paths.',
      },
    ],
    things_to_do: [
      'Hike the scenic limestone ridge with a local guide',
      'Watch drifting morning clouds across the southern valleys',
      'Photograph Dalaguete’s iconic jagged mountain profile',
      'Pair with a highland stop in Mantalongon market',
    ],
    opening_hours: null,
    entrance_fee: null,
    best_time_to_visit:
      'Early morning between 5:30 AM and 9:00 AM for cool air and clear views.',
    transportation_info:
      'Reachable via upland mountain roads from Mantalongon by habal-habal or high-clearance vehicle.',
    facilities: null,
    travel_tips:
      'Wear grippy trail footwear, bring sufficient drinking water, and hire a local community guide.',
    crowd_level: 'Low',
    latitude: 9.8117,
    longitude: 123.4578,
    image_url: MEDIA.kandungawPeak,
    gallery: [
      MEDIA.kandungawPeak,
      MEDIA.kandungawPeak2,
      MEDIA.kandungawPeak3,
      MEDIA.kandungawPeak4,
      MEDIA.kandungawPeak5,
    ],
    is_featured: true,
    is_hidden_gem: true,
    qr_code_token: 'DATA-QR-KANDUNGAW-05',
    challenge_points: 120,
    fun_fact:
      'Kandungaw sits along the same dramatic karst mountain chain that makes Dalaguete famous among Cebu hikers.',
  },
  {
    id: 'dest-casay-reserve',
    slug: 'casay-coastal-reserve',
    name: 'Casay Coastal Reserve',
    category: 'Nature',
    destination_type: 'Hidden Gem',
    area: 'Casay',
    address: 'Barangay Casay, Dalaguete, Cebu',
    short_description:
      'Clear southern Cebu waters and peaceful marine shoreline.',
    description:
      "Casay Coastal Reserve protects clear marine waters, coastal habitats, and serene pebbled and sandy coves along Dalaguete's northern shoreline.",
    secondary_description:
      'A peaceful coastal escape for nature lovers who appreciate quiet water views and community-led marine conservation.',
    highlights: [
      {
        icon: 'water_drop',
        title: 'Clear Marine Waters',
        description: 'Calm, clear southern Cebu coastal visibility.',
      },
      {
        icon: 'eco',
        title: 'Marine Stewardship',
        description: 'Community-supported coastal habitat conservation.',
      },
      {
        icon: 'camera_alt',
        title: 'Quiet Coastal Scenery',
        description: 'Unspoiled shoreline views framed by coconut palms.',
      },
      {
        icon: 'self_improvement',
        title: 'Peaceful Atmosphere',
        description: 'Unrushed setting ideal for reflection and nature observation.',
      },
    ],
    things_to_do: [
      'Observe clear coastal waters along the protected shoreline',
      'Take unhurried nature walks along Barangay Casay',
      'Enjoy morning sea air and coastal photography',
      'Learn about local coastal care practices',
    ],
    opening_hours: null,
    entrance_fee: null,
    best_time_to_visit:
      'Morning hours when coastal light is crisp and winds are gentle.',
    transportation_info:
      'Easily reached via the Cebu South Road north of Poblacion in Barangay Casay.',
    facilities: null,
    travel_tips:
      'Use reef-safe sun care, avoid disturbing marine life, and carry out all personal waste.',
    crowd_level: 'Low',
    latitude: 9.7985,
    longitude: 123.5435,
    image_url: MEDIA.casayReserve,
    gallery: [
      MEDIA.casayReserve,
      MEDIA.beachPark4,
      MEDIA.beachPark,
      MEDIA.beachPark2,
      MEDIA.beachPark3,
    ],
    is_featured: false,
    is_hidden_gem: true,
    qr_code_token: 'DATA-QR-CASAY-06',
    challenge_points: 85,
    fun_fact:
      'Casay’s coastal waters form part of southern Cebu’s rich Bohol Strait marine corridor.',
  },
  {
    id: 'dest-mantalongon-highlands',
    slug: 'mantalongon-highlands',
    name: 'Mantalongon Highlands',
    category: 'Nature',
    destination_type: 'Popular Attraction',
    area: 'Mantalongon',
    address: 'Barangay Mantalongon, Dalaguete, Cebu',
    short_description:
      'Cool upland farming valley and scenic mountain roads known as Cebu’s vegetable basket.',
    description:
      'Perched high in the central ridges of Dalaguete, Mantalongon Highlands welcomes visitors with crisp mountain air, lush vegetable terraces, and scenic winding highland roads.',
    secondary_description:
      'Its bustling morning produce market connects local farmers with travelers looking for fresh highland harvests and cool countryside views.',
    highlights: [
      {
        icon: 'agriculture',
        title: 'Vegetable Terraces',
        description: 'Lush terraced hillside farms producing fresh Cebu highland crops.',
      },
      {
        icon: 'thermostat',
        title: 'Cool Upland Breeze',
        description: 'Noticeably cooler temperatures than the coastal lowlands.',
      },
      {
        icon: 'storefront',
        title: 'Highland Market',
        description: 'Vibrant local trading post for fresh produce and flowers.',
      },
      {
        icon: 'directions_car',
        title: 'Scenic Mountain Drive',
        description: 'Winding hillside road offering sweeping valley vistas.',
      },
    ],
    things_to_do: [
      'Explore scenic viewpoints overlooking terraced vegetable farms',
      'Browse fresh highland produce at the Mantalongon market',
      'Enjoy cool mountain coffee stops along the ridge road',
      'Use Mantalongon as your base for Osmeña and Kandungaw peaks',
    ],
    opening_hours: null,
    entrance_fee: null,
    best_time_to_visit:
      'Early morning for active market hours and cool mountain mist.',
    transportation_info:
      'Roughly 30–40 minutes uphill from Dalaguete town proper via the Mantalongon provincial road.',
    facilities: null,
    travel_tips:
      'Carry a light sweater and small cash denominations when purchasing fresh highland produce.',
    crowd_level: 'Moderate',
    latitude: 9.8058,
    longitude: 123.4682,
    image_url: MEDIA.mantalongonHighlands,
    gallery: [
      MEDIA.mantalongonHighlands,
      MEDIA.mountainRoad,
      MEDIA.osmenaPeak5,
      MEDIA.kandungawPeak5,
      MEDIA.osmenaPeak3,
    ],
    is_featured: true,
    is_hidden_gem: false,
    qr_code_token: 'DATA-QR-MANTALONGON-07',
    challenge_points: 60,
    fun_fact:
      'Mantalongon is widely celebrated as the "Vegetable Basket of Cebu" and "Summer Capital of Cebu."',
  },
  {
    id: 'dest-heritage-plaza',
    slug: 'heritage-town-plaza',
    name: 'Heritage Town Plaza',
    category: 'Heritage',
    destination_type: 'Cultural Landmark',
    area: 'Poblacion',
    address: 'Barangay Poblacion, Dalaguete, Cebu',
    short_description:
      'Cultural landmarks, shaded trees, and historic coastal watchtower ruins.',
    description:
      'Dalaguete’s Heritage Town Plaza brings together historic municipal structures, shaded seaside walkways, and the centuries-old stone watchtower (bantayan sa hari).',
    secondary_description:
      'It is an inviting cultural square where visitors can take in local life and historic coastal architecture.',
    highlights: [
      {
        icon: 'fort',
        title: 'Historic Watchtower',
        description: 'Spanish-era stone coastal lookout overlooking the sea.',
      },
      {
        icon: 'park',
        title: 'Shaded Civic Square',
        description: 'Open green paths lined with heritage trees and benches.',
      },
      {
        icon: 'local_cafe',
        title: 'Local Town Flavors',
        description: 'Surrounded by beloved Dalaguete bakeries and eateries.',
      },
      {
        icon: 'directions_walk',
        title: 'Walkable Heritage Loop',
        description: 'Steps away from San Guillermo Church and the waterfront.',
      },
    ],
    things_to_do: [
      'Walk the historic plaza and seaside promenade',
      'Inspect the coral-stone watchtower remnants',
      'Enjoy late-afternoon breezes with local delicacies',
      'Start a self-guided heritage walk of Poblacion',
    ],
    opening_hours: null,
    entrance_fee: null,
    best_time_to_visit:
      'Late afternoon for cool breezes and warm golden light along the plaza.',
    transportation_info:
      'Centrally located in Poblacion along the Cebu South National Highway.',
    facilities: null,
    travel_tips:
      'Pair your plaza stop with San Guillermo Church right across the square.',
    crowd_level: 'Low',
    latitude: 9.7613,
    longitude: 123.5364,
    image_url: MEDIA.heritagePlaza,
    gallery: [
      MEDIA.heritagePlaza,
      MEDIA.sanGuillermo,
      MEDIA.sanGuillermoBelfry,
      MEDIA.sanGuillermoAltar,
      MEDIA.sanGuillermoNave,
    ],
    is_featured: false,
    is_hidden_gem: false,
    qr_code_token: 'DATA-QR-PLAZA-08',
    challenge_points: 60,
    fun_fact:
      'Dalaguete’s name is said to derive from the native Dalakit (balete) tree that once stood prominently near the plaza.',
  },
  {
    id: 'dest-obong-coastal-pools',
    slug: 'obong-coastal-pools',
    name: 'Obong Coastal Pools',
    category: 'Springs',
    destination_type: 'Hidden Gem',
    area: 'Obong',
    address: 'Barangay Obong, Dalaguete, Cebu',
    short_description:
      'Cool shaded spring waters meeting the southern Cebu tide.',
    description:
      'Nestled along the quieter coastal edge of Barangay Obong, these natural spring outflows mingle gently with coastal tidepools beneath overhanging seaside trees.',
    secondary_description:
      'A serene spot for travelers who want to experience Dalaguete’s unique freshwater-to-sea coastal ecology away from larger crowds.',
    highlights: [
      {
        icon: 'water',
        title: 'Freshwater & Tide Blend',
        description: 'Cool spring outflows meeting calm Bohol Strait waters.',
      },
      {
        icon: 'nature',
        title: 'Secluded Coastal Pocket',
        description: 'Peaceful natural nook framed by stone and greenery.',
      },
      {
        icon: 'wb_twilight',
        title: 'Calm Morning Reflections',
        description: 'Clear water reflections during gentle morning tides.',
      },
      {
        icon: 'explore',
        title: 'Hidden Local Favorite',
        description: 'Quiet complement to the main Obong Spring basin.',
      },
    ],
    things_to_do: [
      'Wade along cool spring-fed coastal tidepools',
      'Unwind in shaded seaside spots listening to gentle waves',
      'Combine with a visit to Obong Spring next door',
      'Capture tranquil nature photography at low tide',
    ],
    opening_hours: null,
    entrance_fee: null,
    best_time_to_visit:
      'Low-to-mid tide during morning hours for clearer shallow pools.',
    transportation_info:
      'Short walk along the coastal edge from Obong Spring in Barangay Obong.',
    facilities: null,
    travel_tips:
      'Wear aqua shoes or grippy sandals for natural coastal rocks and bring drinking water.',
    crowd_level: 'Low',
    latitude: 9.7432,
    longitude: 123.5356,
    image_url: MEDIA.obongCoastalPools,
    gallery: [
      MEDIA.obongCoastalPools,
      MEDIA.obongSpring,
      MEDIA.obongSpring3,
      MEDIA.obongSpring4,
    ],
    is_featured: false,
    is_hidden_gem: true,
    qr_code_token: 'DATA-QR-POOLS-09',
    challenge_points: 90,
    fun_fact:
      'Freshwater coastal springs along southern Cebu create cool micro-habitats right along the tide line.',
  },
];

export const AREAS = ['All', 'Mantalongon', 'Poblacion', 'Obong', 'Casay'];
export const DESTINATION_TYPES = [
  'All',
  'Popular Attraction',
  'Hidden Gem',
  'Cultural Landmark',
];
