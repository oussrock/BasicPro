export interface NavTranslations {
  home: string;
  services: string;
  night: string;
  contact: string;
  quote: string;
}

export interface HeroTranslations {
  badge: string;
  title: string;
  hi: string;
  sub: string;
  cta: string;
  cta2: string;
  t1: string;
  t2: string;
  t3: string;
}

export interface NightCard {
  icon: string;
  title: string;
  desc: string;
}

export interface NightTranslations {
  ey: string;
  title: string;
  hi: string;
  desc: string;
  cards: NightCard[];
  quote: string;
  cta: string;
}

export interface ServiceItem {
  icon: string;
  title: string;
  desc: string;
}

export interface ServiceTranslations {
  title: string;
  sub: string;
  items: ServiceItem[];
}

export interface Stat {
  n: string;
  l: string;
}

export interface WhyTranslations {
  title: string;
  sub: string;
  stats: Stat[];
  pts: string[];
}

export interface FormTranslations {
  title: string;
  sub: string;
  name: string;
  email: string;
  phone: string;
  addr: string;
  type: string;
  types: string[];
  size: string;
  freq: string;
  freqs: string[];
  det: string;
  ph: string;
  send: string;
  sending: string;
  ok: string;
}

export interface ContactTranslations {
  title: string;
  sub: string;
  phone: string;
  email: string;
  zones: string;
  zonesV: string;
  hours: string;
  hoursV: string;
  hoursN: string;
}

export interface FooterTranslations {
  tag: string;
  rights: string;
  zonesTitle: string;
  zones: {
    sherbrooke: string[];
    magog: string[];
    others: string[];
  };
}

export interface ProcessStep {
  title: string;
  desc: string;
}

export interface FAQItem {
  q: string;
  a: string;
}

export interface UiTranslations {
  pill: string;
  /** Shorter pill text for phones */
  pillShort: string;
  /** Full headline as one sentence: read by screen readers and search engines */
  h1: string;
  /** Visual headline: h1a + rotating word, then h1b on the next line */
  h1a: string;
  h1Words: string[];
  h1b: string;
  heroSub: string;
  facts: string[];
  call: string;
  servicesEy: string;
  nightEy: string;
  sectorsEy: string;
  methodEy: string;
  whyEy: string;
  faqEy: string;
  quoteEy: string;
  select: string;
  err: string;
  heroCard: string;
  heroCardSub: string;
  seoTitle: string;
  seo: string;
  whatsapp: string;
  menu: string;
}

export interface Translations {
  ui: UiTranslations;
  nav: NavTranslations;
  hero: HeroTranslations;
  clientsTitle: string;
  night: NightTranslations;
  svc: ServiceTranslations;
  why: WhyTranslations;
  form: FormTranslations;
  contact: ContactTranslations;
  footer: FooterTranslations;
  faqTitle: string;
  faq: FAQItem[];
  trust: {
    title: string;
    items: string[];
  };
  sectorsTitle: string;
  sectors: string[];
  methodTitle: string;
  methodSteps: ProcessStep[];
}

