export type Locale = "ro" | "en";

type BilingualText = {
  ro: string;
  en: string;
};

export type NavItem = {
  id: string;
  label: BilingualText;
};

export type ExperienceItem = {
  title: BilingualText;
  description: BilingualText;
  image: string;
  alt: string;
  mediaType?: "image" | "video";
  layoutClass: string;
};

export type GalleryItem = {
  title: BilingualText;
  image: string;
  alt: string;
  mediaType?: "image" | "video";
  layoutClass: string;
};

export type EventItem = {
  date: string;
  title: BilingualText;
  description: BilingualText;
  image: string;
  alt: string;
};

export type MenuCategory = {
  label: BilingualText;
};

export const navItems: NavItem[] = [
  { id: "concept", label: { ro: "Concept", en: "Concept" } },
  { id: "experiences", label: { ro: "Experiente", en: "Experiences" } },
  { id: "gallery", label: { ro: "Galerie", en: "Gallery" } },
  { id: "menu", label: { ro: "Meniu", en: "Menu" } },
  { id: "events", label: { ro: "Evenimente", en: "Events" } },
  { id: "reservation", label: { ro: "Rezervari", en: "Reservations" } },
  { id: "contact", label: { ro: "Locatie", en: "Location" } },
];

export const experiences: ExperienceItem[] = [
  {
    title: { ro: "Rooftop Terrace", en: "Rooftop Terrace" },
    description: {
      ro: "Linii curate, lemn cald si panorama urbana.",
      en: "Clean lines, warm wood, and an urban skyline.",
    },
    image: "/media/exp-rooftop-terrace.jpg",
    alt: "Rooftop terrace with premium lounge atmosphere",
    layoutClass: "lg:col-span-7 min-h-[460px]",
  },
  {
    title: { ro: "Sunset Evenings", en: "Sunset Evenings" },
    description: {
      ro: "Lumina de apus si cocktailuri servite lent.",
      en: "Golden-hour light and cocktails served at sunset pace.",
    },
    image: "/media/exp-sunset-evenings.jpg",
    alt: "Sunset rooftop atmosphere",
    layoutClass: "lg:col-span-5 min-h-[340px]",
  },
  {
    title: { ro: "Urban Garden Ambience", en: "Urban Garden Ambience" },
    description: {
      ro: "Texturi botanice, verde elegant, vibe relaxat.",
      en: "Botanical textures, elegant greenery, relaxed vibe.",
    },
    image: "/media/exp-urban-garden-ambience.jpg",
    alt: "Urban garden ambience with greenery",
    layoutClass: "lg:col-span-4 min-h-[340px]",
  },
  {
    title: { ro: "Signature Cocktails", en: "Signature Cocktails" },
    description: {
      ro: "Retete de autor si plating elegant.",
      en: "Signature recipes and refined plating.",
    },
    image: "/media/exp-signature-cocktails.jpg",
    alt: "Signature cocktails",
    layoutClass: "lg:col-span-4 min-h-[340px]",
  },
  {
    title: { ro: "Private Events", en: "Private Events" },
    description: {
      ro: "Seri private, aniversari si lansari personalizate.",
      en: "Private nights, celebrations, and tailored launches.",
    },
    image: "/media/exp-private-events.mp4",
    alt: "Private rooftop events venue",
    mediaType: "video",
    layoutClass: "lg:col-span-4 min-h-[380px]",
  },
  {
    title: { ro: "Live Screenings", en: "Live Screenings" },
    description: {
      ro: "Meciuri si seri speciale pe ecrane mari.",
      en: "Sports and special nights on large screens.",
    },
    image: "/media/exp-live-screening.jpg",
    alt: "Live screenings on rooftop terrace",
    layoutClass: "lg:col-span-8 min-h-[380px]",
  },
];

