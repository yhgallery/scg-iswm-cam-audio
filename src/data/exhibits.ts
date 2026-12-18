import { FloorLevel, TrackId } from '../config/audioConfig';

export interface TranscriptSegment {
  id: string;
  startTime: number;
  endTime: number;
  text: string;
}

export interface ExhibitItem {
  id: TrackId;
  title: string;
  floor?: FloorLevel;
  image: string;
  imageAlt: string;
  imageFit?: 'cover' | 'contain';
  imagePosition?: string;
  subStops?: TrackId[];
}

export const MAIN_EXHIBITS: ExhibitItem[] = [
  {
    id: 'welcome',
    title: "Welcome & Singapore's Urban Transformation",
    floor: 'L1',
    image: '/assets/aistudio/image_e2212675.png',
    imageAlt:
      "Panoramic view of Singapore's downtown Marina Bay skyline reflecting across the waterfront.",
    imageFit: 'cover',
    imagePosition: 'object-center',
  },
  {
    id: 'longTermPlanning',
    title: 'Long-Term Planning',
    floor: 'L1',
    image: '/assets/aistudio/image_c5efee23.png',
    imageAlt:
      'Singapore Long-Term Plan land-use map showing residential, commercial, nature corridors, and future reclamation zones with legend.',
    imageFit: 'contain',
    imagePosition: 'object-center',
  },
  {
    id: 'islandwide',
    title: 'Islandwide Model',
    floor: 'L1',
    image: '/assets/exhibits/islandwide.png',
    imageAlt:
      'Illuminated Islandwide architectural scale model of Singapore displayed inside the Singapore City Gallery.',
    imageFit: 'cover',
    imagePosition: 'object-bottom',
    subStops: ['gsw', 'longIsland', 'payaLebar'],
  },
  {
    id: 'centralArea',
    title: 'Central Area Model',
    floor: 'L2',
    image: '/assets/exhibits/central_area.png',
    imageAlt:
      'Detailed architectural scale model of Singapore Central Area buildings, streets, and greenery.',
    imageFit: 'cover',
    imagePosition: 'object-[50%_92%]',
  },
  {
    id: 'dreamLab',
    title: 'Dream Lab',
    floor: 'L1',
    image: '/assets/exhibits/dream_lab.png',
    imageAlt:
      'Dream Lab exhibition gallery showcasing Sembawang Shipyard urban renewal panels and interactive displays.',
    imageFit: 'cover',
    imagePosition: 'object-[50%_22%]',
  },
  {
    id: 'conclusion',
    title: 'Conclusion',
    image: '/assets/exhibits/conclusion.png',
    imageAlt:
      'Modern biophilic Singapore civic courtyard with lush terraced greenery, architectural canopy, and public gathering spaces.',
    imageFit: 'cover',
    imagePosition: 'object-[50%_12%]',
  },
];

