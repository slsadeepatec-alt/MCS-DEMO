import {
  Destination,
  DestinationCategory,
  TravelPackage,
  TravelService,
} from '@/types';

export const MCS_TRAVELS_PROFILE = {
  companyName: 'MCS Ceylon Travels',
  parentCompany: 'MCS Group',
  tagline: 'Explore Sri Lanka. Experience the World.',
  introduction:
    "MCS Ceylon Travels is a tourism and travel services company operating under MCS Group, established with the vision of promoting Sri Lanka's natural beauty, cultural heritage, historical destinations, and unique travel experiences to local and international travellers.",
  missionFocus:
    'Our primary focus is to provide safe, comfortable, affordable, and memorable travel experiences—with special dedication to senior citizens, families, groups, and overseas visitors.',
  vision:
    'To become a trusted tourism and travel service provider in Sri Lanka, recognised for senior citizen-friendly tourism, quality customer care and memorable travel experiences.',
  mission:
    "To deliver safe, comfortable, reliable and affordable tourism services for senior citizens, families, local communities and international visitors while promoting Sri Lanka's natural beauty, cultural heritage and hospitality.",
  coreValues: [
    {
      title: 'Safety & Comfort',
      description: 'Thoughtful journey pacing and comfortable travel coordination.',
    },
    {
      title: 'Trust & Reliability',
      description: 'Honest, transparent communication and dependable planning.',
    },
    {
      title: 'Customer Satisfaction',
      description: 'Personalised attention to individual and family travel preferences.',
    },
    {
      title: 'Hospitality & Respect',
      description: 'Warm Sri Lankan care and deep respect for local culture and traditions.',
    },
    {
      title: 'Affordable Experiences',
      description: 'Accessible holiday and pilgrimage options tailored to your budget.',
    },
    {
      title: 'Responsible Tourism',
      description: 'Promoting sustainable appreciation of Sri Lanka’s heritage and nature.',
    },
  ],
  seniorTourism: {
    headline: 'AGE SHOULD NEVER BE A BARRIER TO EXPLORING THE WORLD.',
    subheadline: 'Travel comfortably, enjoy every moment and create memories for life.',
    description:
      'MCS Ceylon Travels aims to make travel enjoyable, comfortable and accessible for senior citizens through carefully organised tours, relaxed schedules and personalised assistance.',
    highlights: [
      {
        title: 'Comfortable Transportation',
        description:
          'Well-maintained, air-conditioned vehicles arranged with passenger comfort in mind.',
      },
      {
        title: 'Carefully Selected Accommodation',
        description:
          'Peaceful, clean, and convenient stays chosen to match your comfort preferences.',
      },
      {
        title: 'Relaxed Travel Schedules',
        description:
          'Unrushed itineraries designed without exhausting back-to-back transfers.',
      },
      {
        title: 'Suitable Rest Periods',
        description:
          'Planned refreshment stops and restful breaks throughout every journey.',
      },
      {
        title: 'Religious & Pilgrimage Visits',
        description:
          'Thoughtful coordination and assistance during visits to sacred Buddhist temples and heritage shrines.',
      },
      {
        title: 'Convenient Sightseeing',
        description:
          'Accessible scenic routes and flexible sightseeing stops tailored to group energy.',
      },
      {
        title: 'Family-Friendly Arrangements',
        description:
          'Multi-generational itineraries so seniors, children, and relatives enjoy travelling together.',
      },
      {
        title: 'Special Group Tours',
        description:
          'Curated social and community group journeys across Sri Lanka’s sacred and scenic highlights.',
      },
      {
        title: 'Personalised Travel Coordination',
        description:
          'Attentive human coordination from first enquiry through safe return home.',
      },
    ],
    clarificationNote:
      'All special mobility, dietary, or accommodation preferences are discussed personally during enquiry coordination. We do not claim medical support, healthcare personnel, or specialist medical facilities.',
  },
} as const;