export const galleryItems: GalleryItem[] = [
  {
    title: { ro: "Petrecere La Inaltime", en: "Party At Height" },
    image: "/media/gallery-5.jpg",
    alt: "Sunset ambiance",
    layoutClass: "col-span-1 lg:col-span-3 lg:mt-6",
  },
  {
    title: {
      ro: "Muzica Si Atmosfera",
      en: "Music and Atmosphere",
    },
    image: "/media/gallery-4.jpg",
    alt: "Urban garden texture details",
    layoutClass: "col-span-1 lg:col-span-3 lg:mt-4",
  },
  {
    title: { ro: "Cocktailuri De Poveste", en: "Storybook Cocktails" },
    image: "/media/gallery-1.mp4",
    alt: "Vertical rooftop panorama",
    mediaType: "video",
    layoutClass: "col-span-1 lg:col-span-3",
  },
  {
    title: { ro: "DJ si Seturi Live", en: "DJ and Live Sets" },
    image: "/media/gallery-6.mp4",
    alt: "Wood and light details",
    mediaType: "video",
    layoutClass: "col-span-1 lg:col-span-3",
  },
  {
    title: { ro: "Terasa Deasupra Clujului", en: "Terrace Above Cluj" },
    image: "/media/gallery-7.jpg",
    alt: "Rooftop skyline portrait",
    layoutClass: "col-span-1 lg:col-span-3 lg:mt-14",
  },
  {
    title: { ro: "Servire Premium", en: "Premium Service" },
    image: "/media/gallery-8.jpg",
    alt: "Cocktail detail at night",
    layoutClass: "col-span-1 lg:col-span-3 lg:mt-2",
  },
];

export const eventPanels: EventItem[] = [
  {
    date: "21 Apr",
    title: { ro: "The Weekend Affair v.003", en: "The Weekend Affair v.003" },
    description: {
      ro: "Vineri, lineup special: Mihai Popoviciu, Silat Beksi, Tiberiu si Glodan.",
      en: "Friday special lineup: Mihai Popoviciu, Silat Beksi, Tiberiu, and Glodan.",
    },
    image: "/media/upcoming-event-1.jpg",
    alt: "The Weekend Affair v.003 poster",
  },
  {
    date: "1-8 Martie",
    title: { ro: "Women's Day 1+1 Gratis", en: "Women's Day 1+1 Free" },
    description: {
      ro: "Toate doamnele si domnisoarele beneficiaza de un drink gratuit la fiecare drink cumparat.",
      en: "Ladies get one free drink for each purchased drink during the campaign period.",
    },
    image: "/media/upcoming-event-2.jpg",
    alt: "Women's Day 1+1 free poster",
  },
  {
    date: "14 Februarie",
    title: { ro: "Oferta Speciala 1+1 Gratis", en: "Special Offer 1+1 Free" },
    description: {
      ro: "1+1 gratis la cocktailuri pentru o seara speciala.",
      en: "1+1 free cocktails for a special evening.",
    },
    image: "/media/upcoming-event-3.jpg",
    alt: "Valentine special 1+1 cocktail offer poster",
  },
];

export const menuCategories: MenuCategory[] = [
  { label: { ro: "Signature Cocktails", en: "Signature Cocktails" } },
  { label: { ro: "Classics", en: "Classics" } },
  { label: { ro: "Wine Selection", en: "Wine Selection" } },
  { label: { ro: "Craft Beers", en: "Craft Beers" } },
  { label: { ro: "Small Plates", en: "Small Plates" } },
];

type CopyModel = {
  brandTagline: string;
  reserveButton: string;
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    videoPlaceholder: string;
  };
  concept: {
    title: string;
    sentences: string[];
    seoLine: string;
  };
  experiences: {
    title: string;
    subtitle: string;
  };
  gallery: {
    title: string;
    subtitle: string;
  };
  menu: {
    title: string;
    subtitle: string;
    cta: string;
  };
  events: {
    title: string;
    subtitle: string;
    cta: string;
  };
  reservation: {
    title: string;
    subtitle: string;
    cta: string;
    success: string;
    fields: {
      name: string;
      phone: string;
      email: string;
      date: string;
      guests: string;
      message: string;
    };
  };
  contact: {
    title: string;
    mapPlaceholder: string;
    addressLabel: string;
    addressValue: string;
    hoursLabel: string;
    hoursValue: string;
    instagramLabel: string;
    phoneLabel: string;
    emailLabel: string;
  };
  footer: string;
};