export const T: Record<string, Translations> = {
  fr: {
    ui: {
      pill: "Entretien ménager commercial · Sherbrooke & Magog", pillShort: "Ménage commercial · Sherbrooke & Magog",
      h1: "Votre bureau, restaurant ou commerce brille avant l'ouverture : entretien ménager commercial à Sherbrooke et Magog",
      h1a: "Votre",
      h1Words: ["restaurant", "bureau", "commerce", "clinique", "garderie"],
      h1b: "brille avant l'ouverture.",
      heroSub: "On fait le ménage pendant que c'est fermé : tôt le matin, le soir ou la nuit. Vous arrivez, tout est propre. Vos clients le remarquent, votre équipe aussi.",
      facts: ["Assurance responsabilité 2 M$", "Employés vérifiés", "Service dès 4 h du matin", "Soumission gratuite en 24 h"],
      call: "Appeler",
      servicesEy: "Ce que nous faisons", nightEy: "Notre différence", sectorsEy: "Secteurs desservis",
      methodEy: "Comment ça marche", whyEy: "En chiffres", faqEy: "Questions fréquentes", quoteEy: "Soumission gratuite",
      select: "— Sélectionner —",
      err: "Erreur lors de l'envoi. Veuillez réessayer ou nous appeler au 819-580-0313.",
      heroCard: "Dès 4 h du matin", heroCardSub: "Tout est propre avant votre arrivée",
      seoTitle: "Basic.Pro-Net : votre expert en entretien ménager en Estrie.",
      seo: "Nous desservons fièrement Sherbrooke, Magog, Rock Forest, Bromptonville, Fleurimont, Lennoxville, Deauville, Ascot Corner, Orford, North Hatley, Coaticook, Richmond, Windsor, East Angus, Stanstead et Compton. Spécialistes du nettoyage commercial près de l'Université de Sherbrooke et du CHUS. Service de ménage industriel et institutionnel, tôt le matin, en soirée et la nuit sur entente.",
      whatsapp: "Écrire sur WhatsApp", menu: "Menu",
    },
    nav: { home:"Accueil", services:"Services", night:"On travaille la nuit", contact:"Contact", quote:"Soumission gratuite" },
    hero: {
      badge:"Nettoyage Sherbrooke & Magog", title:"Services de", hi:"nettoyage professionnel",
      sub:"L'expert en entretien ménager à Sherbrooke. Nettoyage de restaurants, bureaux et grand ménage commercial. Qualité garantie, estimation gratuite.",
      cta:"Estimation gratuite", cta2:"Nos services",
      t1:"Nettoyage de Bureaux", t2:"Sherbrooke & Magog", t3:"Satisfaction garantie",
    },
    clientsTitle: "Des entreprises d'ici nous font confiance",
    night: {
      ey:"Notre promesse", title:"Vous partez. On s'occupe du reste.", hi:"Revenez à un espace parfait.",
      desc:"Nous intervenons quand votre établissement est fermé — tôt le matin, tard le soir, la nuit — pour que tout soit impeccable à votre arrivée.",
      cards:[
        { icon:"🌙", title:"On travaille pendant que vous dormez", desc:"Notre équipe commence dès 4h du matin. Quand vous ouvrez vos portes, tout brille déjà." },
        { icon:"🍽️", title:"Votre restaurant, prêt pour le service", desc:"Cuisines, salles à manger, vestiaires — tout nettoyé et désinfecté avant votre premier client." },
        { icon:"🏢", title:"Votre bureau, propre avant 9h", desc:"Vos employés arrivent dans un espace frais et sain, sans jamais croiser notre équipe." },
        { icon:"🔑", title:"Zéro interruption pour vous", desc:"Discrets, fiables et ponctuels. Vous nous faites confiance avec vos clés — nous le méritons." },
      ],
      quote:"« Vous revenez le matin et votre espace est impeccable. C'est notre engagement. »",
      cta:"Planifier mon service nocturne",
    },
    svc: {
      title:"Nos Services de Nettoyage", sub:"Expertise complète en entretien ménager à Sherbrooke et Magog",
      items:[
        { icon:"🏢", title:"Bureaux & Commerces", desc:"Experts en maintenance d'espaces corporatifs. Nous assurons la désinfection des postes de travail, le nettoyage des aires communes et la gestion des déchets. Un bureau propre augmente la productivité et réduit la propagation des virus en milieu de travail." },
        { icon:"🍽️", title:"Restaurants & Bars", desc:"Nettoyage spécialisé pour l'industrie alimentaire à Sherbrooke. Respect rigoureux des normes d'hygiène (MAPAQ). Lavage de planchers de cuisine, désinfection des salles à manger et nettoyage en profondeur des sanitaires." },
        { icon:"✨", title:"Grand Ménage & Industriel", desc:"Services de grand ménage saisonnier ou après construction. Décapage, cirage de planchers, nettoyage haute pression et remise à neuf de locaux industriels. Nous redonnons l'éclat original à vos surfaces les plus ternes." },
        { icon:"🏠", title:"Entretien Résidentiel", desc:"Service de ménage de confiance pour résidences et immeubles à revenus. Nos équipes qualifiées s'occupent de tout : époussetage, aspirateur, lavage de planchers et désinfection complète pour un foyer sain et accueillant." },
        { icon:"🧼", title:"Tapis & Vitres", desc:"Équipements professionnels pour le nettoyage de tapis par extraction et lavage de vitres commercial sans traces. Améliorez l'image de marque de votre commerce avec des vitrines étincelantes et des tapis impeccables." },
        { icon:"🌿", title:"Éco-Responsabilité", desc:"Engagement vert : nous privilégions l'utilisation de produits biodégradables et certifiés éco-logo. Performants pour le nettoyage tout en étant sécuritaires pour vos employés, clients et l'environnement." },
      ],
    },
    why: {
      title:"Pourquoi les entreprises de l'Estrie nous choisissent", sub:"Plus de satisfaction, moins de tracas",
      stats:[{n:"10+",l:"Années d'expérience"},{n:"200+",l:"Clients satisfaits"},{n:"100%",l:"Satisfaction garantie"},{n:"4h",l:"On commence à 4h AM"}],
      pts:["Équipe professionnelle et fiable","Produits de qualité supérieure","Horaires flexibles selon vos besoins","Estimation gratuite sans engagement","Assurés et certifiés","Service dans Sherbrooke & Magog"],
    },
    form: {
      title:"Soumission gratuite", sub:"Remplissez le formulaire et nous vous répondrons dans les 24 heures",
      name:"Nom complet", email:"Adresse courriel", phone:"Numéro de téléphone",
      addr:"Adresse du lieu à nettoyer", type:"Type de service",
      types:["Bureaux / Commerce","Restaurant","Résidentiel","Institution","Autre"],
      size:"Superficie approximative (pi²)", freq:"Fréquence souhaitée",
      freqs:["Une fois","Hebdomadaire","Bi-hebdomadaire","Mensuel","À définir"],
      det:"Détails supplémentaires", ph:"Décrivez vos besoins, horaires préférés (nuit, matin), etc.",
      send:"Envoyer ma demande", sending:"Envoi en cours...",
      ok:"✅ Votre demande a été envoyée! Nous vous contacterons sous 24h.",
    },
    contact: {
      title:"Contactez-nous", sub:"Nous sommes là pour vous",
      phone:"Téléphone", email:"Courriel", zones:"Zones desservies", zonesV:"Sherbrooke & Magog et environs",
      hours:"Heures d'opération", hoursV:"Lun–Ven: 4h–20h | Sam: 4h–17h",
      hoursN:"Interventions nocturnes disponibles sur entente",
    },
    faqTitle: "Questions Fréquentes",
    faq: [
      { q: "Quelles zones desservez-vous exactement?", a: "Notre équipe mobile dessert Sherbrooke (Rock Forest, Fleurimont, Lennoxville), Magog, North Hatley et Orford." },
      { q: "Quelles sont vos certifications et assurances?", a: "Nous possédons une assurance responsabilité civile de 2M$ et tous nos employés subissent une vérification d'antécédents rigoureuse." },
      { q: "Comment assurez-vous la qualité du nettoyage?", a: "Nous utilisons une fiche de contrôle stricte et effectuons des inspections surprises régulières par nos superviseurs de zone." },
      { q: "Offrez-vous des contrats personnalisés?", a: "Oui, nous créons des plans d'entretien sur mesure (quotidien, hebdomadaire ou mensuel) adaptés à votre budget et vos horaires." }
    ],
    trust: {
      title: "Votre Partenaire de Confiance",
      items: ["Assurance Responsabilité Complète", "Équipe Formée & Vérifiée", "Produits Certifiés", "Satisfaction 100% Garantie"]
    },
    sectorsTitle: "Secteurs d'activité",
    sectors: ["Bureaux & Espaces corporatifs", "Restaurants, Bars & Cafés", "Garderies & Centres de la petite enfance", "Cliniques Médicales & Dentaires", "Établissements d'enseignement", "Magasins & Centres commerciaux", "Salles de sport & Gyms", "Entrepôts & Espaces industriels"],
    methodTitle: "4 étapes. Zéro souci.",
    methodSteps: [
      { title: "On évalue vos besoins", desc: "On visite vos locaux, on repère les zones critiques et on vous remet une estimation gratuite, sans engagement." },
      { title: "On fixe votre horaire", desc: "Le soir, la nuit ou dès 4 h du matin : un horaire sur mesure qui ne dérange jamais vos opérations." },
      { title: "On nettoie à fond", desc: "Une équipe formée et vérifiée, des produits de qualité professionnelle et une liste de tâches claire, à chaque visite." },
      { title: "On vérifie tout", desc: "Un contrôle qualité régulier et un suivi avec vous pour garantir un résultat impeccable, visite après visite." }
    ],
    footer:{ 
      tag:"L'entretien ménager professionnel à votre service.", 
      rights:"Tous droits réservés.",
      zonesTitle: "Zones Desservies",
      zones: {
        sherbrooke: ["Rock Forest", "Bromptonville", "Lennoxville", "Fleurimont", "Ascot Corner"],
        magog: ["Magog", "Orford", "Deauville", "North Hatley", "Stanstead"],
        others: ["Coaticook", "Richmond", "Windsor", "East Angus", "Estrie"]
      }
    },
  },
  en: {
    ui: {
      pill: "Commercial cleaning · Sherbrooke & Magog", pillShort: "Commercial cleaning · Sherbrooke & Magog",
      h1: "Your office, restaurant or store shines before you open: commercial cleaning in Sherbrooke and Magog",
      h1a: "Your",
      h1Words: ["restaurant", "office", "store", "clinic", "daycare"],
      h1b: "shines before you open.",
      heroSub: "We clean while you're closed: early morning, evening or overnight. You walk in, it's spotless. Your customers notice, and so does your team.",
      facts: ["$2M liability insurance", "Background-checked staff", "Service from 4 AM", "Free quote within 24 h"],
      call: "Call",
      servicesEy: "What we do", nightEy: "What makes us different", sectorsEy: "Industries we serve",
      methodEy: "How it works", whyEy: "By the numbers", faqEy: "Frequently asked questions", quoteEy: "Free quote",
      select: "— Select —",
      err: "Something went wrong sending your request. Please try again or call us at 819-580-0313.",
      heroCard: "From 4 AM", heroCardSub: "Everything is clean before you arrive",
      seoTitle: "Basic.Pro-Net: your cleaning experts in the Eastern Townships.",
      seo: "We proudly serve Sherbrooke, Magog, Rock Forest, Bromptonville, Fleurimont, Lennoxville, Deauville, Ascot Corner, Orford, North Hatley, Coaticook, Richmond, Windsor, East Angus, Stanstead and Compton. Commercial cleaning specialists near the Université de Sherbrooke and the CHUS. Industrial and institutional cleaning early mornings, evenings and overnight by arrangement.",
      whatsapp: "Message us on WhatsApp", menu: "Menu",
    },
    nav:{ home:"Home", services:"Services", night:"We Work Nights", contact:"Contact", quote:"Free Quote" },
    hero:{
      badge:"Sherbrooke & Magog", title:"The excellence of", hi:"professional cleaning",
      sub:"Spotless spaces for your restaurants, offices, and institutions. Guaranteed quality, remarkable results.",
      cta:"Get a Free Quote", cta2:"Our Services",
      t1:"Restaurants & Offices", t2:"Sherbrooke & Magog", t3:"Satisfaction Guaranteed",
    },
    clientsTitle: "Trusted by Local Businesses",
    night:{
      ey:"Our Promise", title:"You leave. We handle the rest.", hi:"Come back to perfection.",
      desc:"We step in while your business is closed — early mornings, late evenings, overnight — so everything is spotless when you arrive.",
      cards:[
        { icon:"🌙", title:"We work while you sleep", desc:"Our team starts as early as 4 AM. When you open your doors, everything is already sparkling." },
        { icon:"🍽️", title:"Your restaurant, ready for service", desc:"Kitchens, dining rooms, washrooms — cleaned and sanitized before your first customer walks in." },
        { icon:"🏢", title:"Your office, fresh before 9 AM", desc:"Your employees arrive to a clean, healthy space — without ever crossing paths with our team." },
        { icon:"🔑", title:"Zero disruption for you", desc:"Discreet, reliable, and punctual. You trust us with your keys — we earn every bit of that trust." },
      ],
      quote:"\"You come back in the morning and your space is perfect. That's our commitment.\"",
      cta:"Schedule my overnight service",
    },
    svc:{
      title:"Our Cleaning Services", sub:"Complete maintenance solutions for Sherbrooke and Magog",
      items:[
        { icon:"🏢", title:"Office & Corporate", desc:"Experts in corporate facility maintenance. We ensure workstation disinfection, common area sanitization, and waste management. A clean office boosts employee productivity and reduces the spread of seasonal illnesses." },
        { icon:"🍽️", title:"Restaurants & Bars", desc:"Specialized cleaning for the Sherbrooke food industry. Strict adherence to hygiene standards (MAPAQ). We handle kitchen floor degreasing, dining room disinfection, and deep cleaning of high-traffic washrooms." },
        { icon:"✨", title:"Deep Clean & Industrial", desc:"Seasonal deep cleaning or post-construction cleanup services. Floor stripping, waxing, high-pressure washing, and industrial facility restoration. We bring the original shine back to your most worn-out surfaces." },
        { icon:"🏠", title:"Residential Cleaning", desc:"Trusted housekeeping for private residences and income properties. Our qualified team handles everything from dusting and vacuuming to floor mopping and complete home disinfection for a healthy living space." },
        { icon:"🧼", title:"Carpets & Windows", desc:"Professional steam extraction for carpets and streak-free commercial window washing. Enhance your business brand image with sparkling windows and perfectly clean, fresh-smelling carpets." },
        { icon:"🌿", title:"Eco-Responsibility", desc:"Green commitment: we prioritize biodegradable and eco-logo certified products. High-performance cleaning that is safe for your staff, clients, and the environment." },
      ],
    },
    why:{
      title:"Why Eastern Townships businesses choose us", sub:"More satisfaction, less hassle",
      stats:[{n:"10+",l:"Years of Experience"},{n:"200+",l:"Happy Clients"},{n:"100%",l:"Satisfaction Guaranteed"},{n:"4AM",l:"We start at 4 AM"}],
      pts:["Professional and reliable team","Top-quality products","Flexible schedules to fit your needs","Free estimate with no commitment","Insured and certified","Serving Sherbrooke & Magog"],
    },
    form:{
      title:"Free Estimate", sub:"Fill out the form and we'll get back to you within 24 hours",
      name:"Full Name", email:"Email Address", phone:"Phone Number",
      addr:"Address of the space to clean", type:"Service Type",
      types:["Office / Commercial","Restaurant","Residential","Institution","Other"],
      size:"Approximate size (sq ft)", freq:"Desired frequency",
      freqs:["One time","Weekly","Bi-weekly","Monthly","To be determined"],
      det:"Additional details", ph:"Describe your specific needs, preferred schedule (night, early morning), etc.",
      send:"Send my request", sending:"Sending...",
      ok:"✅ Your request has been sent! We'll contact you within 24h.",
    },
    contact:{
      title:"Contact Us", sub:"We're here for you",
      phone:"Phone", email:"Email", zones:"Service Areas", zonesV:"Sherbrooke & Magog and surroundings",
      hours:"Operating Hours", hoursV:"Mon–Fri: 4AM–8PM | Sat: 4AM–5PM",
      hoursN:"Overnight services available by arrangement",
    },
    faqTitle: "Frequently Asked Questions",
    faq: [
      { q: "Which areas do you serve exactly?", a: "Our mobile team serves Sherbrooke (Rock Forest, Fleurimont, Lennoxville), Magog, North Hatley, and Orford." },
      { q: "What are your certifications and insurance coverage?", a: "We carry $2M in general liability insurance, and all staff members undergo rigorous background checks for your peace of mind." },
      { q: "How do you ensure cleaning quality?", a: "We use a detailed checklist for every visit, and our area supervisors perform regular surprise spot-checks to maintain our high standards." },
      { q: "Do you offer customized service contracts?", a: "Yes, we design tailored maintenance plans (daily, weekly, or monthly) that fit your specific facility needs and budget." }
    ],
    trust: {
      title: "Your Trusted Partner",
      items: ["Full Liability Insurance", "Trained & Verified Team", "Certified Products", "100% Satisfaction Guaranteed"]
    },
    sectorsTitle: "Industries We Serve",
    sectors: ["Offices & Corporate Spaces", "Restaurants, Bars & Cafes", "Daycares & Preschools", "Medical & Dental Clinics", "Educational Institutions", "Retail Stores & Shopping Malls", "Gyms & Fitness Centers", "Warehouses & Industrial Spaces"],
    methodTitle: "4 steps. Zero hassle.",
    methodSteps: [
      { title: "We assess your needs", desc: "We walk through your space, spot the critical areas and give you a free, no-commitment estimate." },
      { title: "We set your schedule", desc: "Evenings, overnight or from 4 AM: a custom schedule that never gets in the way of your business." },
      { title: "We deep clean", desc: "A trained, background-checked team, professional-grade products and a clear task list, every visit." },
      { title: "We check everything", desc: "Regular quality checks and follow-ups with you to guarantee a spotless result, visit after visit." }
    ],
    footer:{ 
      tag:"Professional cleaning services at your service.", 
      rights:"All rights reserved.",
      zonesTitle: "Service Areas",
      zones: {
        sherbrooke: ["Lennoxville", "Fleurimont", "Brompton", "Rock Forest"],
        magog: ["Magog", "Orford", "North Hatley", "Stanstead"],
        others: ["Coaticook", "Richmond", "Windsor", "Eastern Townships"]
      }
    },
  },
};

export const MAIL = "oussrock@gmail.com";
