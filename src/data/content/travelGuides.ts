import type { ArticleBase } from "@/types";

export const travelGuides: ArticleBase[] = [
  {
    slug: "dubai-travel-guide",
    title: "Dubai travel guide: planning your first visit",
    metaTitle: "Dubai Travel Guide",
    description: "A planning guide to Dubai covering entry requirements, when to go, getting around and experiences like desert safaris and city tours.",
    excerpt: "Dubai combines modern city life with desert experiences. Here is how to plan a first visit sensibly.",
    category: "Destination guides",
    publishedAt: "2026-12-12",
    updatedAt: "2026-12-12",
    readingMinutes: 5,
    sections: [
      {
        id: "before-you-go",
        heading: "Before you go",
        paragraphs: [
          "Entry rules depend on your nationality, so check whether you need a visa in advance and which authority issues it. Keep your passport validity and accommodation details ready.",
        ],
      },
      {
        id: "when-to-visit",
        heading: "When to visit",
        paragraphs: [
          "Summers are very hot, so many visitors prefer the cooler months. Outdoor activities such as desert safaris are usually more comfortable in cooler weather.",
        ],
      },
      {
        id: "getting-around",
        heading: "Getting around",
        paragraphs: [
          "Dubai has a metro, taxis, ride-hailing and private transfers. For arrival days, a pre-arranged airport transfer saves time, especially with luggage or children.",
        ],
      },
      {
        id: "experiences",
        heading: "Experiences to consider",
        paragraphs: [
          "Popular choices include a desert safari, a city tour, visits to major landmarks and shopping districts. Ask for a written list of inclusions before booking any activity.",
        ],
        bullets: ["Desert safari", "City sightseeing", "Helicopter tour", "Airport transfer and chauffeur service"],
      },
    ],
    related: ["/visa/united-arab-emirates", "/activities/desert-safari", "/activities/airport-transfer"],
  },
  {
    slug: "malaysia-travel-guide",
    title: "Malaysia travel guide: cities, culture and planning tips",
    metaTitle: "Malaysia Travel Guide",
    description: "Plan a trip to Malaysia: entry checks, city and nature options, food culture and practical travel tips.",
    excerpt: "From Kuala Lumpur's skyline to island and highland escapes, Malaysia suits short trips and longer stays.",
    category: "Destination guides",
    publishedAt: "2026-12-12",
    updatedAt: "2026-12-12",
    readingMinutes: 4,
    sections: [
      {
        id: "entry-checks",
        heading: "Entry checks",
        paragraphs: [
          "Confirm whether your nationality needs a visa and whether any digital arrival registration is required before you fly. Rules are published by the immigration authority.",
        ],
      },
      {
        id: "where-to-go",
        heading: "Where to go",
        paragraphs: [
          "Kuala Lumpur is the main gateway for city sightseeing and shopping. Travellers often add heritage towns, beaches, islands or highland areas depending on the time they have.",
        ],
      },
      {
        id: "food-and-culture",
        heading: "Food and culture",
        paragraphs: [
          "Malaysia's food reflects its multicultural communities. Ask locals for recommendations and check food preferences if you follow dietary rules.",
        ],
      },
      {
        id: "practical-tips",
        heading: "Practical tips",
        paragraphs: [
          "Carry light clothing, an umbrella for sudden rain and respectful attire for religious sites. Keep digital copies of your passport and booking details.",
        ],
      },
    ],
    related: ["/visa/malaysia", "/study-abroad/malaysia", "/tours/international"],
  },
  {
    slug: "thailand-travel-guide",
    title: "Thailand travel guide: getting started",
    metaTitle: "Thailand Travel Guide",
    description: "A starter guide to Thailand: entry rules to verify, regions to consider, getting around and planning tips.",
    excerpt: "Thailand offers cities, islands and mountains. A little planning on entry rules and routes goes a long way.",
    category: "Destination guides",
    publishedAt: "2026-12-12",
    updatedAt: "2026-12-12",
    readingMinutes: 4,
    sections: [
      {
        id: "entry-rules",
        heading: "Entry rules to verify",
        paragraphs: [
          "Thailand applies different arrangements by nationality, including visa exemptions and online visas. Check the official site for current rules and permitted length of stay.",
        ],
      },
      {
        id: "regions",
        heading: "Choosing a region",
        paragraphs: [
          "Bangkok is the usual starting point for city culture and food. Northern areas are known for mountains and heritage, while the south offers beaches and islands.",
        ],
      },
      {
        id: "transport",
        heading: "Transport",
        paragraphs: [
          "Domestic flights, trains, buses and ferries connect most regions. Allow buffer time between connections, especially in the rainy season.",
        ],
      },
      {
        id: "respect-local-customs",
        heading: "Respect local customs",
        paragraphs: [
          "Dress modestly at temples and follow local guidance on behaviour and photography. Respect for local customs and laws makes travel easier.",
        ],
      },
    ],
    related: ["/visa/thailand", "/tours/international", "/flights/international"],
  },
  {
    slug: "singapore-travel-guide",
    title: "Singapore travel guide: planning a short stay",
    metaTitle: "Singapore Travel Guide",
    description: "Planning a short trip to Singapore: entry and arrival requirements, getting around and respecting local rules.",
    excerpt: "Singapore is compact and efficient, but its rules are strict. Here is how to prepare.",
    category: "Destination guides",
    publishedAt: "2026-12-12",
    updatedAt: "2026-12-12",
    readingMinutes: 4,
    sections: [
      {
        id: "arrival-requirements",
        heading: "Arrival requirements",
        paragraphs: [
          "Check whether your nationality needs a visa and complete any electronic arrival card required before landing. Details are on the immigration authority's website.",
        ],
      },
      {
        id: "getting-around",
        heading: "Getting around",
        paragraphs: [
          "The city has a dense public transport network, and most visitors can reach major areas by metro and bus.",
        ],
      },
      {
        id: "know-the-rules",
        heading: "Know the rules",
        paragraphs: [
          "Singapore enforces rules on items you may bring in and on public behaviour. Read the official guidance before packing.",
        ],
      },
      {
        id: "plan-your-days",
        heading: "Plan your days",
        paragraphs: [
          "A few days are enough to cover major districts and attractions. Book popular attractions in advance when you can.",
        ],
      },
    ],
    related: ["/visa/singapore", "/flights/international", "/tours/international"],
  },
  {
    slug: "canada-travel-guide",
    title: "Canada travel guide: regions, seasons and entry basics",
    metaTitle: "Canada Travel Guide",
    description: "Plan a trip to Canada: when to go, which regions suit your interests, getting around and how to check visa or eTA requirements on the official site.",
    excerpt: "Canada is large, so a good plan starts with choosing regions and a season. Here is how to think it through.",
    category: "Destination guides",
    publishedAt: "2026-12-14",
    updatedAt: "2026-12-14",
    readingMinutes: 6,
    sections: [
      {
        id: "before-you-go",
        heading: "Before you go",
        paragraphs: [
          "Entry rules depend on your passport. Some travellers need a visitor visa, while others who are visa-exempt and arrive by air need an electronic travel authorisation (eTA). Check the Government of Canada's immigration pages for your nationality before booking anything non-refundable.",
          "Allow time for the application, because biometrics or supporting documents can be requested.",
        ],
      },
      {
        id: "regions",
        heading: "Regions and what they offer",
        paragraphs: [
          "Canada's distances are long, so most trips focus on one or two regions rather than the whole country.",
        ],
        bullets: ["Toronto and Niagara Falls for a city plus a famous natural attraction", "Montreal and Quebec City for French-speaking culture and old-town streets", "Vancouver and Vancouver Island for coast, mountains and ferries", "The Rockies around Banff and Jasper for lakes, hiking and wildlife"],
      },
      {
        id: "when-to-visit",
        heading: "When to visit",
        paragraphs: [
          "Summer suits hiking, lakes and city festivals. Autumn brings colour in the east. Winter suits skiing and snow activities but needs warm clothing and flexible plans. Popular mountain areas book up in peak months, so reserve early.",
        ],
      },
      {
        id: "getting-around",
        heading: "Getting around",
        paragraphs: [
          "Domestic flights connect the major cities. Within regions, many visitors rent a car, while cities such as Toronto, Montreal and Vancouver have public transport. Check driving rules and licence requirements if you plan to rent.",
        ],
      },
      {
        id: "planning-tips",
        heading: "Planning tips",
        paragraphs: [
          "Keep your itinerary, accommodation and travel insurance details together, since a clear plan also helps with any visa application. Never rely on third-party summaries for entry rules and always confirm on the official website.",
        ],
      },
    ],
    related: ["/visa/canada", "/visa/student-visa/canada", "/tourist-visa/canada", "/tours/international"],
  },
  {
    slug: "armenia-travel-guide",
    title: "Armenia travel guide: Yerevan, monasteries and mountain scenery",
    metaTitle: "Armenia Travel Guide",
    description: "A planning guide to Armenia covering Yerevan, Lake Sevan, historic monasteries, best seasons and how to check current entry requirements.",
    excerpt: "Armenia is compact, historic and easy to explore in a few days. Here is how to plan a first visit.",
    category: "Destination guides",
    publishedAt: "2026-12-14",
    updatedAt: "2026-12-14",
    readingMinutes: 5,
    sections: [
      {
        id: "before-you-go",
        heading: "Before you go",
        paragraphs: [
          "Entry rules depend on your nationality and can change, so check the Armenian Ministry of Foreign Affairs for the current visa or e-visa position. Keep your passport validity and accommodation details ready.",
        ],
      },
      {
        id: "highlights",
        heading: "Highlights",
        paragraphs: [
          "Armenia is small enough that many sights are a day trip from the capital.",
        ],
        bullets: ["Yerevan for museums, cafes and the Cascade complex", "Lake Sevan for a lakeside day out", "Garni Temple and Geghard Monastery near Yerevan", "Khor Virap, known for its view of Mount Ararat", "Tatev Monastery in the south for a scenic cable car ride"],
      },
      {
        id: "when-to-visit",
        heading: "When to visit",
        paragraphs: [
          "Spring and autumn are popular for sightseeing and walking. Summer is warm, and the higher regions are cooler. Winter brings snow in the mountains and suits those who want a quieter trip.",
        ],
      },
      {
        id: "getting-around",
        heading: "Getting around",
        paragraphs: [
          "Many visitors combine a few days in Yerevan with day trips by private car with a driver or organised tour. Distances between sights are short, but mountain roads take longer than the map suggests.",
        ],
      },
      {
        id: "plan-with-flyzan",
        heading: "Plan with Flyzan",
        paragraphs: [
          "If you are considering Armenia for a holiday, ask us about itineraries and flights. If you are considering study, see our student visa guidance and always check official sources for admission and visa rules.",
        ],
      },
    ],
    related: ["/visa/tourist-visa", "/visa/student-visa", "/flights/international", "/tours/international"],
  },
  {
    slug: "turkey-travel-guide",
    title: "Turkey travel guide: Istanbul, Cappadocia and the coast",
    metaTitle: "Turkey Travel Guide",
    description: "Plan a trip to Turkey: Istanbul, Cappadocia, Pamukkale and the coast, the best seasons, getting around and where to check e-visa rules.",
    excerpt: "Turkey packs historic cities, dramatic landscapes and beaches into one trip. Here is how to shape an itinerary.",
    category: "Destination guides",
    publishedAt: "2026-12-14",
    updatedAt: "2026-12-14",
    readingMinutes: 6,
    sections: [
      {
        id: "before-you-go",
        heading: "Before you go",
        paragraphs: [
          "Visa rules depend on your passport and can change. Turkey uses an official e-visa system for eligible nationalities, so use the government's own portal rather than third-party sites. Check the rules before booking.",
        ],
      },
      {
        id: "regions",
        heading: "Regions to consider",
        paragraphs: [
          "Most itineraries combine a city with one or two regional highlights.",
        ],
        bullets: ["Istanbul for historic mosques, bazaars and the Bosphorus", "Cappadocia for rock formations and valley walks", "Pamukkale for its terraces and ancient ruins", "The Aegean and Mediterranean coast for beach time"],
      },
      {
        id: "when-to-visit",
        heading: "When to visit",
        paragraphs: [
          "Spring and autumn are comfortable for sightseeing in cities and inland areas. Summer suits the coast but can be hot inland. Winter is quieter, with colder weather in central Turkey.",
        ],
      },
      {
        id: "getting-around",
        heading: "Getting around",
        paragraphs: [
          "Domestic flights save time between Istanbul and distant regions. Within cities, public transport and taxis are common. Allow generous time for transfers, because distances are large.",
        ],
      },
      {
        id: "plan-with-flyzan",
        heading: "Plan with Flyzan",
        paragraphs: [
          "We can help you compare flights and itineraries and explain the documents you may need. Visa decisions and entry rules remain with the Turkish authorities.",
        ],
      },
    ],
    related: ["/visa/tourist-visa", "/flights/international", "/tours/international"],
  },
];

export function getTravelGuide(slug: string) {
  return travelGuides.find((p) => p.slug === slug);
}
