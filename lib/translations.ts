export type Language = "en" | "hinglish";

export interface TranslationSchema {
  announcement: {
    text: string;
    callCta: string;
  };
  nav: {
    home: string;
    about: string;
    services: string;
    projects: string;
    videos: string;
    contact: string;
    getQuote: string;
    openMenu: string;
    closeMenu: string;
  };
  controls: {
    themeLabel: string;
    system: string;
    light: string;
    dark: string;
    languageLabel: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    supporting: string;
    primaryCta: string;
    secondaryCta: string;
    locationLine: string;
    imageCaption: string;
  };
  highlights: {
    items: {
      title: string;
      subtitle: string;
    }[];
  };
  about: {
    eyebrow: string;
    heading: string;
    roleTitle: string;
    description: string;
    detailNote: string;
    whatsappCta: string;
    callCta: string;
    photoBadge: string;
    photoCaption: string;
  };
  services: {
    eyebrow: string;
    heading: string;
    subheading: string;
    enquireCta: string;
    scopeNote: string;
  };
  gallery: {
    eyebrow: string;
    heading: string;
    subheading: string;
    categories: {
      all: string;
      facades: string;
      entrances: string;
      domes: string;
      panels: string;
      workshop: string;
    };
    viewImageLabel: string;
    closeLightbox: string;
    prevImage: string;
    nextImage: string;
    postCtaTitle: string;
    postCtaSubtitle: string;
    postCtaButton: string;
  };
  videos: {
    eyebrow: string;
    heading: string;
    subheading: string;
    portraitTag: string;
    landscapeTag: string;
  };
  process: {
    eyebrow: string;
    heading: string;
    subheading: string;
    disclaimer: string;
    steps: {
      number: string;
      title: string;
      description: string;
    }[];
  };
  whyChoose: {
    eyebrow: string;
    heading: string;
    subheading: string;
    points: {
      title: string;
      description: string;
    }[];
  };
  faq: {
    eyebrow: string;
    heading: string;
    subheading: string;
    items: {
      question: string;
      answer: string;
    }[];
  };
  contact: {
    eyebrow: string;
    heading: string;
    subheading: string;
    directTitle: string;
    phoneLabel: string;
    whatsappLabel: string;
    locationLabel: string;
    coverageLabel: string;
    socialLabel: string;
    callNowBtn: string;
    whatsappBtn: string;
    formTitle: string;
    formSubtitle: string;
    fields: {
      nameLabel: string;
      namePlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      projectTypeLabel: string;
      projectTypes: {
        banquet: string;
        marriage: string;
        other: string;
      };
      cityStateLabel: string;
      cityStatePlaceholder: string;
      contactMethodLabel: string;
      contactMethods: {
        whatsapp: string;
        call: string;
      };
      detailsLabel: string;
      detailsPlaceholder: string;
    };
    submitBtn: string;
    errors: {
      nameRequired: string;
      phoneRequired: string;
      phoneInvalid: string;
      projectTypeRequired: string;
      detailsRequired: string;
    };
    fallback: {
      notice: string;
      openAgainBtn: string;
      copyBtn: string;
      copiedBtn: string;
      previewLabel: string;
    };
  };
  footer: {
    description: string;
    quickLinksTitle: string;
    contactTitle: string;
    locationLine: string;
    coverageLine: string;
    copyrightSuffix: string;
  };
  mobileBar: {
    callNow: string;
    whatsapp: string;
    quote: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationSchema> = {
  en: {
    announcement: {
      text: "Architectural Fiber & Decorative Work | Projects Across India",
      callCta: "Call for Enquiry",
    },
    nav: {
      home: "Home",
      about: "About",
      services: "Services",
      projects: "Our Work",
      videos: "Videos",
      contact: "Contact",
      getQuote: "Get a Quote",
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
    },
    controls: {
      themeLabel: "Theme",
      system: "System",
      light: "Light",
      dark: "Dark",
      languageLabel: "Language",
    },
    hero: {
      eyebrow: "ARCHITECTURAL FIBER & DECORATIVE WORK",
      headline: "Make Every Entrance Unforgettable.",
      supporting:
        "Transform banquet halls and marriage halls with beautifully crafted architectural fiber work — from grand entrances and decorative domes to elegant pillars, jali work, and intricate ornamental detailing.",
      primaryCta: "Get a Project Quote",
      secondaryCta: "Explore Our Work",
      locationLine: "Based in Sheikhpura, Bihar · Serving Projects Across India",
      imageCaption: "Real Decorative Banquet Hall Facade",
    },
    highlights: {
      items: [
        {
          title: "Custom Decorative Designs",
          subtitle: "Tailored motifs, arches & facade layouts",
        },
        {
          title: "Banquet & Marriage Hall Work",
          subtitle: "Dedicated wedding & event venue styling",
        },
        {
          title: "Architectural Detailing",
          subtitle: "Domes, chhatris, pillars, jali & 3D relief",
        },
        {
          title: "Projects Across India",
          subtitle: "Enquiries welcome from all states",
        },
      ],
    },
    about: {
      eyebrow: "MEET THE PERSON",
      heading: "Craftsmanship Behind Every Detail",
      roleTitle: "Architectural Fiber Work Fabricator & Contractor",
      description:
        "Abhi Creation Fiber Work (Abhi Fiber Art) in Sheikhpura, Bihar specialises in custom fiber art, architectural fiber work, and decorative FRP design for banquet halls and marriage halls. Our work centres on detailed carvings, durable finishes, and customised architectural elements.",
      detailNote:
        "Based in Sheikhpura, Bihar, we serve projects across Patna, Gaya, Nalanda, Nawada, Lakhisarai, Jamui, Munger, Bhagalpur, Begusarai, all of Bihar, and across India — starting with a direct conversation about your layout, elevation vision, and site requirements.",
      whatsappCta: "Discuss Your Project",
      callCta: "Call Directly",
      photoBadge: "Abhimanyu Chaurasiya",
      photoCaption:
        "Abhimanyu Chaurasiya — Abhi Creation Fiber Work, Sheikhpura, Bihar",
    },
    services: {
      eyebrow: "OUR SERVICES",
      heading: "Architectural Fiber & Decorative Solutions",
      subheading:
        "Custom fiber art design, decorative fabrication, and installation crafted in Sheikhpura, Bihar for banquet halls, marriage halls, and commercial venues across Bihar and India.",
      enquireCta: "Enquire for This Work",
      scopeNote:
        "Design, material (FRP or other architectural fiber composites), dimensions, finish, fabrication, and installation scope are confirmed according to your specific project requirements. Decorative architectural fabrication only; civil structure is coordinated with your site team.",
    },
    gallery: {
      eyebrow: "PORTFOLIO & WORK SAMPLES",
      heading: "Crafted Facades, Entrances & Carved Details",
      subheading:
        "Browse real photographs from banquet hall facades, grand gateways, domes, carved ornamental relief panels, and workshop craftsmanship.",
      categories: {
        all: "All Projects",
        facades: "Hall Facades",
        entrances: "Entrance Designs",
        domes: "Domes & Chhatris",
        panels: "Ornamental Panels",
        workshop: "Workshop",
      },
      viewImageLabel: "View full photograph",
      closeLightbox: "Close gallery viewer",
      prevImage: "Previous photograph",
      nextImage: "Next photograph",
      postCtaTitle: "Planning a Banquet or Marriage Hall Elevation?",
      postCtaSubtitle:
        "Share your venue dimensions or reference photos directly on WhatsApp to discuss possibilities.",
      postCtaButton: "Request a Project Discussion",
    },
    videos: {
      eyebrow: "VIDEO SHOWCASE",
      heading: "See Our Work in Action",
      subheading:
        "Explore real project demonstrations and workshop craftsmanship clips. Press play on any video below.",
      portraitTag: "Portrait View",
      landscapeTag: "Wide View",
    },
    process: {
      eyebrow: "HOW WE WORK",
      heading: "A Clear, Project-Focused Process",
      subheading:
        "From initial design reference to agreed delivery and installation coordination.",
      disclaimer:
        "Exact timelines, material specifications, and site installation arrangements are finalised and confirmed during your project enquiry.",
      steps: [
        {
          number: "01",
          title: "Project Discussion",
          description:
            "Share your project type, city/state, approximate hall dimensions, and any reference photos.",
        },
        {
          number: "02",
          title: "Design Consultation",
          description:
            "Discuss decorative patterns, elevation themes, domes, arches, and finishing preferences.",
        },
        {
          number: "03",
          title: "Measurement & Planning",
          description:
            "Confirm dimensions, suitable materials, surface finishes, and the exact scope of work.",
        },
        {
          number: "04",
          title: "Fabrication & Finishing",
          description:
            "Carry out the agreed moulding, carving, and decorative finishing work with attention to detail.",
        },
        {
          number: "05",
          title: "Delivery & Installation",
          description:
            "Coordinate delivery and installation at your venue according to the agreed project plan.",
        },
      ],
    },
    whyChoose: {
      eyebrow: "WHY ABHI CREATION",
      heading: "Focused on Decorative Quality & Clear Communication",
      subheading:
        "Built for banquet hall owners, marriage hall developers, contractors, and architects seeking dedicated decorative craftsmanship.",
      points: [
        {
          title: "Focused Architectural Craft",
          description:
            "Dedicated to decorative fiber work rather than generic general contracting.",
        },
        {
          title: "Custom Designs & Detailing",
          description:
            "Patterns, arches, panels, and facades adapted to your building proportions and style.",
        },
        {
          title: "Banquet & Marriage Hall Specialisation",
          description:
            "Practical understanding of grand entrances, lawns, and wedding venue visual impact.",
        },
        {
          title: "Direct Owner Communication",
          description:
            "Speak directly over phone or WhatsApp without layers of intermediaries.",
        },
        {
          title: "Enquiries Across India",
          description:
            "Based in Sheikhpura, Bihar and open to banquet and marriage hall projects nationwide.",
        },
        {
          title: "Transparent Scope Planning",
          description:
            "Materials, dimensions, and delivery/installation terms are clearly discussed upfront.",
        },
      ],
    },
    faq: {
      eyebrow: "FREQUENTLY ASKED QUESTIONS",
      heading: "Helpful Answers Before You Enquire",
      subheading:
        "Everything venue owners and contractors commonly ask before starting a decorative project.",
      items: [
        {
          question: "What type of fiber work do you provide?",
          answer:
            "We provide decorative architectural fiber work including full hall front elevations, grand entrance gateways, decorative arches, pillars and columns, domes and chhatris, jali screens, ornamental 3D relief panels, and custom decorative elements. Exact material options (such as FRP or other architectural composites) are confirmed per project.",
        },
        {
          question: "Do you work on banquet halls and marriage halls?",
          answer:
            "Yes. Banquet halls, marriage halls, wedding lawns, and grand celebration venues are our primary focus — both for new buildings and decorative facade upgrades.",
        },
        {
          question: "Can I share my own reference design or photo?",
          answer:
            "Yes, you can send reference photos, elevation drawings, or inspiration images directly on WhatsApp (+91 91231 35505) so we can discuss dimensions and feasibility.",
        },
        {
          question: "Do you accept projects outside Bihar?",
          answer:
            "Yes. While we are based in Sheikhpura, Bihar, we welcome project enquiries from all over India. Transport and site installation scope are planned based on project location and scale.",
        },
        {
          question: "How can I request a quotation?",
          answer:
            "Fill out the enquiry form below or message us directly on WhatsApp or call +91 91231 35505. We do not publish fixed rate cards because every hall size and carving complexity is unique.",
        },
        {
          question: "What details are required for a quotation?",
          answer:
            "To prepare an accurate estimate, please share your project location (city/state), approximate hall or entrance dimensions, reference photos or desired design style, preferred finish, and expected project timeline.",
        },
      ],
    },
    contact: {
      eyebrow: "CONTACT & PROJECT ENQUIRY",
      heading: "Let's Build Something Beautiful Together.",
      subheading:
        "Planning a banquet hall, marriage hall, or custom fiber art project in Sheikhpura, Patna, Gaya, Nalanda, Nawada, Lakhisarai, Jamui, Munger, Bhagalpur, Begusarai, or anywhere in India? Contact us on WhatsApp or phone.",
      directTitle: "Direct Contact Details",
      phoneLabel: "Phone",
      whatsappLabel: "WhatsApp",
      locationLabel: "Base Location",
      coverageLabel: "Service Area",
      socialLabel: "Connect on Social",
      callNowBtn: "Call Now",
      whatsappBtn: "WhatsApp Enquiry",
      formTitle: "Send a Project Enquiry via WhatsApp",
      formSubtitle:
        "Submitting this form validates your details and opens a pre-filled WhatsApp message directly to +91 91231 35505.",
      fields: {
        nameLabel: "Full Name",
        namePlaceholder: "Enter your full name",
        phoneLabel: "Mobile Number",
        phonePlaceholder: "e.g. +91 98765 43210",
        projectTypeLabel: "Project Type",
        projectTypes: {
          banquet: "Banquet Hall",
          marriage: "Marriage Hall",
          other: "Other",
        },
        cityStateLabel: "City / State",
        cityStatePlaceholder: "e.g. Patna, Bihar or Lucknow, UP",
        contactMethodLabel: "Preferred Contact Method",
        contactMethods: {
          whatsapp: "WhatsApp",
          call: "Phone Call",
        },
        detailsLabel: "Project Details",
        detailsPlaceholder:
          "Share hall dimensions, type of work needed (elevation, entrance, domes, pillars, panels), and expected timeline...",
      },
      submitBtn: "Open WhatsApp with Enquiry",
      errors: {
        nameRequired: "Please enter your full name.",
        phoneRequired: "Please enter your mobile number.",
        phoneInvalid:
          "Please enter a valid 10-digit Indian mobile number (with or without +91).",
        projectTypeRequired: "Please select a project type.",
        detailsRequired:
          "Please share a few details about your project or requirements.",
      },
      fallback: {
        notice:
          "WhatsApp has been prepared with your enquiry message. If WhatsApp did not open automatically, use the button below to copy your enquiry and message or call +91 91231 35505.",
        openAgainBtn: "Open WhatsApp Again",
        copyBtn: "Copy Enquiry Message",
        copiedBtn: "Enquiry Copied",
        previewLabel: "Prepared WhatsApp Message",
      },
    },
    footer: {
      description:
        "Architectural Fiber & Decorative Work for banquet halls, marriage halls, grand entrances, domes, pillars, and ornamental facades.",
      quickLinksTitle: "Explore",
      contactTitle: "Reach Us",
      locationLine: "Sheikhpura, Bihar, India",
      coverageLine: "Serving Projects Across India",
      copyrightSuffix: "Abhi Creation Fiber Work. All rights reserved.",
    },
    mobileBar: {
      callNow: "Call Now",
      whatsapp: "WhatsApp",
      quote: "Get Quote",
    },
  },
  hinglish: {
    announcement: {
      text: "Architectural Fiber & Decorative Work | Poore India mein Projects",
      callCta: "Enquiry ke liye Call karein",
    },
    nav: {
      home: "Home",
      about: "About",
      services: "Services",
      projects: "Hamara Kaam",
      videos: "Videos",
      contact: "Contact",
      getQuote: "Quote Lein",
      openMenu: "Navigation menu kholein",
      closeMenu: "Navigation menu band karein",
    },
    controls: {
      themeLabel: "Theme",
      system: "System",
      light: "Light",
      dark: "Dark",
      languageLabel: "Language",
    },
    hero: {
      eyebrow: "ARCHITECTURAL FIBER & DECORATIVE WORK",
      headline: "Har Entrance Ko Banayein Yaadgaar.",
      supporting:
        "Banquet halls aur marriage halls ko khoobsurat architectural fiber work se royal look dein — grand entrances aur decorative domes se lekar elegant pillars, jali work aur barik ornamental detailing tak.",
      primaryCta: "Project Quote Lein",
      secondaryCta: "Hamara Kaam Dekhein",
      locationLine: "Sheikhpura, Bihar se · Poore India mein Projects",
      imageCaption: "Asli Decorative Banquet Hall Facade",
    },
    highlights: {
      items: [
        {
          title: "Custom Decorative Designs",
          subtitle: "Aapke venue ke hisaab se arches aur facade designs",
        },
        {
          title: "Banquet & Marriage Hall Work",
          subtitle: "Wedding aur celebration venues ke liye special kaam",
        },
        {
          title: "Architectural Detailing",
          subtitle: "Domes, chhatris, pillars, jali aur 3D relief work",
        },
        {
          title: "Poore India mein Kaam",
          subtitle: "Har state se project enquiries ka swagat hai",
        },
      ],
    },
    about: {
      eyebrow: "PARICHAY",
      heading: "Har Detail Ke Peeche Ki Karigari",
      roleTitle: "Architectural Fiber Work Fabricator & Contractor",
      description:
        "Abhi Creation Fiber Work (Abhi Fiber Art) Sheikhpura, Bihar mein banquet halls aur marriage halls ke liye custom fiber art, architectural fiber work aur decorative FRP design par kaam karta hai. Hamara focus barik karigari, shandaar finishing aur customised architectural elements par hai.",
      detailNote:
        "Sheikhpura, Bihar se hum Patna, Gaya, Nalanda, Nawada, Lakhisarai, Jamui, Munger, Bhagalpur, Begusarai, poore Bihar aur poore India mein projects karte hain — har project ki shuruat layout, elevation design aur site ki zaroorat par seedhi baat-cheet se hoti hai.",
      whatsappCta: "Project Discuss Karein",
      callCta: "Seedhe Call Karein",
      photoBadge: "Abhimanyu Chaurasiya",
      photoCaption:
        "Abhimanyu Chaurasiya — Abhi Creation Fiber Work, Sheikhpura, Bihar",
    },
    services: {
      eyebrow: "HAMARI SERVICES",
      heading: "Architectural Fiber & Decorative Solutions",
      subheading:
        "Sheikhpura, Bihar se poore Bihar aur India mein banquet halls, marriage halls aur grand event venues ke liye custom fiber art design aur decorative architectural kaam.",
      enquireCta: "Is Kaam ki Enquiry Karein",
      scopeNote:
        "Note: Har project ke liye design, material (FRP ya anya decorative architectural composites), naap, finish, fabrication aur installation scope pehle discuss karke confirm kiya jata hai. Yeh decorative architectural work hai; civil structure aapki site team ke saath coordinate hota hai.",
    },
    gallery: {
      eyebrow: "PORTFOLIO & WORK SAMPLES",
      heading: "Facades, Entrances aur Carved Detailing",
      subheading:
        "Banquet hall facades, grand gateways, chhatri domes, 3D ornamental panels aur workshop karigari ki asli tasveerein dekhein.",
      categories: {
        all: "Sabhi Projects",
        facades: "Hall Facades",
        entrances: "Entrance Designs",
        domes: "Domes & Chhatris",
        panels: "Ornamental Panels",
        workshop: "Workshop",
      },
      viewImageLabel: "Poori photo dekhein",
      closeLightbox: "Gallery band karein",
      prevImage: "Pichli photo",
      nextImage: "Agli photo",
      postCtaTitle: "Kya Aap Banquet ya Marriage Hall Banwa Rahe Hain?",
      postCtaSubtitle:
        "Apne hall ka size ya reference photos seedhe WhatsApp par bhejein aur project discuss karein.",
      postCtaButton: "Project Discussion Karein",
    },
    videos: {
      eyebrow: "VIDEO SHOWCASE",
      heading: "Hamara Kaam Video Mein Dekhein",
      subheading:
        "Asli site aur craftsmanship videos dekhein. Kisi bhi video par play dabayein.",
      portraitTag: "Portrait View",
      landscapeTag: "Wide View",
    },
    process: {
      eyebrow: "KAAM KARNE KA TARIKA",
      heading: "5 Aasaan Steps Mein Project Execution",
      subheading:
        "Pehli baat-cheet se lekar final delivery aur installation coordination tak.",
      disclaimer:
        "Project ka timeline, material specification aur site installation details aapki enquiry ke dauran confirm kiye jate hain.",
      steps: [
        {
          number: "01",
          title: "Project Discussion",
          description:
            "Aap apne project ki jankari, location (city/state), size aur reference photos share karte hain.",
        },
        {
          number: "02",
          title: "Design Consultation",
          description:
            "Decorative patterns, elevation style, domes, arches aur colour finish par charcha hoti hai.",
        },
        {
          number: "03",
          title: "Measurement & Planning",
          description:
            "Accurate dimensions, sahi material, finishing aur poore kaam ka scope confirm kiya jata hai.",
        },
        {
          number: "04",
          title: "Fabrication & Finishing",
          description:
            "Agreed design ke mutabik moulding, carving aur decorative finishing ka kaam kiya jata hai.",
        },
        {
          number: "05",
          title: "Delivery & Installation",
          description:
            "Project agreement ke hisaab se delivery aur site par installation coordinate kiya jata hai.",
        },
      ],
    },
    whyChoose: {
      eyebrow: "ABHI CREATION KYUN CHUNEIN",
      heading: "Decorative Quality aur Seedhi Baat-Cheet Par Bharosa",
      subheading:
        "Banquet hall owners, marriage hall builders, contractors aur architects ke liye vishwasniya decorative craftsmanship.",
      points: [
        {
          title: "Architectural Decorative Focus",
          description:
            "Sirf decorative architectural fiber work par poora dhyan aur karigari.",
        },
        {
          title: "Custom Designs & Detailing",
          description:
            "Aapki building ke naap aur pasand ke hisaab se arches, panels aur facade designs.",
        },
        {
          title: "Banquet & Marriage Hall Experience",
          description:
            "Wedding lawns aur banquet entrances ke grand look ki sahi samajh.",
        },
        {
          title: "Seedha Phone & WhatsApp Contact",
          description:
            "Bina kisi middleman ke seedhe owner se baat aur clear updates.",
        },
        {
          title: "Poore India se Enquiries",
          description:
            "Sheikhpura, Bihar mein sthit, aur poore Bharat ke projects ke liye kaam.",
        },
        {
          title: "Clear Scope & Planning",
          description:
            "Material, finish, delivery aur installation ki shartein shuru mein hi tay ki jati hain.",
        },
      ],
    },
    faq: {
      eyebrow: "AKSARA POOCHE JANE WALE SAWAL",
      heading: "Enquiry Se Pehle Zaroori Jankari",
      subheading:
        "Banquet aur marriage hall owners ke aam sawal aur unke sahi jawab.",
      items: [
        {
          question: "Aap kis tarah ka fiber work karte hain?",
          answer:
            "Hum banquet aur marriage halls ke liye front elevation, entrance gateways, decorative arches, pillars, domes aur chhatris, jali screens, 3D ornamental relief panels aur custom decorative elements banate hain. Har project ke hisaab se material (jaise FRP ya anya composites) confirm kiya jata hai.",
        },
        {
          question: "Kya aap banquet halls aur marriage halls par kaam karte hain?",
          answer:
            "Haan, banquet halls, marriage halls aur wedding lawns hamara mukhya kaam hai — naye construction aur renovation dono ke liye.",
        },
        {
          question: "Kya main apna reference design ya photo bhej sakta hoon?",
          answer:
            "Bilkul. Aap apni pasand ka photo, drawing ya idea WhatsApp (+91 91231 35505) par bhej sakte hain, jiske hisaab se hum design aur naap discuss kar sakte hain.",
        },
        {
          question: "Kya aap Bihar ke bahar bhi projects lete hain?",
          answer:
            "Haan. Hamara base Sheikhpura, Bihar mein hai, lekin hum poore India se projects ki enquiries lete hain. Transport aur site installation project ke scale aur location ke hisaab se plan hota hai.",
        },
        {
          question: "Quotation kaise le sakte hain?",
          answer:
            "Neeche diya gaya form bharein ya seedhe +91 91231 35505 par call ya WhatsApp karein. Har hall ka size aur design alag hota hai, isliye quotation project details dekhne ke baad diya jata hai.",
        },
        {
          question: "Quotation ke liye kya-kya details chahiye?",
          answer:
            "Sahi estimate ke liye apna city/state, hall ya gate ka lagbhag size, reference photos ya pasand ka design, aur project kab tak complete chahiye — yeh jankari share karein.",
        },
      ],
    },
    contact: {
      eyebrow: "CONTACT & PROJECT ENQUIRY",
      heading: "Chaliye Milkar Kuch Shandaar Banate Hain.",
      subheading:
        "Sheikhpura, Patna, Gaya, Nalanda, Nawada, Lakhisarai, Jamui, Munger, Bhagalpur, Begusarai ya poore India mein naya banquet hall, marriage hall ya custom fiber art project plan kar rahe hain? WhatsApp ya phone par seedhe baat karein.",
      directTitle: "Seedhe Sampark Karein",
      phoneLabel: "Phone",
      whatsappLabel: "WhatsApp",
      locationLabel: "Location",
      coverageLabel: "Service Area",
      socialLabel: "Social Profiles",
      callNowBtn: "Abhi Call Karein",
      whatsappBtn: "WhatsApp Enquiry",
      formTitle: "WhatsApp Par Project Enquiry Bhejein",
      formSubtitle:
        "Form submit karne par aapki details check hokar seedhe +91 91231 35505 ke WhatsApp chat mein message ban kar khul jayengi.",
      fields: {
        nameLabel: "Poora Naam",
        namePlaceholder: "Apna naam likhein",
        phoneLabel: "Mobile Number",
        phonePlaceholder: "Jaise +91 98765 43210",
        projectTypeLabel: "Project Type",
        projectTypes: {
          banquet: "Banquet Hall",
          marriage: "Marriage Hall",
          other: "Other",
        },
        cityStateLabel: "City / State",
        cityStatePlaceholder: "Jaise Sheikhpura, Bihar ya Lucknow, UP",
        contactMethodLabel: "Baat Karne Ka Pasandida Tarika",
        contactMethods: {
          whatsapp: "WhatsApp",
          call: "Phone Call",
        },
        detailsLabel: "Project Details",
        detailsPlaceholder:
          "Hall ka size, kaunsa kaam chahiye (elevation, gate, domes, pillars, panels) aur timeline likhein...",
      },
      submitBtn: "WhatsApp Mein Enquiry Kholein",
      errors: {
        nameRequired: "Kripya apna poora naam likhein.",
        phoneRequired: "Kripya apna mobile number darj karein.",
        phoneInvalid:
          "Kripya sahi 10-digit Indian mobile number likhein (+91 ke saath ya bina).",
        projectTypeRequired: "Kripya project type chunein.",
        detailsRequired:
          "Kripya apne project ya kaam ke baare mein thodi jankari likhein.",
      },
      fallback: {
        notice:
          "Aapka WhatsApp enquiry message taiyar hai. Agar WhatsApp apne aap nahi khula ho, toh neeche button se message copy karein ya +91 91231 35505 par call karein.",
        openAgainBtn: "WhatsApp Dobara Kholein",
        copyBtn: "Enquiry Copy Karein",
        copiedBtn: "Enquiry Copy Ho Gayi",
        previewLabel: "Taiyar WhatsApp Message",
      },
    },
    footer: {
      description:
        "Banquet halls, marriage halls, grand entrances, domes, pillars aur ornamental facades ke liye Architectural Fiber & Decorative Work.",
      quickLinksTitle: "Sections",
      contactTitle: "Contact",
      locationLine: "Sheikhpura, Bihar, India",
      coverageLine: "Poore India mein Projects",
      copyrightSuffix: "Abhi Creation Fiber Work. All rights reserved.",
    },
    mobileBar: {
      callNow: "Call",
      whatsapp: "WhatsApp",
      quote: "Quote",
    },
  },
};
