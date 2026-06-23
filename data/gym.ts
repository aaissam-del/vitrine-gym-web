export interface GymInfo {
  name: string;
  tagline: string;
  description: string;
  founded: string;
  members: string;
  coaches: string;
  equipment: string;
  phone: string;
  email: string;
  address: string;
  mapEmbedUrl: string;
  whatsapp: string;
  instagram: string;
  facebook: string;
}

export interface ScheduleEntry {
  days: string;
  hours: string;
}

export interface Program {
  icon: "Dumbbell" | "Zap" | "Users" | "Target" | "Heart" | "Trophy";
  title: string;
  description: string;
  color: "red" | "orange" | "yellow" | "purple" | "gold";
  sessions: string;
}

export interface PricingPlan {
  name: string;
  price: string;
  period: string;
  description: string;
  color: "default" | "red" | "gold";
  popular: boolean;
  features: string[];
  notIncluded: string[];
}

export interface Coach {
  name: string;
  specialty: string;
  experience: string;
  certifications: string[];
  avatar: string;
  instagram: string;
}

export interface GalleryItem {
  src: string;
  alt: string;
  category: "Salle" | "Cardio" | "Cours" | "Boxing" | "Yoga";
}

export interface Testimonial {
  name: string;
  duration: string;
  text: string;
  rating: number;
  avatar: string;
  program: string;
}

export const gymData = {
  gym: {
    name: "PowerZone Gym",
    tagline: "Forge Your Body. Forge Your Mind.",
    description:
      "La salle de sport premium de Casablanca. Equipements de pointe, coachs certifies, ambiance motivation.",
    founded: "2018",
    members: "1200+",
    coaches: "8",
    equipment: "150+",
    phone: "+212 6XX XXX XXX",
    email: "contact@powerzone.ma",
    address: "123 Boulevard Zerktouni, Casablanca, Maroc",
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=...",
    whatsapp: "+212 6XX XXX XXX",
    instagram: "https://instagram.com/powerzonegym",
    facebook: "https://facebook.com/powerzonegym",
  } as GymInfo,
  schedule: {
    weekdays: { days: "Lundi - Vendredi", hours: "06h00 - 23h00" },
    saturday: { days: "Samedi", hours: "07h00 - 22h00" },
    sunday: { days: "Dimanche", hours: "08h00 - 20h00" },
  } as Record<"weekdays" | "saturday" | "sunday", ScheduleEntry>,
  programs: [
    {
      icon: "Dumbbell",
      title: "Musculation",
      description:
        "Zone de musculation complete avec equipements professionnels. Guide par nos coachs experts.",
      color: "red",
      sessions: "24/7 acces",
    },
    {
      icon: "Zap",
      title: "Cardio",
      description:
        "Tapis roulants, velos, elliptiques derniere generation. Cardio training intensif.",
      color: "orange",
      sessions: "Acces libre",
    },
    {
      icon: "Users",
      title: "Cours Collectifs",
      description:
        "Zumba, CrossFit, Yoga, HIIT. Des cours varies pour tous les niveaux.",
      color: "yellow",
      sessions: "30+ cours/semaine",
    },
    {
      icon: "Target",
      title: "Boxing",
      description:
        "Ring professionnel, sacs de frappe, entrainement technique avec coach dedie.",
      color: "red",
      sessions: "10 cours/semaine",
    },
    {
      icon: "Heart",
      title: "Yoga & Zen",
      description:
        "Salle dediee au yoga et meditation. Retrouvez equilibre et serenite.",
      color: "purple",
      sessions: "8 cours/semaine",
    },
    {
      icon: "Trophy",
      title: "Personal Training",
      description:
        "Programme sur mesure avec coach personnel dedie. Resultats garantis.",
      color: "gold",
      sessions: "Sur rendez-vous",
    },
  ] as Program[],
  pricing: [
    {
      name: "Starter",
      price: "299",
      period: "mois",
      description: "Parfait pour debuter",
      color: "default",
      popular: false,
      features: [
        "Acces salle musculation",
        "Acces cardio",
        "Vestiaires & douches",
        "1 bilan fitness offert",
        "Application mobile",
      ],
      notIncluded: ["Cours collectifs", "Personal training", "Acces piscine"],
    },
    {
      name: "Pro",
      price: "499",
      period: "mois",
      description: "Le plus populaire",
      color: "red",
      popular: true,
      features: [
        "Tout Starter inclus",
        "Cours collectifs illimites",
        "2 sessions personal training",
        "Acces sauna",
        "Suivi nutritionnel",
        "Acces 24h/24",
      ],
      notIncluded: ["Acces piscine"],
    },
    {
      name: "Elite",
      price: "799",
      period: "mois",
      description: "L'experience ultime",
      color: "gold",
      popular: false,
      features: [
        "Tout Pro inclus",
        "Personal training illimite",
        "Acces piscine",
        "Massage mensuel",
        "Invite gratuit 2x/mois",
        "Parking prive",
        "Acces VIP lounge",
      ],
      notIncluded: [],
    },
  ] as PricingPlan[],
  coaches: [
    {
      name: "Youssef Bennani",
      specialty: "Musculation & Powerlifting",
      experience: "8 ans",
      certifications: ["NASM", "ISSA"],
      avatar: "YB",
      instagram: "#",
    },
    {
      name: "Sara Alaoui",
      specialty: "CrossFit & HIIT",
      experience: "5 ans",
      certifications: ["CrossFit L2", "ACE"],
      avatar: "SA",
      instagram: "#",
    },
    {
      name: "Karim Fassi",
      specialty: "Boxing & MMA",
      experience: "10 ans",
      certifications: ["FRMB", "WBCMA"],
      avatar: "KF",
      instagram: "#",
    },
    {
      name: "Nadia Chraibi",
      specialty: "Yoga & Pilates",
      experience: "6 ans",
      certifications: ["RYT-200", "PMA"],
      avatar: "NC",
      instagram: "#",
    },
  ] as Coach[],
  gallery: [
    {
      src: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80",
      alt: "Zone musculation",
      category: "Salle",
    },
    {
      src: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1200&q=80",
      alt: "Zone cardio",
      category: "Cardio",
    },
    {
      src: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=1200&q=80",
      alt: "Cours collectif",
      category: "Cours",
    },
    {
      src: "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=1200&q=80",
      alt: "Ring boxing",
      category: "Boxing",
    },
    {
      src: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1200&q=80",
      alt: "Salle yoga",
      category: "Yoga",
    },
    {
      src: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=80",
      alt: "Vestiaires premium",
      category: "Salle",
    },
  ] as GalleryItem[],
  testimonials: [
    {
      name: "Ahmed K.",
      duration: "Membre depuis 2 ans",
      text: "PowerZone a completement transforme mon corps et mon mental. Les coachs sont exceptionnels et l'ambiance est top.",
      rating: 5,
      avatar: "AK",
      program: "Musculation",
    },
    {
      name: "Meryem B.",
      duration: "Membre depuis 1 an",
      text: "Les cours collectifs sont incroyables ! Sara est une coach motivante et professionnelle. Je ne manque aucun cours.",
      rating: 5,
      avatar: "MB",
      program: "CrossFit",
    },
    {
      name: "Omar T.",
      duration: "Membre depuis 6 mois",
      text: "Equipements de qualite, propre, et le personal training avec Youssef m'a aide a perdre 15kg en 4 mois.",
      rating: 5,
      avatar: "OT",
      program: "Personal Training",
    },
  ] as Testimonial[],
  contact: {
    formAction: "https://formsubmit.co/YOUR_EMAIL",
    whatsapp: "+212 6XX XXX XXX",
  },
};