export const copy: Record<Locale, CopyModel> = {
  ro: {
    brandTagline: "Rooftop Terrace",
    reserveButton: "Rezerva",
    hero: {
      eyebrow: "Cocteleria Urban Garden",
      title: "Rooftop sunsets. Urban vibes. Cocktail perfection.",
      subtitle:
        "Experienta panoramica, natura urbana, cocktailuri signature si seri memorabile.",
      primaryCta: "Rezerva o masa",
      secondaryCta: "Vezi evenimentele",
      videoPlaceholder: "Video rooftop placeholder",
    },
    concept: {
      title: "Urban Garden Philosophy",
      sentences: [
        "Arhitectura calma. Natura urbana.",
        "Materiale naturale, lumina de apus, vibe elegant.",
        "Un rooftop gandit pentru seri lungi si conversatii bune.",
      ],
      seoLine:
        "Concept premium de terasa panoramica cu cocktailuri signature si atmosfera botanica.",
    },
    experiences: {
      title: "Experiente Signature",
      subtitle: "",
    },
    gallery: {
      title: "Galerie",
      subtitle: "",
    },
    menu: {
      title: "Preview Meniu",
      subtitle: "Selectie curata, focus pe semnatura.",
      cta: "Descopera meniul",
    },
    events: {
      title: "Upcoming Events",
      subtitle: "Panouri imersive, tipografie mare, atmosfera cinematica.",
      cta: "Vezi detalii",
    },
    reservation: {
      title: "Rezervari",
      subtitle: "Configureaza experienta ta rooftop in mai putin de un minut.",
      cta: "Rezerva acum",
      success: "Multumim! Cererea de rezervare a fost trimisa.",
      fields: {
        name: "Nume",
        phone: "Telefon",
        email: "Email",
        date: "Data",
        guests: "Numar persoane",
        message: "Mesaj",
      },
    },
    contact: {
      title: "Locatie & Contact",
      mapPlaceholder: "Google Maps Placeholder",
      addressLabel: "Adresa",
      addressValue: "Strada Abatorului 1a, 407280 Floresti",
      hoursLabel: "Program",
      hoursValue:
        "Luni: Inchis\nMarti: Inchis\nMiercuri: 15:00 - 22:30\nJoi: 15:00 - 22:30\nVineri: 15:00\nSambata: 12:00\nDuminica: 12:00 - 22:30",
      instagramLabel: "Instagram",
      phoneLabel: "Telefon",
      emailLabel: "Email",
    },
    footer: "Cocteleria Urban Garden. Rooftop urban garden destination.",
  },
  en: {
    brandTagline: "Rooftop Terrace",
    reserveButton: "Reserve",
    hero: {
      eyebrow: "Cocteleria Urban Garden",
      title: "Rooftop sunsets. Urban vibes. Cocktail perfection.",
      subtitle:
        "Panoramic experience, urban nature, signature cocktails, unforgettable evenings.",
      primaryCta: "Book a table",
      secondaryCta: "See events",
      videoPlaceholder: "Rooftop video placeholder",
    },
    concept: {
      title: "Urban Garden Philosophy",
      sentences: [
        "Calm architecture. Refined social energy.",
        "Natural materials. Evening light. Urban rhythm.",
        "A rooftop built for long conversations and sunset atmosphere.",
      ],
      seoLine:
        "A premium panoramic rooftop concept with signature cocktails and botanical atmosphere.",
    },
    experiences: {
      title: "Signature Experiences",
      subtitle: "",
    },
    gallery: {
      title: "Gallery",
      subtitle: "",
    },
    menu: {
      title: "Menu Preview",
      subtitle: "A clean selection focused on signatures.",
      cta: "Discover the menu",
    },
    events: {
      title: "Upcoming Events",
      subtitle: "Immersive sections with cinematic atmosphere.",
      cta: "View details",
    },
    reservation: {
      title: "Reservations",
      subtitle: "Configure your rooftop experience in under one minute.",
      cta: "Reserve now",
      success: "Thank you! Your reservation request has been sent.",
      fields: {
        name: "Name",
        phone: "Phone",
        email: "Email",
        date: "Date",
        guests: "Number of guests",
        message: "Message",
      },
    },
    contact: {
      title: "Location & Contact",
      mapPlaceholder: "Google Maps Placeholder",
      addressLabel: "Address",
      addressValue: "Strada Abatorului 1a, 407280 Floresti",
      hoursLabel: "Opening hours",
      hoursValue:
        "Monday: Closed\nTuesday: Closed\nWednesday: 15:00 - 22:30\nThursday: 15:00 - 22:30\nFriday: 15:00\nSaturday: 12:00\nSunday: 12:00 - 22:30",
      instagramLabel: "Instagram",
      phoneLabel: "Phone",
      emailLabel: "Email",
    },
    footer: "Cocteleria Urban Garden. Urban garden rooftop destination.",
  },
};
