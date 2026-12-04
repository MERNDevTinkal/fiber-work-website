export type GalleryCategory =
  | "all"
  | "facades"
  | "entrances"
  | "domes"
  | "panels"
  | "workshop";

export interface GalleryItem {
  id: string;
  src: string;
  width: number;
  height: number;
  category: Exclude<GalleryCategory, "all">;
  spanClass?: string;
  aspectClass: string;
  captionEn: string;
  captionHinglish: string;
  altEn: string;
  altHinglish: string;
}

export interface VideoItem {
  id: string;
  src: string;
  poster: string;
  orientation: "portrait" | "landscape";
  titleEn: string;
  titleHinglish: string;
  captionEn: string;
  captionHinglish: string;
}

export interface ServiceItem {
  id: string;
  iconKey:
    | "layers"
    | "sparkles"
    | "building"
    | "crown"
    | "landmark"
    | "arch"
    | "columns"
    | "grid"
    | "flower"
    | "compass";
  image?: string;
  titleEn: string;
  titleHinglish: string;
  descriptionEn: string;
  descriptionHinglish: string;
}

export interface HeroImage {
  src: string;
  width: number;
  height: number;
  altEn: string;
  altHinglish: string;
}

export const HERO_IMAGES: HeroImage[] = [
  {
    src: "/assets/images/venue-facade-wide-01.webp",
    width: 1600,
    height: 719,
    altEn:
      "Grand sandstone and gold decorative banquet hall facade featuring cusped arches, carved pillars, and rooftop chhatris",
    altHinglish:
      "Sandstone aur gold decorative banquet hall facade jismein arches, pillars aur chhatri domes bane hain",
  },
  {
    src: "/assets/images/venue-facade-wide-02.webp",
    width: 1600,
    height: 719,
    altEn:
      "Panoramic elevation of a marriage hall decorated with five ornamental fiber domes and arched colonnade",
    altHinglish:
      "Paanch decorative domes aur arched colonnade ke saath marriage hall ka wide elevation",
  },
  {
    src: "/assets/images/venue-facade-wide-03.webp",
    width: 1600,
    height: 719,
    altEn:
      "Wide view of heritage-inspired decorative banquet hall exterior with carved panels and golden highlights",
    altHinglish:
      "Carved panels aur golden highlights ke saath heritage-style banquet hall ka exterior",
  },
] ;

export const ABOUT_IMAGE: HeroImage = {
  src: "/assets/images/team-photo-grey-suit.webp",
  width: 1536,
  height: 2048,
  altEn:
    "Abhimanyu Chaurasiya (on the right, wearing a light-grey suit) representing Abhi Creation Fiber Work",
  altHinglish:
    "Abhimanyu Chaurasiya (right side mein light-grey suit pehne hue) — Abhi Creation Fiber Work",
};

