export interface FAQItem {
  question: string;
  answer: string;
}

export interface ServicePageContent {
  eyebrow: string;
  title: string;
  intro: string;
  imageAlt: string;
  overviewTitle: string;
  overview: string;
  detailsTitle: string;
  details: string[];
  stepsTitle: string;
  steps: Array<{ title: string; body: string }>;
  noteTitle: string;
  note: string;
  faqs: FAQItem[];
  enquiryTitle: string;
  enquiryIntro: string;
}

export interface SiteContent {
  localeName: string;
  direction: 'ltr' | 'rtl';
  nav: {
    home: string;
    manpower: string;
    travel: string;
    about: string;
    contact: string;
    whatsapp: string;
    menu: string;
    close: string;
    switchLanguage: string;
  };
  common: {
    viewDetails: string;
    contactUs: string;
    phone: string;
    email: string;
    location: string;
    next: string;
    previous: string;
    externalWhatsApp: string;
    allEmirates: string;
  };
  home: {
    eyebrow: string;
    title: string;
    intro: string;
    workforceAction: string;
    travelAction: string;
    paths: Array<{ eyebrow: string; title: string; body: string; action: string }>;
    trustTitle: string;
    trustFacts: string[];
    journeysEyebrow: string;
    journeysTitle: string;
    workforceTitle: string;
    workforceBody: string;
    workforceSteps: string[];
    workforceImageAlt: string;
    travelTitle: string;
    travelBody: string;
    travelSteps: string[];
    travelImageAlt: string;
    coverageEyebrow: string;
    coverageTitle: string;
    coverageBody: string;
    whyTitle: string;
    why: Array<{ title: string; body: string }>;
    enquiryEyebrow: string;
    enquiryTitle: string;
    enquiryBody: string;
    faqTitle: string;
    faqs: FAQItem[];
    finalTitle: string;
    finalBody: string;
  };
  workforce: ServicePageContent;
  travel: ServicePageContent;
  about: {
    eyebrow: string;
    title: string;
    intro: string;
    imageAlt: string;
    focusTitle: string;
    focusBody: string;
    principles: Array<{ title: string; body: string }>;
    factsTitle: string;
    activityLabel: string;
    licenceLabel: string;
    registerLabel: string;
    chamberLabel: string;
    baseLabel: string;
    legalNameLabel: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    intro: string;
    detailsTitle: string;
    hoursTitle: string;
    hours: string;
    locationNote: string;
  };
  privacy: {
    eyebrow: string;
    title: string;
    intro: string;
    sections: Array<{ title: string; body: string }>;
  };
  terms: {
    eyebrow: string;
    title: string;
    intro: string;
    sections: Array<{ title: string; body: string }>;
  };
  enquiry: {
    tabsLabel: string;
    workforce: string;
    travel: string;
    general: string;
    emirate: string;
    role: string;
    count: string;
    startDate: string;
    origin: string;
    destination: string;
    travellers: string;
    dates: string;
    support: string;
    required: string;
    continue: string;
    generalAction: string;
    status: string;
  };
  whatsapp: {
    launcher: string;
    choose: string;
    workforce: string;
    travel: string;
    general: string;
  };
  footer: {
    summary: string;
    explore: string;
    contact: string;
    legal: string;
    privacy: string;
    terms: string;
    rights: string;
  };
}
