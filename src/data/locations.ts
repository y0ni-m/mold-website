export interface Location {
  slug: string;
  city: string;
  region: string;
  state: string;
  description: string;
  highlights: string[];
  challenges: string[];
  neighborhoods: string[];
  zipCodes: string[];
}

export const locations: Location[] = [
  {
    slug: "miami",
    city: "Miami",
    region: "South Florida",
    state: "FL",
    description: "Miami's tropical climate, with high humidity levels averaging 75% year-round and frequent afternoon thunderstorms, creates ideal conditions for mold growth. Our Miami team specializes in addressing mold issues in high-rise condos, waterfront properties, and homes affected by hurricane damage.",
    highlights: [
      "Serving Miami-Dade County for over 15 years",
      "Specialists in high-rise condo mold remediation",
      "Hurricane damage and flood restoration experts",
      "Bilingual technicians (English/Spanish)",
    ],
    challenges: [
      "Year-round high humidity (75%+ average)",
      "Frequent tropical storms and hurricanes",
      "Salt air corrosion accelerating moisture damage",
      "Older buildings with outdated ventilation",
    ],
    neighborhoods: ["Brickell", "Coral Gables", "Coconut Grove", "Little Havana", "Wynwood", "Miami Beach", "Kendall", "Doral"],
    zipCodes: ["33101", "33125", "33129", "33130", "33131", "33132", "33133", "33134", "33135", "33136"],
  },
  {
    slug: "fort-lauderdale",
    city: "Fort Lauderdale",
    region: "South Florida",
    state: "FL",
    description: "Known as the 'Venice of America' for its extensive canal system, Fort Lauderdale properties face unique mold challenges from waterfront living. Our team understands the specific needs of canal-side homes, yacht clubs, and the many waterfront condominiums throughout Broward County.",
    highlights: [
      "Waterfront property specialists",
      "Marina and yacht mold remediation",
      "Rapid response throughout Broward County",
      "Insurance claim assistance experts",
    ],
    challenges: [
      "Extensive canal system increases moisture exposure",
      "Waterfront properties prone to flooding",
      "High water table affecting foundations",
      "Boat and yacht mold issues",
    ],
    neighborhoods: ["Las Olas", "Victoria Park", "Rio Vista", "Harbor Beach", "Lauderdale-by-the-Sea", "Wilton Manors", "Oakland Park", "Pompano Beach"],
    zipCodes: ["33301", "33304", "33305", "33306", "33308", "33309", "33311", "33312", "33315", "33316"],
  },
  {
    slug: "orlando",
    city: "Orlando",
    region: "Central Florida",
    state: "FL",
    description: "Orlando's position in Central Florida means dealing with intense summer humidity, frequent afternoon thunderstorms, and the aftermath of tropical systems. We serve residential communities, vacation rentals, and commercial properties throughout Orange County and surrounding areas.",
    highlights: [
      "Vacation rental mold specialists",
      "Theme park area property experts",
      "New construction and older home services",
      "Commercial property remediation",
    ],
    challenges: [
      "Intense summer humidity and heat",
      "Frequent afternoon thunderstorms",
      "Vacation properties sitting vacant",
      "Rapid development with varying construction quality",
    ],
    neighborhoods: ["Downtown Orlando", "Winter Park", "Dr. Phillips", "Lake Nona", "Baldwin Park", "College Park", "Thornton Park", "Kissimmee"],
    zipCodes: ["32801", "32803", "32804", "32806", "32807", "32808", "32809", "32810", "32811", "32812"],
  },
  {
    slug: "tampa",
    city: "Tampa",
    region: "Tampa Bay Area",
    state: "FL",
    description: "Tampa Bay's coastal location combines Gulf moisture with Florida's subtropical climate, creating persistent mold challenges. Our Tampa team serves the entire Bay Area, from historic Ybor City homes to modern South Tampa residences and Westshore business district properties.",
    highlights: [
      "Tampa Bay Area coverage",
      "Historic home restoration specialists",
      "Commercial and industrial services",
      "Post-hurricane rapid response",
    ],
    challenges: [
      "Gulf Coast humidity and salt air",
      "Historic homes with original materials",
      "Flood zones throughout the bay area",
      "Aging infrastructure in established neighborhoods",
    ],
    neighborhoods: ["South Tampa", "Ybor City", "Hyde Park", "Seminole Heights", "Westshore", "Carrollwood", "Temple Terrace", "Brandon"],
    zipCodes: ["33601", "33602", "33603", "33604", "33605", "33606", "33607", "33609", "33610", "33611"],
  },
  {
    slug: "jacksonville",
    city: "Jacksonville",
    region: "Northeast Florida",
    state: "FL",
    description: "As Florida's largest city by area, Jacksonville presents diverse mold challenges from beach communities to riverfront properties to inland neighborhoods. Our Jacksonville team covers Duval County and surrounding areas with comprehensive mold services.",
    highlights: [
      "Largest coverage area in Northeast Florida",
      "Beach and riverfront specialists",
      "Military family discounts available",
      "Same-day inspections available",
    ],
    challenges: [
      "Coastal humidity from Atlantic Ocean",
      "St. Johns River flooding concerns",
      "Diverse property types across large area",
      "Older homes in historic districts",
    ],
    neighborhoods: ["Jacksonville Beach", "Riverside", "San Marco", "Mandarin", "Arlington", "Southside", "Ponte Vedra", "Orange Park"],
    zipCodes: ["32099", "32201", "32202", "32204", "32205", "32206", "32207", "32208", "32209", "32210"],
  },
  {
    slug: "west-palm-beach",
    city: "West Palm Beach",
    region: "South Florida",
    state: "FL",
    description: "West Palm Beach and Palm Beach County feature luxury estates, waterfront condos, and growing suburban communities, all facing Florida's persistent moisture challenges. Our team provides discreet, professional service to some of South Florida's most prestigious properties.",
    highlights: [
      "Luxury property specialists",
      "Discreet service for high-profile clients",
      "Palm Beach Island coverage",
      "Estate and large property experts",
    ],
    challenges: [
      "Oceanfront salt air and moisture",
      "Large estate properties with complex systems",
      "Historic Palm Beach architecture",
      "Hurricane season vulnerability",
    ],
    neighborhoods: ["Palm Beach Island", "Downtown West Palm", "Northwood", "El Cid", "Wellington", "Jupiter", "Palm Beach Gardens", "Boca Raton"],
    zipCodes: ["33401", "33402", "33403", "33404", "33405", "33406", "33407", "33408", "33409", "33410"],
  },
  {
    slug: "fort-myers",
    city: "Fort Myers",
    region: "Southwest Florida",
    state: "FL",
    description: "Southwest Florida's Gulf Coast location means Fort Myers properties face intense humidity, hurricane threats, and unique challenges from the Caloosahatchee River. Our team has extensive experience with post-hurricane remediation, particularly after recent major storms.",
    highlights: [
      "Hurricane Ian recovery specialists",
      "Gulf Coast moisture experts",
      "Rapid emergency response",
      "Island property service (Sanibel, Captiva)",
    ],
    challenges: [
      "Major hurricane damage zones",
      "Gulf Coast humidity and storms",
      "River and canal flooding",
      "Barrier island accessibility",
    ],
    neighborhoods: ["Downtown Fort Myers", "Fort Myers Beach", "Cape Coral", "Sanibel Island", "Captiva", "Estero", "Bonita Springs", "Lehigh Acres"],
    zipCodes: ["33901", "33902", "33903", "33904", "33905", "33906", "33907", "33908", "33912", "33913"],
  },
  {
    slug: "naples",
    city: "Naples",
    region: "Southwest Florida",
    state: "FL",
    description: "Naples' reputation for luxury living means property owners expect the highest quality service. Our Naples team provides premium mold remediation services to estates, golf course communities, and beachfront properties throughout Collier County.",
    highlights: [
      "Premium service for luxury properties",
      "Golf course community specialists",
      "Beachfront property experts",
      "Confidential high-end client service",
    ],
    challenges: [
      "High-end finishes requiring careful remediation",
      "Large estates with complex HVAC systems",
      "Seasonal resident properties sitting vacant",
      "Gulf Coast hurricane exposure",
    ],
    neighborhoods: ["Old Naples", "Port Royal", "Pelican Bay", "Park Shore", "Vanderbilt Beach", "Marco Island", "Ave Maria", "Golden Gate"],
    zipCodes: ["34101", "34102", "34103", "34104", "34105", "34108", "34109", "34110", "34112", "34113"],
  },
  {
    slug: "sarasota",
    city: "Sarasota",
    region: "Southwest Florida",
    state: "FL",
    description: "Sarasota's cultural richness extends to its diverse architecture, from historic downtown buildings to modern Siesta Key beach homes. Our team understands the unique needs of Sarasota's varied property types and the challenges of Gulf Coast living.",
    highlights: [
      "Historic building restoration",
      "Siesta Key and barrier island service",
      "Arts district property specialists",
      "Retirement community experts",
    ],
    challenges: [
      "Mix of historic and modern properties",
      "Barrier island moisture exposure",
      "Seasonal population fluctuations",
      "Cultural venue and gallery requirements",
    ],
    neighborhoods: ["Downtown Sarasota", "Siesta Key", "Longboat Key", "St. Armands", "Lido Key", "Lakewood Ranch", "Bradenton", "Venice"],
    zipCodes: ["34230", "34231", "34232", "34233", "34234", "34235", "34236", "34237", "34238", "34239"],
  },
  {
    slug: "gainesville",
    city: "Gainesville",
    region: "North Central Florida",
    state: "FL",
    description: "Home to the University of Florida, Gainesville combines student housing, historic neighborhoods, and modern developments. Our team serves the unique needs of landlords, property managers, and homeowners throughout Alachua County.",
    highlights: [
      "Student housing specialists",
      "Property management partnerships",
      "Historic Gainesville home experts",
      "University area rapid response",
    ],
    challenges: [
      "High-turnover rental properties",
      "Older student housing buildings",
      "Historic district preservation requirements",
      "North Florida humidity patterns",
    ],
    neighborhoods: ["Downtown Gainesville", "University Area", "Haile Plantation", "Tioga", "Duck Pond", "Newberry", "Archer", "High Springs"],
    zipCodes: ["32601", "32603", "32605", "32606", "32607", "32608", "32609", "32610", "32611", "32612"],
  },
  {
    slug: "tallahassee",
    city: "Tallahassee",
    region: "North Florida",
    state: "FL",
    description: "Florida's capital city features a unique blend of government buildings, two major universities, and diverse residential areas. Our Tallahassee team understands both the historic preservation needs and modern building requirements of the capital region.",
    highlights: [
      "Government building certified",
      "University property specialists",
      "Historic Capitol area experts",
      "North Florida coverage",
    ],
    challenges: [
      "Government building security requirements",
      "Historic preservation standards",
      "University facility regulations",
      "North Florida climate variations",
    ],
    neighborhoods: ["Downtown Tallahassee", "Midtown", "Killearn", "Southwood", "Betton Hills", "Myers Park", "Lake Jackson", "Thomasville Road"],
    zipCodes: ["32301", "32302", "32303", "32304", "32305", "32306", "32307", "32308", "32309", "32310"],
  },
  {
    slug: "boca-raton",
    city: "Boca Raton",
    region: "South Florida",
    state: "FL",
    description: "Boca Raton's affluent communities, from oceanfront estates to gated golf communities, demand exceptional service. Our team provides the premium mold remediation services that Boca Raton property owners expect, with attention to high-end finishes and materials.",
    highlights: [
      "Luxury home specialists",
      "Gated community experience",
      "High-end finish protection",
      "FAU area service",
    ],
    challenges: [
      "Premium materials requiring specialized care",
      "Large properties with complex systems",
      "HOA and community standards",
      "Coastal humidity and salt exposure",
    ],
    neighborhoods: ["Downtown Boca", "Boca West", "Royal Palm Yacht Club", "Mizner Park", "Town Center", "West Boca", "Delray Beach", "Highland Beach"],
    zipCodes: ["33427", "33428", "33429", "33431", "33432", "33433", "33434", "33486", "33487", "33496"],
  },
];

export function getLocationBySlug(slug: string): Location | undefined {
  return locations.find((location) => location.slug === slug);
}

export function getAllLocationSlugs(): string[] {
  return locations.map((location) => location.slug);
}

export function getLocationsByRegion(): { [region: string]: Location[] } {
  return locations.reduce((acc, location) => {
    if (!acc[location.region]) {
      acc[location.region] = [];
    }
    acc[location.region].push(location);
    return acc;
  }, {} as { [region: string]: Location[] });
}