export const SERVICES: ServiceItem[] = [
  {
    id: "architectural-fiber-work",
    iconKey: "layers",
    image: "/assets/images/venue-facade-wide-01.webp",
    titleEn: "Architectural Fiber Work",
    titleHinglish: "Architectural Fiber Work",
    descriptionEn:
      "Custom-moulded decorative architectural components crafted to elevate commercial venues and grand celebration spaces.",
    descriptionHinglish:
      "Banquet aur celebration venues ko shandaar look dene ke liye custom-moulded decorative architectural fiber elements.",
  },
  {
    id: "frp-decorative-work",
    iconKey: "sparkles",
    image: "/assets/images/golden-ornate-facade.webp",
    titleEn: "FRP Decorative Work",
    titleHinglish: "FRP Decorative Work",
    descriptionEn:
      "Lightweight, detailed decorative fiber motifs and ornamental cladding tailored to your venue theme and finish requirements.",
    descriptionHinglish:
      "Aapke venue ke theme aur finish ke hisaab se lightweight aur detailed decorative fiber motifs aur cladding.",
  },
  {
    id: "banquet-hall-elevation",
    iconKey: "building",
    image: "/assets/images/venue-facade-wide-02.webp",
    titleEn: "Banquet Hall Elevation",
    titleHinglish: "Banquet Hall Elevation",
    descriptionEn:
      "Complete decorative front elevation treatments that transform banquet halls into memorable landmark destinations.",
    descriptionHinglish:
      "Poori banquet hall building ka decorative front elevation design jo venue ko ek royal pehchan deta hai.",
  },
  {
    id: "marriage-hall-decoration",
    iconKey: "crown",
    image: "/assets/images/venue-night-view.webp",
    titleEn: "Marriage Hall Decoration",
    titleHinglish: "Marriage Hall Decoration",
    descriptionEn:
      "Regal architectural styling for wedding lawns and marriage halls, designed to look striking in both daylight and evening lighting.",
    descriptionHinglish:
      "Marriage halls aur wedding lawns ke liye royal architectural styling jo din aur raat ki lighting mein shandaar dikhti hai.",
  },
  {
    id: "decorative-domes-chhatris",
    iconKey: "landmark",
    image: "/assets/images/venue-gateway-wide.webp",
    titleEn: "Decorative Domes & Chhatris",
    titleHinglish: "Decorative Domes & Chhatris",
    descriptionEn:
      "Carved rooftop domes, octagonal chhatri pavilions, and heritage-inspired parapet crowns for impressive skylines.",
    descriptionHinglish:
      "Building ki skyline ko grand banane ke liye carved domes, chhatri pavilions aur heritage-style parapet designs.",
  },
  {
    id: "decorative-arches-entrances",
    iconKey: "arch",
    image: "/assets/images/venue-entrance-portrait.webp",
    titleEn: "Decorative Arches & Entrances",
    titleHinglish: "Decorative Arches & Entrances",
    descriptionEn:
      "Grand cusped arches, welcome portals, and statement entrance gateways that create an unforgettable first impression.",
    descriptionHinglish:
      "Shandaar cusped arches, welcome portals aur entrance gateways jo guests par pehli nazar mein chaap chhodte hain.",
  },
  {
    id: "decorative-pillars-columns",
    iconKey: "columns",
    image: "/assets/images/venue-facade-wide-03.webp",
    titleEn: "Decorative Pillars & Columns",
    titleHinglish: "Decorative Pillars & Columns",
    descriptionEn:
      "Ornamental pillar cladding, fluted shafts, decorative bases, and carved capitals suited for both traditional and classical facades.",
    descriptionHinglish:
      "Traditional aur classical facades ke liye ornamental pillar cladding, carved capitals aur decorative column bases.",
  },
  {
    id: "jali-decorative-screens",
    iconKey: "grid",
    image: "/assets/images/venue-facade-wide-04.webp",
    titleEn: "Jali & Decorative Screens",
    titleHinglish: "Jali & Decorative Screens",
    descriptionEn:
      "Intricate geometric and heritage jali patterns for balcony railings, upper parapets, and semi-open boundary accents.",
    descriptionHinglish:
      "Balcony railings, terrace parapets aur decorative partitions ke liye barik geometric aur heritage jali screens.",
  },
  {
    id: "ornamental-relief-panels",
    iconKey: "flower",
    image: "/assets/images/ornamental-fiber-panel-closeup.webp",
    titleEn: "Ornamental Relief Panels",
    titleHinglish: "Ornamental Relief Panels",
    descriptionEn:
      "Deep-carved 3D floral, foliage, and urn wall relief panels crafted for feature walls, arch spandrels, and backdrops.",
    descriptionHinglish:
      "Feature walls, arches aur stage backdrops ke liye 3D carved floral, patti aur kalash motif relief panels.",
  },
  {
    id: "custom-architectural-elements",
    iconKey: "compass",
    image: "/assets/images/fiber-carving-workshop.webp",
    titleEn: "Custom Architectural Elements",
    titleHinglish: "Custom Architectural Elements",
    descriptionEn:
      "Bespoke decorative motifs, brackets, cornices, and themed facade pieces developed around your drawings or reference photos.",
    descriptionHinglish:
      "Aapke reference design ya drawing ke mutabik custom motifs, brackets, cornices aur bespoke decorative pieces.",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "facade-01",
    src: "/assets/images/venue-facade-wide-01.webp",
    width: 1600,
    height: 719,
    category: "facades",
    spanClass: "md:col-span-2",
    aspectClass: "aspect-[16/8]",
    captionEn: "Decorative Hall Facade with Arches & Chhatris",
    captionHinglish: "Arches aur Chhatris ke saath Decorative Hall Facade",
    altEn:
      "Sandstone-toned banquet hall facade with golden-highlighted cusped arches, columns, and rooftop chhatri domes",
    altHinglish:
      "Sandstone rang ka banquet hall facade jismein golden arches, pillars aur chhatri domes hain",
  },
  {
    id: "entrance-portrait",
    src: "/assets/images/venue-entrance-portrait.webp",
    width: 719,
    height: 1600,
    category: "entrances",
    spanClass: "md:row-span-2",
    aspectClass: "aspect-[3/5]",
    captionEn: "Grand Arched Entrance Portal & Rooftop Dome",
    captionHinglish: "Grand Arched Entrance Portal aur Chhatri Dome",
    altEn:
      "Close vertical view of a decorative arched banquet entrance with carved golden spandrels, jali pilasters, and upper dome",
    altHinglish:
      "Golden carved spandrels, jali panels aur upar chhatri dome ke saath mukhya arched entrance",
  },
  {
    id: "golden-facade",
    src: "/assets/images/golden-ornate-facade.webp",
    width: 1600,
    height: 1200,
    category: "facades",
    spanClass: "",
    aspectClass: "aspect-[4/3]",
    captionEn: "Classical Golden Ornate Hall Elevation",
    captionHinglish: "Classical Golden Ornate Hall Elevation",
    altEn:
      "Gold-toned classical banquet hall facade featuring tall columns, sculpted pediment relief, and decorative wall niches",
    altHinglish:
      "Tall columns, pediment relief aur decorative wall niches ke saath golden ornate hall elevation",
  },
  {
    id: "gateway-wide",
    src: "/assets/images/venue-gateway-wide.webp",
    width: 1600,
    height: 719,
    category: "domes",
    spanClass: "md:col-span-2",
    aspectClass: "aspect-[16/8]",
    captionEn: "Entrance Gateway with Three Domed Chhatris",
    captionHinglish: "Teen Domed Chhatris ke saath Grand Entrance Gateway",
    altEn:
      "Wide view of an entrance gateway topped with three domed chhatris, decorative jali railing, and pillared portico",
    altHinglish:
      "Teen chhatri domes, jali railing aur pillared portico ke saath entrance gateway",
  },
  {
    id: "panel-closeup",
    src: "/assets/images/ornamental-fiber-panel-closeup.webp",
    width: 1200,
    height: 1599,
    category: "panels",
    spanClass: "",
    aspectClass: "aspect-[3/4]",
    captionEn: "Intricate 3D Carved Ornamental Relief Panel",
    captionHinglish: "Barik 3D Carved Ornamental Relief Panel",
    altEn:
      "Close-up of a freshly crafted 3D ornamental floral and foliage relief panel emerging from a decorative urn",
    altHinglish:
      "Workshop mein taiyar kiya gaya 3D floral aur patti design wala ornamental relief panel",
  },
  {
    id: "workshop-craft",
    src: "/assets/images/fiber-carving-workshop.webp",
    width: 1200,
    height: 1599,
    category: "workshop",
    spanClass: "",
    aspectClass: "aspect-[3/4]",
    captionEn: "Artisan Craftsmanship & Carved Wall Detailing",
    captionHinglish: "Workshop Craftsmanship aur Carved Wall Detailing",
    altEn:
      "Craftsmanship demonstration showing finishing of a large ornamental scroll relief panel alongside decorated wall panels",
    altHinglish:
      "Bade ornamental relief panel ki finishing aur wall panels ke saath craftsmanship view",
  },
  {
    id: "facade-02",
    src: "/assets/images/venue-facade-wide-02.webp",
    width: 1600,
    height: 719,
    category: "domes",
    spanClass: "md:col-span-2",
    aspectClass: "aspect-[16/8]",
    captionEn: "Five-Chhatri Palace Elevation & Colonnade",
    captionHinglish: "Paanch Chhatri wala Palace Elevation aur Colonnade",
    altEn:
      "Full front view of a wide palace-style banquet facade crowned with five decorative chhatri domes",
    altHinglish:
      "Paanch decorative chhatri domes aur arched verandah ke saath poora hall front view",
  },
  {
    id: "night-view",
    src: "/assets/images/venue-night-view.webp",
    width: 1020,
    height: 471,
    category: "entrances",
    spanClass: "md:col-span-2",
    aspectClass: "aspect-[16/8]",
    captionEn: "Evening Courtyard Colonnade & Illuminated Dome",
    captionHinglish: "Raat ki Lighting mein Colonnade aur Illuminated Dome",
    altEn:
      "Evening view of an open marriage hall courtyard framed by white classical pillars, relief walls, and a lit central dome",
    altHinglish:
      "White classical pillars, relief walls aur lit dome ke saath marriage hall courtyard ka night view",
  },
  {
    id: "facade-03",
    src: "/assets/images/venue-facade-wide-03.webp",
    width: 1600,
    height: 719,
    category: "facades",
    spanClass: "",
    aspectClass: "aspect-[16/9]",
    captionEn: "Ornamental Archway & Carved Pillar Alignment",
    captionHinglish: "Ornamental Archway aur Carved Pillars ka Alignment",
    altEn:
      "Angled exterior view highlighting repeating scalloped arches, golden pillar detailing, and parapet work",
    altHinglish:
      "Scalloped arches, golden pillar detailing aur parapet work ka wide angle view",
  },
  {
    id: "facade-04",
    src: "/assets/images/venue-facade-wide-04.webp",
    width: 1600,
    height: 719,
    category: "facades",
    spanClass: "",
    aspectClass: "aspect-[16/9]",
    captionEn: "Symmetrical Banquet Lawn Elevation & Entryway",
    captionHinglish: "Symmetrical Banquet Lawn Elevation aur Entryway",
    altEn:
      "Wide front view across the lawn showing the symmetrical arches, central portal, and domed skyline",
    altHinglish:
      "Lawn ke saamne se poora symmetrical facade, central doorway aur chhatri skyline",
  },
];

