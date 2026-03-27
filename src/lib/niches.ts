export type NicheId = "roadfix" | (string & {});

export type NicheService = {
  title: string;
  description: string;
  imageFilename: string;
  href?: string;
};

export type NicheConfig = {
  id: NicheId;
  companyName: string;
  tradeSingular: string;
  tradePlural: string;
  heroBadge: string;
  heroTitle: string;
  /** When `companyName` is shown: optional template. Use `{companyName}` and `[[LOCATION]]` (highlighted). */
  heroHeadlineWithCompany?: string;
  heroSubtitle: string;
  heroImages: string[];
  whyChooseImage: string;
  ctaBandImage: string;
  bottomCtaImage: string;
  beforeAfter: { before: string; after: string };
  gallery: Array<{ id: string; filename: string; alt: string; location: string }>;
  projects: Array<{
    img: string;
    title: string;
    loc: string;
    date: string;
    duration: string;
    highlights: string[];
    alt: string;
  }>;
  servicesHeading: string;
  services: NicheService[];
};

const ROADFIX: NicheConfig = {
  id: "roadfix",
  companyName: "RoadFix Nederland B.V.",
  tradeSingular: "Pechhulp & voertuigtransport",
  tradePlural: "Pechhulp & voertuigtransport",
  heroBadge: "24/7 landelijke dekking · vast tarief · eigen wagenpark",
  heroTitle: "Pechhulp op de weg en professioneel ophalen na autoverkoop — door heel Nederland",
  heroHeadlineWithCompany:
    "{companyName} — snelle pechhulp en voertuigtransport met vast tarief in [[LOCATION]] en landelijk.",
  heroSubtitle:
    "Transparante vaste prijzen zonder verrassingen. Band, accu, brandstof, motorstoring of veilig ophalen na verkoop — wij regelen het.",
  heroImages: ["mass_car_transport_hero.webp"],
  whyChooseImage: "rescue_fleet.webp",
  ctaBandImage: "mass_car_transport_hero.webp",
  bottomCtaImage: "pech.webp",
  beforeAfter: { before: "pech.webp", after: "carsale.webp" },
  gallery: [
    {
      id: "A",
      filename: "mass_car_transport_hero.webp",
      alt: "Voertuigtransport en wagenpark",
      location: "Nederland",
    },
    {
      id: "B",
      filename: "pech.webp",
      alt: "Pechhulp onderweg",
      location: "Snelwegen",
    },
    {
      id: "C",
      filename: "carsale.webp",
      alt: "Ophalen na autoverkoop",
      location: "Door het land",
    },
    {
      id: "D",
      filename: "rescue_fleet.webp",
      alt: "Reddings- en sleepvloot",
      location: "24/7 inzetbaar",
    },
  ],
  projects: [
    {
      img: "pech.webp",
      title: "Pechhulp A15 & A12",
      loc: "Randstad & oostelijke corridors",
      date: "Doorlopend",
      duration: "Gemiddeld < 45 min",
      highlights: ["Honderden interventies per maand", "Vast tarief", "Landelijke dekking"],
      alt: "Pechhulp langs de snelweg",
    },
    {
      img: "carsale.webp",
      title: "VW Golf Amsterdam → Utrecht",
      loc: "Particuliere verkoop",
      date: "2025",
      duration: "Zelfde dag",
      highlights: ["Sleuteloverdracht", "Veilig transport", "Koper tevreden"],
      alt: "Ophalen verkochte personenauto",
    },
    {
      img: "mass_car_transport_hero.webp",
      title: "Tesla Model 3 Groningen → Den Haag",
      loc: "Online verkoop",
      date: "2025",
      duration: "Geplande rit",
      highlights: [">450 voertuigen in 2025", "Dealer & particulier", "Administratieve ondersteuning"],
      alt: "Transport van elektrische auto",
    },
  ],
  servicesHeading: "Onze diensten & specialisaties",
  services: [
    {
      title: "Pechhulp op de weg (vast tarief)",
      description:
        "Snelle pechhulp voor bandenpech, accuproblemen, brandstoftekort, motorstoring en meer. Transparante vaste prijzen zonder verrassingen, ongeacht tijd of locatie in Nederland.",
      imageFilename: "pech.webp",
      href: "#contact",
    },
    {
      title: "Ophalen na autoverkoop",
      description:
        "Professionele ophaalservice na particuliere of dealer verkoop: veilig transport naar de nieuwe eigenaar of opslag. Optioneel sleuteloverdracht en administratieve ondersteuning.",
      imageFilename: "carsale.webp",
      href: "#contact",
    },
    {
      title: "Extra specialisaties",
      description:
        "24/7 landelijke dekking met eigen wagenpark, alternatief vervoer (taxi of leenauto) en kleine reparaties ter plaatse waar mogelijk.",
      imageFilename: "rescue_fleet.webp",
      href: "#contact",
    },
  ],
};

export function getNicheConfig(_niche?: string): NicheConfig {
  return ROADFIX;
}
