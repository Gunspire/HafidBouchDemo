export type NicheId = "revamo" | (string & {});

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

const REVAMO: NicheConfig = {
  id: "revamo",
  companyName: "Revamo B.V.",
  tradeSingular: "Slijtage Specialist",
  tradePlural: "Slijtage Oplossingen",
  heroBadge: "Specialisten in Slijtage Oplossingen",
  heroTitle: "Vlamspuiten, lasercladden en precisiebewerking tegen slijtage en corrosie",
  heroHeadlineWithCompany:
    "{companyName} — vlamspuiten, lasercladden en precisiebewerking in [[LOCATION]] tegen slijtage en corrosie.",
  heroSubtitle:
    "Ontdek onze oplossingen voor functionele verbeteringen, reparaties en bewerkingen tegen slijtage, wrijving en corrosie.",
  heroImages: ["hero.jpg"],
  whyChooseImage: "about.jpg",
  ctaBandImage: "Naafhuis-scheepsschroef-608.jpg",
  bottomCtaImage: "projectleider-thumb.jpg",
  beforeAfter: { before: "adhesieve-slijtage.png", after: "maatherstel.png" },
  gallery: [
    { id: "A", filename: "Chemische-industrie-170.jpg", alt: "Chemische industrie", location: "Meppel" },
    { id: "B", filename: "Defensie-175.JPG", alt: "Defensie project", location: "Meppel" },
    { id: "C", filename: "Landbouw-176.jpg", alt: "Landbouw toepassingen", location: "Meppel" },
    { id: "D", filename: "Olie--Gas-.jpeg", alt: "Olie & Gas toepassingen", location: "Meppel" },
  ],
  projects: [
    {
      img: "Naafhuis-scheepsschroef-608.jpg",
      title: "Naafhuis Scheepsschroef",
      loc: "Maritieme sector",
      date: "Continu",
      duration: "Op aanvraag",
      highlights: ["Maatherstel", "Corrosiebescherming", "Slijtvast"],
      alt: "Herstel van naafhuis scheepsschroef",
    },
    {
      img: "Windmolen-as-595.JPG",
      title: "Windmolen As",
      loc: "Duurzame energie",
      date: "Continu",
      duration: "Op aanvraag",
      highlights: ["Lasercladden", "As-reparatie", "Lange levensduur"],
      alt: "Reparatie en bescherming van windmolen as",
    },
    {
      img: "Tandwiel-as-519.JPG",
      title: "Tandwiel As",
      loc: "Aandrijftechniek",
      date: "Continu",
      duration: "Op aanvraag",
      highlights: ["Vlamspuiten", "Precisie bewerking", "Maatherstel"],
      alt: "Nauwkeurig herstel van tandwiel as",
    },
  ],
  servicesHeading: "Welke technieken gebruiken we?",
  services: [
    {
      title: "Vlamspuiten",
      description: "Vlamspuiten, ook wel thermisch spuiten genoemd, is een techniek waarbij (plaatselijk) een deklaag op een onderdeel wordt aangebracht, om zodoende het onderdeel functioneel te verbeteren. Hiervoor gebruikt Revamo metalen, metaallegeringen...",
      imageFilename: "vlamspuiter-thumb.jpg",
      href: "#contact",
    },
    {
      title: "Lasercladden",
      description: "Lasercladden, ook wel Laser Metal Deposition (LMD) genoemd, is een nieuw proces waarbij een laser gebruikt wordt om een dunne laag van het werkstuk te smelten en te vermengen met een toegevoegd metaalpoeder. Hierdoor wordt een nieuwe laag...",
      imageFilename: "projectleider-thumb.jpg",
      href: "#contact",
    },
    {
      title: "Bewerkingen",
      description: "De vakmensen van Revamo hebben de beschikking over een breed machinepark. De combinatie van ervaren vakmensen met de juiste machines zorgt er voor dat kwalitatief hoogwaardige oplossingen geboden worden...",
      imageFilename: "verspaner-thumb.jpg",
      href: "#contact",
    },
  ],
};

export function getNicheConfig(niche?: string): NicheConfig {
  return REVAMO;
}
