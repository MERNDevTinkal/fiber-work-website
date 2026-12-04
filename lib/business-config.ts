export const BUSINESS_CONFIG = {
  businessName: "Abhi Creation Fiber Work",
  brandTop: "ABHI CREATION",
  brandBottom: "FIBER WORK",
  // Easy to update if owner prefers a different spelling
  ownerName: "Abhimanyu Chaurasiya",
  phoneDisplay: "+91 91231 35505",
  phoneRaw: "+919123135505",
  telHref: "tel:+919123135505",
  whatsappNumber: "919123135505",
  whatsappHref: "https://wa.me/919123135505",
  facebookHref: "https://www.facebook.com/abhimanyu.chaurasiya.79369",
  instagramHref: "https://www.instagram.com/abhimanyu72105/",
  location: {
    city: "Sheikhpura",
    state: "Bihar",
    country: "India",
    displayEn: "Sheikhpura, Bihar, India",
    displayShort: "Sheikhpura, Bihar",
  },
  serviceCoverage: {
    en: "Projects Across India",
    hinglish: "Poore India mein Projects",
  },
  // Editable material terminology note — avoid claiming every photo is FRP or GRC/GFRC unless owner confirms
  materials: {
    primaryLabelEn: "Fiber & Decorative Architectural Work",
    primaryLabelHinglish: "Fiber & Decorative Architectural Work",
    noteEn:
      "Note: Final material selection (such as FRP or other decorative architectural composites), thickness, finish, and installation scope are discussed and confirmed individually for each project.",
    noteHinglish:
      "Note: Har project ke liye final material (jaise FRP ya anya decorative architectural composites), finish, aur installation scope discussion ke baad confirm kiya jata hai.",
  },
  // Set NEXT_PUBLIC_SITE_URL in environment variables to override the default live domain
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "https://abhifiberart.vercel.app",
} as const;