export const TRANSCRIPTS: Record<TrackId, TranscriptSegment[]> = {
  welcome: [
    {
      id: 'w-1',
      startTime: 0,
      endTime: 48,
      text: "Welcome to the Singapore City Gallery at the URA Centre. As you step into our Level 1 gallery, take a moment to look along the transformation wall beside you. Just over six decades ago, Singapore faced acute housing shortages, severe congestion along the Singapore River, and limited land and water resources.",
    },
    {
      id: 'w-2',
      startTime: 48,
      endTime: 102,
      text: "What makes Singapore's urban story distinct is not simply how quickly skyscrapers rose, but how physical planning was treated as a disciplined, collective craft. From the first Concept Plan in 1971, planners asked a bold question: how can a small island-state house every citizen well, provide good jobs near home, and still preserve green lungs and waterways?",
    },
    {
      id: 'w-3',
      startTime: 102,
      endTime: 168,
      text: "Notice how the archival panels trace the Ring Concept—organising high-density new towns around the Central Water Catchment, linked together by Mass Rapid Transit corridors and expressways. At the same time, historic districts like Chinatown, Kampong Gelam, and Little India were carefully conserved so our cultural memory stayed woven into everyday street life.",
    },
    {
      id: 'w-4',
      startTime: 168,
      endTime: 240,
      text: "As you move through the gallery today, this audio guide will accompany you across Levels 1 and 2. You can listen in sequence, bookmark stops you wish to revisit, or jump straight to any exhibit that catches your eye. Whenever you are ready, proceed ahead to explore how Singapore plans decades into the future.",
    },
  ],
  longTermPlanning: [
    {
      id: 'ltp-1',
      startTime: 0,
      endTime: 52,
      text: "Urban planning in Singapore works on two interlocking horizons: the Long-Term Plan, which looks forty to fifty years ahead, and the statutory Master Plan, which translates those broad strategies into detailed land-use guidelines for the next ten to fifteen years.",
    },
    {
      id: 'ltp-2',
      startTime: 52,
      endTime: 108,
      text: "On the backlit tables before you, every colour represents a careful trade-off. Because Singapore is both a city and a sovereign nation, our island must fit ports, water catchments, nature reserves, military training areas, homes, and business districts within roughly 735 square kilometres.",
    },
    {
      id: 'ltp-3',
      startTime: 108,
      endTime: 162,
      text: "To avoid locking future generations into rigid choices, URA safeguards 'white sites' and flexible reserve land, while constantly reviewing plans every five to ten years. Public engagements—ranging from neighbourhood walks to islandwide exhibitions—bring residents' lived experiences directly into each revision.",
    },
    {
      id: 'ltp-4',
      startTime: 162,
      endTime: 210,
      text: "Look closely at the decentralisation overlays. By growing regional centres in Jurong Lake District, Tampines, and Woodlands, planners bring workplaces closer to homes, shorten daily commutes, and give every part of the island its own vibrant civic heart.",
    },
  ],
  islandwide: [
    {
      id: 'iw-1',
      startTime: 0,
      endTime: 58,
      text: "Standing around the Islandwide Model, you can see the entire geography of Singapore in a single sweep. Notice the lush emerald spine running through the centre of the island—our Bukit Timah and Central Catchment Nature Reserves—which anchors our ecological corridors and supplies vital rainwater.",
    },
    {
      id: 'iw-2',
      startTime: 58,
      endTime: 122,
      text: "Radiating outward from the central core is our network of public housing towns, MRT lines, and more than 380 kilometres of Park Connectors. Rather than placing nature at the edges, Singapore weaves greenery through estates, canals, and rooftops—transforming our Garden City legacy into a City in Nature.",
    },
    {
      id: 'iw-3',
      startTime: 122,
      endTime: 196,
      text: "Look towards the western tip at Tuas, where Singapore is consolidating its container port operations into a single next-generation automated terminal. This bold consolidation unlocks prime coastal land along the southern shoreline for future waterfront living and public promenades.",
    },
    {
      id: 'iw-4',
      startTime: 196,
      endTime: 270,
      text: "Before moving upstairs, take a moment to explore the three Future Developments highlighted right beside this model: the Greater Southern Waterfront, the 'Long Island' coastal protection study along East Coast, and the transformation of Paya Lebar Air Base into a new generation town.",
    },
  ],
  gsw: [
    {
      id: 'gsw-1',
      startTime: 0,
      endTime: 44,
      text: "Stretching 30 kilometres from Gardens by the Bay East all the way to Pasir Panjang, the Greater Southern Waterfront is one of Singapore's most ambitious urban renewal corridors—six times the size of Marina Bay.",
    },
    {
      id: 'gsw-2',
      startTime: 44,
      endTime: 92,
      text: "As city terminals at Tanjong Pagar, Keppel, and Brani gradually relocate to Tuas Port, this historic maritime edge is opening up for public and private housing, waterfront offices, and continuous green corridors linking Mount Faber to Labrador Nature Reserve.",
    },
    {
      id: 'gsw-3',
      startTime: 92,
      endTime: 135,
      text: "Key industrial landmarks—such as the former Pasir Panjang Power Stations—are slated for adaptive reuse, ensuring the district celebrates its working harbour heritage while welcoming a new chapter of coastal liveability.",
    },
  ],
  longIsland: [
    {
      id: 'li-1',
      startTime: 0,
      endTime: 36,
      text: "As a low-lying island nation, protecting our coastlines from rising sea levels is an existential priority. Along the southeastern shore of East Coast Park, technical agencies are studying an innovative concept known as 'Long Island'.",
    },
    {
      id: 'li-2',
      startTime: 36,
      endTime: 72,
      text: "Rather than building tall, utilitarian sea walls that would cut residents off from the sea, 'Long Island' proposes reclaiming around 800 hectares of elevated land at a higher level to form a multi-functional coastal barrier.",
    },
    {
      id: 'li-3',
      startTime: 72,
      endTime: 105,
      text: "In doing so, the enclosed water body becomes a new freshwater reservoir, while the reclaimed islands create around 20 kilometres of new coastal and reservoir parks—tripling waterfront recreational space along East Coast.",
    },
  ],
  payaLebar: [
    {
      id: 'pl-1',
      startTime: 0,
      endTime: 48,
      text: "From the 2030s onward, the relocation of Paya Lebar Air Base will free up roughly 800 hectares of land—about five times the area of Toa Payoh—along with lifting building height restrictions across neighbouring towns in the east.",
    },
    {
      id: 'pl-2',
      startTime: 48,
      endTime: 102,
      text: "Envisioned as a sustainable, car-lite next-generation town, the redevelopment plans to honour the site's rich aviation history. The iconic 3.8-kilometre runway could be reimagined as a central green spine and lively community boulevard.",
    },
    {
      id: 'pl-3',
      startTime: 102,
      endTime: 150,
      text: "Former control towers, hangars, and apron spaces offer distinctive canvases for creative studios, heritage galleries, and civic plazas—blending around 150,000 future homes with jobs, parks, and unmistakable eastern character.",
    },
  ],
  centralArea: [
    {
      id: 'ca-1',
      startTime: 0,
      endTime: 56,
      text: "Welcome to Level 2 and the centrepiece of the Singapore City Gallery: the architectural scale model of our Central Area. Crafted at a meticulous 1:400 scale, this model covers Marina Bay, the Singapore River, Orchard Road, and the surrounding historic districts.",
    },
    {
      id: 'ca-2',
      startTime: 56,
      endTime: 114,
      text: "Notice how Marina Bay sits as a gleaming extension of the original downtown core. Reclaimed steadily between the 1970s and 1990s, the bay was designed around a continuous 3.5-kilometre public waterfront promenade—ensuring the water's edge belongs to everyone, not just private developments.",
    },
    {
      id: 'ca-3',
      startTime: 114,
      endTime: 170,
      text: "Scan slightly inland from the skyline of Raffles Place and Marina Bay Financial Centre. Right alongside high-density towers, you will spot the low-rise tiled roofs of Chinatown, Boat Quay, and Telok Ayer. This deliberate contrast preserves human scale and architectural continuity.",
    },
    {
      id: 'ca-4',
      startTime: 170,
      endTime: 225,
      text: "Through the CBD Incentive Scheme, older office buildings in the Central Area are now being rejuvenated into vibrant mixed-use developments with homes, hotels, and lively street-level plazas—turning the downtown into a 24/7 neighbourhood where people both work and live.",
    },
  ],
  dreamLab: [
    {
      id: 'dl-1',
      startTime: 0,
      endTime: 45,
      text: "Step inside Dream Lab, a hands-on civic studio where urban planning opens its sketchbook to every visitor. Great cities are never built by master plans alone; they are shaped by the daily habits, hopes, and ideas of the people who inhabit them.",
    },
    {
      id: 'dl-2',
      startTime: 45,
      endTime: 96,
      text: "Around this space, explore how architects and communities test new approaches to tropical comfort—from wind-corridor street layouts and shaded pedestrian arcades to skyrise greenery that cools surrounding air temperatures naturally.",
    },
    {
      id: 'dl-3',
      startTime: 96,
      endTime: 140,
      text: "We are also rethinking how spaces flex across the hours of the day: school fields opening for weekend community sports, under-viaduct paths turning into active cycling trails, and hawker centres anchoring multigenerational bonding.",
    },
    {
      id: 'dl-4',
      startTime: 140,
      endTime: 180,
      text: "Take a few minutes to interact with the exhibits here and imagine what makes a neighbourhood feel genuinely like home to you—because the choices we make together today become the everyday city of 2050.",
    },
  ],
  conclusion: [
    {
      id: 'con-1',
      startTime: 0,
      endTime: 48,
      text: "As your journey through the Singapore City Gallery draws to a close, pause to look back across the stories you have encountered—from humble shophouse corridors to bold coastal resilience and lush sky-gardens.",
    },
    {
      id: 'con-2',
      startTime: 48,
      endTime: 100,
      text: "Singapore's urban journey is never finished. Climate change, an ageing population, and evolving ways of living and working invite us to keep innovating with care, humility, and long-term stewardship.",
    },
    {
      id: 'con-3',
      startTime: 100,
      endTime: 150,
      text: "Every park bench, shaded walkway, conserved façade, and neighbourhood plaza is the outcome of countless conversations between planners, designers, and citizens who care deeply about our shared island home.",
    },
    {
      id: 'con-4',
      startTime: 150,
      endTime: 195,
      text: "Thank you for visiting the Singapore City Gallery. Tap Journey Summary at the top of your screen to review your saved bookmarks, see your listening stats, and share your reflections with our URA team.",
    },
  ],
};