export const TRAVEL_SERVICES: TravelService[] = [
  {
    id: 'senior-citizen-tourism',
    slug: 'senior-citizen-tourism',
    title: 'Senior Citizen Tourism',
    shortDescription:
      'Comfortable, safe, and relaxed tours with flexible pacing, suitable stays, rest breaks, and attentive coordination.',
    features: [
      'Relaxed travel schedules without rushing',
      'Comfortable transport & rest stops',
      'Assistance during sightseeing & temple visits',
    ],
    image: '/images/travels/senior-tourism.jpg',
    imageAlt: 'Senior couple relaxing on a Sri Lankan hill-country tea terrace',
    featuredForSeniors: true,
  },
  {
    id: 'domestic-tourism',
    slug: 'domestic-tourism',
    title: 'Domestic Tourism',
    shortDescription:
      'Well-organised Sri Lankan holidays, weekend escapes, pilgrimages, and family getaways across the island.',
    features: [
      'Island-wide travel coordination',
      'Family & community group options',
      'Flexible weekend and extended trips',
    ],
    image: '/images/travels/ella.jpg',
    imageAlt: 'Nine Arch Bridge surrounded by lush green hills in Ella',
  },
  {
    id: 'inbound-international',
    slug: 'inbound-international-tourism',
    title: 'Inbound International Tourism',
    shortDescription:
      'Welcoming overseas travellers to discover Sri Lanka’s heritage, wildlife, tea country, and coastline.',
    features: [
      'Airport-to-hotel coordination',
      'Curated multi-region Sri Lanka routes',
      'Warm local hospitality & guidance',
    ],
    image: '/images/travels/sigiriya.jpg',
    imageAlt: 'Sigiriya Lion Rock Fortress rising above tropical forest',
  },
  {
    id: 'buddhist-pilgrimage',
    slug: 'buddhist-pilgrimage-tours',
    title: 'Buddhist Religious & Pilgrimage Tours',
    shortDescription:
      'Respectful, serene journeys to Sri Lanka’s most revered sacred sites including Anuradhapura, Mihintale, Dambulla, Kelaniya, and Kandy.',
    features: [
      'Sacred temple & stupa circuits',
      'Senior-friendly unhurried pacing',
      'Thoughtful guidance at religious sites',
    ],
    image: '/images/travels/anuradhapura.jpg',
    imageAlt: 'Ruwanwelisaya Stupa in the sacred city of Anuradhapura',
    featuredForSeniors: true,
  },
  {
    id: 'historical-cultural',
    slug: 'historical-cultural-tours',
    title: 'Historical & Cultural Tours',
    shortDescription:
      'Explore Sri Lanka’s ancient kingdoms, royal citadels, UNESCO heritage monuments, and living traditions.',
    features: [
      'Sigiriya, Polonnaruwa & Dambulla',
      'Kandyan arts & royal heritage',
      'Authentic cultural storytelling',
    ],
    image: '/images/travels/polonnaruwa.jpg',
    imageAlt: 'Ancient carved stone heritage at Polonnaruwa, Sri Lanka',
  },
  {
    id: 'wildlife-nature',
    slug: 'wildlife-nature-tourism',
    title: 'Wildlife & Nature Tourism',
    shortDescription:
      'Memorable national park safaris, elephant gatherings, birdlife, and natural biodiversity across Sri Lanka.',
    features: [
      'Yala, Wilpattu, Udawalawe & Minneriya',
      'Coordinated safari logistics',
      'Nature-focused scenic exploration',
    ],
    image: '/images/travels/minneriya.jpg',
    imageAlt: 'Wild elephants gathering at Minneriya National Park',
  },
  {
    id: 'hill-country-village',
    slug: 'hill-country-village-experiences',
    title: 'Hill Country & Village Experiences',
    shortDescription:
      'Misty tea plantations, waterfalls, cool highland retreats, scenic rail journeys, and authentic rural village visits.',
    features: [
      'Ella, Nuwara Eliya, Haputale & Bandarawela',
      'Traditional village & local food experiences',
      'Tea estates & rural agriculture',
    ],
    image: '/images/travels/nuwara-eliya.jpg',
    imageAlt: 'Emerald tea plantations in the highlands of Nuwara Eliya',
  },
  {
    id: 'beach-holidays',
    slug: 'beach-holidays-leisure-travel',
    title: 'Beach Holidays & Leisure Travel',
    shortDescription:
      'Unwind along Sri Lanka’s golden southern and eastern coastlines with calm resort stays and coastal heritage.',
    features: [
      'Bentota, Galle, Mirissa, Unawatuna & Trincomalee',
      'Relaxed coastal leisure itineraries',
      'Family & senior-friendly beach stays',
    ],
    image: '/images/travels/bentota.jpg',
    imageAlt: 'Palm-fringed golden sands of Bentota Beach, Sri Lanka',
  },
  {
    id: 'family-group-tours',
    slug: 'family-group-tours',
    title: 'Family & Group Tours',
    shortDescription:
      'Shared holiday experiences designed so multi-generational families, friends, and social groups travel effortlessly together.',
    features: [
      'Balanced activities for all ages',
      'Coordinated group transport',
      'Comfortable shared accommodation planning',
    ],
    image: '/images/travels/galle.jpg',
    imageAlt: 'Galle Dutch Fort lighthouse and coastal ramparts',
  },
  {
    id: 'customised-private',
    slug: 'customised-private-travel-packages',
    title: 'Customised Private Travel Packages',
    shortDescription:
      'Bespoke private itineraries built around your preferred dates, pace, destinations, and special travel requests.',
    features: [
      'Personalised route design',
      'Flexible travel dates & group sizes',
      'Direct coordination via WhatsApp or email',
    ],
    image: '/images/travels/mirissa.jpg',
    imageAlt: 'Scenic crescent bay of Mirissa on Sri Lanka’s south coast',
  },
];