export const VIDEOS: VideoItem[] = [
  {
    id: "demo-01",
    src: "/assets/videos/work-demo-01-portrait.mp4",
    poster: "/assets/images/venue-entrance-portrait.webp",
    orientation: "portrait",
    titleEn: "Work Demonstration 01",
    titleHinglish: "Kaam ka Demo 01",
    captionEn: "Portrait site & decorative work showcase",
    captionHinglish: "Portrait site aur decorative work showcase",
  },
  {
    id: "demo-02",
    src: "/assets/videos/work-demo-02-portrait.mp4",
    poster: "/assets/images/ornamental-fiber-panel-closeup.webp",
    orientation: "portrait",
    titleEn: "Work Demonstration 02",
    titleHinglish: "Kaam ka Demo 02",
    captionEn: "Portrait architectural detailing clip",
    captionHinglish: "Portrait architectural detailing clip",
  },
  {
    id: "demo-03",
    src: "/assets/videos/work-demo-03-landscape.mp4",
    poster: "/assets/images/venue-facade-wide-01.webp",
    orientation: "landscape",
    titleEn: "Work Demonstration 03",
    titleHinglish: "Kaam ka Demo 03",
    captionEn: "Wide facade & elevation walkthrough",
    captionHinglish: "Wide facade aur elevation walkthrough",
  },
  {
    id: "demo-04",
    src: "/assets/videos/work-demo-04-landscape.mp4",
    poster: "/assets/images/venue-gateway-wide.webp",
    orientation: "landscape",
    titleEn: "Work Demonstration 04",
    titleHinglish: "Kaam ka Demo 04",
    captionEn: "Wide venue craftsmanship demonstration",
    captionHinglish: "Wide venue craftsmanship demonstration",
  },
];