export const DESTINATION_CATEGORIES: DestinationCategory[] = [
  'Ancient Cities & Heritage',
  'Religious Destinations',
  'Hill Country',
  'Wildlife & Jungle',
  'Beach Destinations',
  'Village Experiences',
];

export const DESTINATIONS: Destination[] = [
  {
    id: 'sigiriya',
    slug: 'sigiriya',
    name: 'Sigiriya',
    category: 'Ancient Cities & Heritage',
    region: 'Matale District, Central Province',
    shortDescription:
      'The iconic 5th-century Lion Rock Fortress rising dramatically above landscaped water gardens and lush jungle.',
    fullDescription:
      'Sigiriya is one of Sri Lanka’s most celebrated ancient citadels, renowned for its sky-palace ruins, symmetrical royal water gardens, frescoes, and sweeping views over the surrounding forest canopy.',
    highlights: [
      'Ancient royal water & boulder gardens',
      'Sigiriya Rock Fortress heritage landscape',
      'Gateway to Sri Lanka’s Cultural Triangle',
    ],
    bestFor: ['Cultural Heritage', 'Scenic Views', 'Inbound & Domestic Tours'],
    seniorFriendlyNotes:
      'The lower royal water gardens and museum offer serene, flat walking paths with panoramic views of the rock fortress even without climbing to the summit.',
    image: '/images/travels/sigiriya.jpg',
    imageAlt: 'Sigiriya Lion Rock Fortress surrounded by tropical greenery at sunrise',
    featured: true,
  },
  {
    id: 'anuradhapura',
    slug: 'anuradhapura',
    name: 'Anuradhapura',
    category: 'Ancient Cities & Heritage',
    region: 'North Central Province',
    shortDescription:
      'Sri Lanka’s sacred ancient capital, home to towering white stupas, the Sri Maha Bodhi, and monastic ruins.',
    fullDescription:
      'Established as an ancient capital over two millennia ago, Anuradhapura remains a living centre of Buddhist devotion and monumental heritage, featuring Ruwanwelisaya, Jaya Sri Maha Bodhi, and tranquil monastic parks.',
    highlights: [
      'Jaya Sri Maha Bodhi sacred fig tree',
      'Ruwanwelisaya & Jetavanaramaya stupas',
      'Peaceful ancient monastic complex',
    ],
    bestFor: ['Buddhist Pilgrimage', 'Senior Citizen Tours', 'Ancient History'],
    seniorFriendlyNotes:
      'Ideal for unhurried morning or late-afternoon temple visits with vehicle drop-offs near main sacred precincts.',
    image: '/images/travels/anuradhapura.jpg',
    imageAlt: 'Ruwanwelisaya white stupa in the sacred city of Anuradhapura',
    featured: true,
  },
  {
    id: 'polonnaruwa',
    slug: 'polonnaruwa',
    name: 'Polonnaruwa',
    category: 'Ancient Cities & Heritage',
    region: 'North Central Province',
    shortDescription:
      'Medieval royal capital celebrated for its well-preserved stone carvings, Vatadage, and Parakrama Samudra.',
    fullDescription:
      'Polonnaruwa showcases the artistry of Sri Lanka’s medieval kingdom, from the serene granite Buddha statues of Gal Vihara to lakeside palace ruins and ancient irrigation marvels.',
    highlights: [
      'Gal Vihara rock-carved Buddha statues',
      'Polonnaruwa Vatadage & Royal Palace',
      'Scenic Parakrama Samudra reservoir',
    ],
    bestFor: ['Historical Tours', 'Cultural Heritage', 'Photography'],
    seniorFriendlyNotes:
      'Sites are connected by shaded park roads, making vehicle-assisted sightseeing comfortable across the heritage zone.',
    image: '/images/travels/polonnaruwa.jpg',
    imageAlt: 'Gal Vihara carved stone heritage site in Polonnaruwa',
  },
  {
    id: 'dambulla',
    slug: 'dambulla',
    name: 'Dambulla',
    category: 'Ancient Cities & Heritage',
    region: 'Matale District, Central Province',
    shortDescription:
      'Famed for the Golden Temple and five historic cave shrines filled with centuries-old murals and statues.',
    fullDescription:
      'Dambulla’s cave temple complex preserves rich Buddhist murals and serene rock-cut sanctuaries overlooking the plains of central Sri Lanka.',
    highlights: [
      'Historic Dambulla Cave Temple shrines',
      'Preserved ceiling murals & statues',
      'Central Cultural Triangle stopover',
    ],
    bestFor: ['Religious Tours', 'Heritage Circuits', 'Cultural Exploration'],
    seniorFriendlyNotes:
      'Can be scheduled in cool early-morning hours with unhurried pacing and rest breaks along the ascent.',
    image: '/images/travels/dambulla.jpg',
    imageAlt: 'Dambulla Royal Cave Temple sanctuary in Sri Lanka',
  },
  {
    id: 'kandy',
    slug: 'kandy',
    name: 'Kandy',
    category: 'Religious Destinations',
    region: 'Central Province',
    shortDescription:
      'Sri Lanka’s cultural heartland nestled around a tranquil lake and the Temple of the Sacred Tooth Relic.',
    fullDescription:
      'Surrounded by misty hills, Kandy blends sacred Buddhist reverence at Sri Dalada Maligawa with botanical gardens, traditional arts, and cool upland hospitality.',
    highlights: [
      'Temple of the Sacred Tooth Relic (Sri Dalada Maligawa)',
      'Scenic Kandy Lake promenade',
      'Royal Botanical Gardens, Peradeniya',
    ],
    bestFor: ['Buddhist Pilgrimage', 'Senior Citizen Tours', 'Cultural Holidays'],
    seniorFriendlyNotes:
      'Cooler upland climate, lakeside walks, and well-spaced cultural stops make Kandy a favourite for senior citizen and family tours.',
    image: '/images/travels/kandy.jpg',
    imageAlt: 'Temple of the Sacred Tooth Relic beside Kandy Lake',
    featured: true,
  },
  {
    id: 'mihintale',
    slug: 'mihintale',
    name: 'Mihintale',
    category: 'Religious Destinations',
    region: 'Anuradhapura District',
    shortDescription:
      'Revered hilltop birthplace of Buddhism in Sri Lanka with tranquil stupas and sweeping plains views.',
    fullDescription:
      'Mihintale holds profound spiritual significance as the sacred mountain where Buddhism was first introduced to Sri Lanka, offering peaceful terraces and contemplative vistas.',
    highlights: [
      'Sacred Ambasthala Dagoba & Kantaka Cetiya',
      'Ancient monastic ruins & stone steps',
      'Serene pilgrimage atmosphere',
    ],
    bestFor: ['Buddhist Pilgrimage', 'Spiritual Retreats', 'Heritage Tours'],
    seniorFriendlyNotes:
      'Best visited around sunrise or dusk with lower-terrace shrine options and unhurried rest periods.',
    image: '/images/travels/mihintale.jpg',
    imageAlt: 'Ancient heritage stonework at Mihintale, Sri Lanka',
  },
  {
    id: 'kelaniya',
    slug: 'kelaniya',
    name: 'Kelaniya',
    category: 'Religious Destinations',
    region: 'Western Province (near Colombo)',
    shortDescription:
      'One of Sri Lanka’s most venerated Buddhist temples, renowned for its peaceful riverside setting and murals.',
    fullDescription:
      'Located just outside Colombo along the Kelani River, Kelaniya Raja Maha Vihara is deeply cherished by local and international Buddhist pilgrims for its serene courtyard and celebrated temple paintings.',
    highlights: [
      'Kelaniya Raja Maha Vihara sacred precinct',
      'Classical Sri Lankan temple murals',
      'Accessible day-pilgrimage from Colombo',
    ],
    bestFor: ['Buddhist Pilgrimage', 'Senior Citizen Tours', 'Day Excursions'],
    seniorFriendlyNotes:
      'Easy flat courtyard access and close proximity to Colombo make Kelaniya exceptionally convenient for senior travellers.',
    image: '/images/travels/kelaniya.jpg',
    imageAlt: 'Kelaniya Raja Maha Vihara temple architecture in Sri Lanka',
  },
  {
    id: 'ella',
    slug: 'ella',
    name: 'Ella',
    category: 'Hill Country',
    region: 'Badulla District, Uva Province',
    shortDescription:
      'Picturesque mountain town celebrated for the Nine Arch Bridge, misty valleys, and scenic railway views.',
    fullDescription:
      'Ella invites travellers into a world of rolling emerald tea estates, cascading waterfalls, and crisp highland air—anchored by the architectural grace of the Nine Arch Bridge.',
    highlights: [
      'Nine Arch Bridge amidst tea hills',
      'Scenic hill-country train landscapes',
      'Cool mountain climate & tea vistas',
    ],
    bestFor: ['Hill Country Tours', 'Scenic Rail', 'Relaxing Escapes'],
    seniorFriendlyNotes:
      'Viewpoints, tea lounges, and scenic rail segments allow guests to savour Ella’s beauty comfortably without strenuous hikes.',
    image: '/images/travels/ella.jpg',
    imageAlt: 'Nine Arch Bridge surrounded by lush green hills in Ella, Sri Lanka',
    featured: true,
  },
  {
    id: 'nuwara-eliya',
    slug: 'nuwara-eliya',
    name: 'Nuwara Eliya',
    category: 'Hill Country',
    region: 'Central Highlands',
    shortDescription:
      'Sri Lanka’s cool misty tea capital featuring manicured gardens, Gregory Lake, and heritage bungalows.',
    fullDescription:
      'Known affectionately as Little England, Nuwara Eliya offers refreshing highland air, lush Ceylon tea estates, colourful flower gardens, and peaceful lakeside afternoons.',
    highlights: [
      'Working Ceylon tea estates & factories',
      'Gregory Lake & Victoria Park',
      'Cool highland climate year-round',
    ],
    bestFor: ['Senior Citizen Tours', 'Family Holidays', 'Hill Country'],
    seniorFriendlyNotes:
      'Gentle garden strolls, tea-tasting lounges, and comfortable hillside hotels make Nuwara Eliya an enduring favourite for seniors.',
    image: '/images/travels/nuwara-eliya.jpg',
    imageAlt: 'Rolling emerald tea plantations in Nuwara Eliya, Sri Lanka',
    featured: true,
  },
  {
    id: 'haputale',
    slug: 'haputale',
    name: 'Haputale',
    category: 'Hill Country',
    region: 'Badulla District, Uva Province',
    shortDescription:
      'Tranquil ridge-top town overlooking misty tea valleys and sweeping southern plains.',
    fullDescription:
      'Perched along a dramatic mountain ridge, Haputale offers quiet colonial-era charm, cloud-kissed tea estates, and peaceful viewpoints ideal for unhurried mountain retreats.',
    highlights: [
      'Panoramic hill-country ridge vistas',
      'Historic Dambatenne tea landscapes',
      'Quiet upland retreat atmosphere',
    ],
    bestFor: ['Nature Lovers', 'Tea Country', 'Quiet Retreats'],
    seniorFriendlyNotes:
      'Peaceful ridge viewpoints reachable by vehicle with unhurried tea breaks.',
    image: '/images/travels/haputale.jpg',
    imageAlt: 'Misty mountain ridge vista from Haputale in Sri Lanka',
  },
  {
    id: 'bandarawela',
    slug: 'bandarawela',
    name: 'Bandarawela',
    category: 'Hill Country',
    region: 'Badulla District, Uva Province',
    shortDescription:
      'Pleasant highland valley town famed for its mild climate, pine hills, and relaxed pace.',
    fullDescription:
      'Bandarawela combines gentle upland breezes with easy access to tea country, monasteries, and scenic train routes—without the crowds of busier resort towns.',
    highlights: [
      'Mild, refreshing mountain climate',
      'Gateway to Uva Province highlands',
      'Peaceful gardens and local markets',
    ],
    bestFor: ['Senior Citizen Tours', 'Relaxed Holidays', 'Family Trips'],
    seniorFriendlyNotes:
      'Its mild climate—neither too cold nor too humid—makes Bandarawela particularly pleasant for older travellers.',
    image: '/images/travels/bandarawela.jpg',
    imageAlt: 'Misty green hills around Bandarawela and Ella, Sri Lanka',
  },
  {
    id: 'yala',
    slug: 'yala',
    name: 'Yala',
    category: 'Wildlife & Jungle',
    region: 'Southern & Uva Provinces',
    shortDescription:
      'Sri Lanka’s premier wildlife sanctuary of coastal lagoons, dry forests, elephants, and birdlife.',
    fullDescription:
      'Bordering the Indian Ocean, Yala National Park protects remarkable biodiversity—from herds of Sri Lankan elephants and spotted deer to vibrant coastal birds and elusive leopards.',
    highlights: [
      'Diverse wildlife & coastal lagoons',
      'Guided jeep safari experiences',
      'Rich Sri Lankan birdlife & elephants',
    ],
    bestFor: ['Wildlife Safaris', 'Nature Photography', 'Family Adventures'],
    seniorFriendlyNotes:
      'Morning or late-afternoon private jeep safaris allow comfortable wildlife viewing without leaving the vehicle.',
    image: '/images/travels/yala.jpg',
    imageAlt: 'Wildlife scene in Yala National Park, Sri Lanka',
    featured: true,
  },
  {
    id: 'wilpattu',
    slug: 'wilpattu',
    name: 'Wilpattu',
    category: 'Wildlife & Jungle',
    region: 'North Western Province',
    shortDescription:
      'Sri Lanka’s largest national park, characterised by serene natural lakes (Villus) and dense wilderness.',
    fullDescription:
      'Wilpattu offers a quieter, deeply atmospheric safari experience across shaded forest tracks and natural rainwater basins teeming with deer, elephants, sloth bears, and birds.',
    highlights: [
      'Unique natural rainwater lakes (Villus)',
      'Uncrowded wilderness safari tracks',
      'Rich mammal and bird habitats',
    ],
    bestFor: ['Eco-Tourism', 'Quiet Safaris', 'Wildlife Enthusiasts'],
    seniorFriendlyNotes:
      'Calmer park traffic and shaded forest routes make Wilpattu a restful wildlife alternative.',
    image: '/images/travels/wilpattu.jpg',
    imageAlt: 'Wild birdlife in Wilpattu National Park, Sri Lanka',
  },
  {
    id: 'udawalawe',
    slug: 'udawalawe',
    name: 'Udawalawe',
    category: 'Wildlife & Jungle',
    region: 'Sabaragamuwa & Uva Border',
    shortDescription:
      'Open grasslands and scenic reservoir renowned for close, rewarding sightings of wild Asian elephants.',
    fullDescription:
      'Framed by highland ridges, Udawalawe National Park’s open savannah landscapes provide extraordinary opportunities to observe wild elephant families in their natural habitat.',
    highlights: [
      'Year-round wild elephant herds',
      'Open savanna & reservoir scenery',
      'Smooth, accessible park tracks',
    ],
    bestFor: ['Family Safaris', 'Senior Citizen Safaris', 'Elephant Watching'],
    seniorFriendlyNotes:
      'Relatively smooth safari tracks and open visibility near the reservoir make Udawalawe especially comfortable for seniors and families.',
    image: '/images/travels/udawalawe.jpg',
    imageAlt: 'Wild Sri Lankan elephant and calf in Udawalawe National Park',
  },
  {
    id: 'minneriya',
    slug: 'minneriya',
    name: 'Minneriya',
    category: 'Wildlife & Jungle',
    region: 'North Central Province',
    shortDescription:
      'Historic reservoir park celebrated for seasonal elephant gatherings along lush lakeside plains.',
    fullDescription:
      'Situated in the heart of the Cultural Triangle, Minneriya National Park pairs ancient tank heritage with unforgettable lakeside wildlife encounters.',
    highlights: [
      'Lakeside elephant herds & birdlife',
      'Easy combination with Sigiriya & Polonnaruwa',
      'Scenic afternoon reservoir views',
    ],
    bestFor: ['Wildlife & Heritage Combos', 'Photography', 'Family Tours'],
    seniorFriendlyNotes:
      'Close to Cultural Triangle hotels, keeping safari drive times short and convenient.',
    image: '/images/travels/minneriya.jpg',
    imageAlt: 'Wild elephants gathering by the water in Minneriya National Park',
  },
  {
    id: 'bentota',
    slug: 'bentota',
    name: 'Bentota',
    category: 'Beach Destinations',
    region: 'Southern Coast',
    shortDescription:
      'Golden palm-lined beaches and calm river lagoons perfect for restful coastal resort holidays.',
    fullDescription:
      'Bentota blends wide, tranquil oceanfront sands with lush Bentota River mangroves, offering serene resort relaxation less than two hours south of Colombo.',
    highlights: [
      'Wide, peaceful golden beaches',
      'Calm Bentota River lagoon scenery',
      'Comfortable beachfront resort stays',
    ],
    bestFor: ['Beach Relaxation', 'Senior Citizen Leisure', 'Family Holidays'],
    seniorFriendlyNotes:
      'Gentle resort atmosphere and short drive from Colombo make Bentota ideal for relaxing coastal stays.',
    image: '/images/travels/bentota.jpg',
    imageAlt: 'Golden sandy shoreline and palms at Bentota Beach, Sri Lanka',
  },
  {
    id: 'galle',
    slug: 'galle',
    name: 'Galle',
    category: 'Beach Destinations',
    region: 'Southern Province',
    shortDescription:
      'UNESCO-listed Galle Dutch Fort blending stone ramparts, lighthouse vistas, cafés, and coastal charm.',
    fullDescription:
      'Galle’s 17th-century fortified peninsula preserves cobbled lanes, historic architecture, museums, and breezy oceanfront ramparts overlooking the Indian Ocean.',
    highlights: [
      'Galle Dutch Fort ramparts & lighthouse',
      'Historic colonial streets & boutiques',
      'Indian Ocean sunset views',
    ],
    bestFor: ['Coastal Heritage', 'Leisure Walks', 'Inbound & Family Tours'],
    seniorFriendlyNotes:
      'Flat cobbled lanes inside the fort allow gentle afternoon walks with plenty of shaded cafés and ocean benches.',
    image: '/images/travels/galle.jpg',
    imageAlt: 'Galle Dutch Fort lighthouse and ocean ramparts in golden light',
    featured: true,
  },
  {
    id: 'mirissa',
    slug: 'mirissa',
    name: 'Mirissa',
    category: 'Beach Destinations',
    region: 'Matara District, Southern Coast',
    shortDescription:
      'Crescent tropical bay famed for Coconut Tree Hill, warm ocean breezes, and laid-back sunsets.',
    fullDescription:
      'Mirissa captures the relaxed rhythm of Sri Lanka’s southern coast with curving sandy coves, palm headlands, and serene sunset dining.',
    highlights: [
      'Crescent bay & Coconut Tree Hill',
      'Warm tropical coastal scenery',
      'Relaxed seaside atmosphere',
    ],
    bestFor: ['Beach Holidays', 'Sunset Views', 'Leisure Travel'],
    seniorFriendlyNotes:
      'Peaceful beachside stays with sunset views directly from the shore.',
    image: '/images/travels/mirissa.jpg',
    imageAlt: 'Scenic crescent bay of Mirissa Beach in Sri Lanka',
  },
  {
    id: 'unawatuna',
    slug: 'unawatuna',
    name: 'Unawatuna',
    category: 'Beach Destinations',
    region: 'Galle District, Southern Coast',
    shortDescription:
      'Sheltered turquoise bay minutes from Galle Fort, ideal for calm coastal relaxation.',
    fullDescription:
      'Framed by tropical greenery and reef-protected waters, Unawatuna offers an inviting southern beach haven close to historic Galle.',
    highlights: [
      'Sheltered horseshoe bay',
      'Minutes from Galle Fort',
      'Scenic coastal dining & sunset points',
    ],
    bestFor: ['Beach Leisure', 'Family Trips', 'Southern Circuit'],
    seniorFriendlyNotes:
      'Protected bay waters and close proximity to Galle make sightseeing and rest effortless.',
    image: '/images/travels/unawatuna.jpg',
    imageAlt: 'Turquoise bay and palm coastline at Unawatuna, Sri Lanka',
  },
  {
    id: 'trincomalee',
    slug: 'trincomalee',
    name: 'Trincomalee',
    category: 'Beach Destinations',
    region: 'Eastern Province',
    shortDescription:
      'Expansive white-sand beaches of Nilaveli and Uppuveli beside a deep natural harbour and ancient temples.',
    fullDescription:
      'Along Sri Lanka’s sunny northeast coast, Trincomalee pairs calm crystal-clear summer seas with cultural landmarks including Koneswaram Temple.',
    highlights: [
      'Nilaveli & Uppuveli white-sand beaches',
      'Koneswaram cliffside temple',
      'Calm east-coast waters',
    ],
    bestFor: ['East Coast Holidays', 'Cultural & Beach Combos', 'Relaxation'],
    seniorFriendlyNotes:
      'Spacious, uncrowded beachfront resorts offer quiet seaside tranquility.',
    image: '/images/travels/trincomalee.jpg',
    imageAlt: 'Clear turquoise waters at Nilaveli Beach, Trincomalee',
  },
  {
    id: 'village-experiences',
    slug: 'traditional-village-experiences',
    name: 'Traditional Village Experiences',
    category: 'Village Experiences',
    region: 'Rural Sri Lanka (Kandy, Habarana & Countryside)',
    shortDescription:
      'Authentic encounters with rural Sri Lankan hospitality, paddy fields, traditional cooking, and agriculture.',
    fullDescription:
      'Step away from busy highways into Sri Lanka’s peaceful countryside—experiencing traditional home-cooked rice and curry, rural farming traditions, lakeside walks, and warm community hospitality.',
    highlights: [
      'Traditional village & rural lifestyle visits',
      'Authentic local Sri Lankan food experiences',
      'Paddy fields, spice gardens & rural agriculture',
    ],
    bestFor: ['Cultural Immersion', 'Inbound Visitors', 'Slow Travel'],
    seniorFriendlyNotes:
      'Unhurried hospitality experiences hosted in shaded village homes and calm rural surroundings.',
    image: '/images/travels/village.jpg',
    imageAlt: 'Traditional Sri Lankan countryside and lush green paddy fields',
  },
];

/**
 * Suggested itinerary ideas from the MCS Ceylon Travels company profile.
 * Prices, durations, hotel arrangements, and availability are intentionally null
 * until configured and published by the administrator in Phase 4.
 */
export const TRAVEL_PACKAGES: TravelPackage[] = [
  {
    id: 'pkg-buddhist-pilgrimage',
    slug: 'buddhist-pilgrimage-tour',
    packageName: 'Sri Lankan Buddhist Pilgrimage Tour',
    category: 'Buddhist Pilgrimage',
    route: 'Anuradhapura → Mihintale → Dambulla → Kandy',
    destinations: ['Anuradhapura', 'Mihintale', 'Dambulla', 'Kandy'],
    overview:
      'A serene sacred journey connecting Sri Lanka’s most venerated Buddhist shrines, thoughtfully paced for senior citizens and families.',
    highlights: [
      'Sacred Jaya Sri Maha Bodhi & Ruwanwelisaya in Anuradhapura',
      'Contemplative visit to Mihintale sacred hill',
      'Historic Dambulla Cave Temple shrines',
      'Temple of the Sacred Tooth Relic in Kandy',
    ],
    image: '/images/travels/anuradhapura.jpg',
    imageAlt: 'Sacred stupa in Anuradhapura on the Buddhist Pilgrimage route',
    duration: null,
    price: null,
    status: 'suggested',
    seniorFriendly: true,
  },
  {
    id: 'pkg-hill-country',
    slug: 'relaxing-hill-country-tour',
    packageName: 'Relaxing Hill Country Tour',
    category: 'Hill Country',
    route: 'Kandy → Nuwara Eliya → Ella',
    destinations: ['Kandy', 'Nuwara Eliya', 'Ella'],
    overview:
      'Cool mountain air, emerald Ceylon tea estates, lakeside strolls, and the iconic Nine Arch Bridge at an unhurried highland pace.',
    highlights: [
      'Kandy cultural heritage & botanical gardens',
      'Nuwara Eliya tea plantations & Gregory Lake',
      'Scenic highland train route options',
      'Nine Arch Bridge & valley vistas in Ella',
    ],
    image: '/images/travels/ella.jpg',
    imageAlt: 'Nine Arch Bridge in Ella on the Relaxing Hill Country route',
    duration: null,
    price: null,
    status: 'suggested',
    seniorFriendly: true,
  },
  {
    id: 'pkg-beach-relaxation',
    slug: 'beach-and-relaxation-tour',
    packageName: 'Beach & Relaxation Tour',
    category: 'Beach & Leisure',
    route: 'Bentota → Galle → Mirissa',
    destinations: ['Bentota', 'Galle', 'Mirissa'],
    overview:
      'A tranquil southern coastline itinerary combining golden resort beaches, historic Galle Fort ramparts, and Mirissa ocean sunsets.',
    highlights: [
      'Calm beachfront relaxation in Bentota',
      'UNESCO Galle Dutch Fort & lighthouse heritage',
      'Scenic crescent bay views in Mirissa',
      'Comfortable coastal pace for families & seniors',
    ],
    image: '/images/travels/galle.jpg',
    imageAlt: 'Galle Dutch Fort ramparts along the Southern Coast route',
    duration: null,
    price: null,
    status: 'suggested',
    seniorFriendly: true,
  },
  {
    id: 'pkg-nature-wildlife',
    slug: 'nature-and-wildlife-tour',
    packageName: 'Nature & Wildlife Tour',
    category: 'Wildlife & Nature',
    route: 'Minneriya → Sigiriya → Habarana',
    destinations: ['Minneriya', 'Sigiriya', 'Habarana'],
    overview:
      'Discover Sri Lanka’s wild elephant habitats and ancient Cultural Triangle landscapes with comfortable nature coordination.',
    highlights: [
      'Wildlife safari at Minneriya National Park',
      'Sigiriya Lion Rock & royal water gardens',
      'Habarana countryside & village hospitality',
      'Flexible private or family safari pacing',
    ],
    image: '/images/travels/minneriya.jpg',
    imageAlt: 'Wild elephants at Minneriya National Park',
    duration: null,
    price: null,
    status: 'suggested',
    seniorFriendly: true,
  },
];

export function getDestinationBySlug(slug: string): Destination | undefined {
  return DESTINATIONS.find((dest) => dest.slug === slug);
}
