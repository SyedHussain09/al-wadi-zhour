export type Locale = 'en' | 'ar';
export type ServiceKind = 'general' | 'workforce' | 'travel';

export const BUSINESS = {
  brandName: 'AL WADI ZHOUR',
  legalName: 'AL WADI ZHOUR MANAGEMENT CONSULTANCIES CO. L.L.C',
  legalNameArabic: 'الوادي الغور للاستشارات الإدارية ذ.م.م',
  domain: 'https://alwadizhourconsultancy.com',
  displayPhone: '+971 56 858 8006',
  telephoneLink: 'tel:+971568588006',
  whatsappNumber: '971568588006',
  email: 'hralwadizhour@gmail.com',
  emailLink: 'mailto:hralwadizhour@gmail.com',
  location: {
    en: 'Deira, Dubai, United Arab Emirates',
    ar: 'ديرة، دبي، الإمارات العربية المتحدة',
  },
  licence: {
    number: '1280195',
    commercialRegister: '2168383',
    chamberMembership: '507487',
    issueDate: '2023-12-22',
    expiryDate: '2026-12-21',
  },
  registeredActivities: {
    en: ['Management Consultancies', 'Human Resources Consultancies'],
    ar: ['استشارات ودراسات إدارية', 'استشارات الموارد البشرية'],
  },
  coverage: {
    en: ['Abu Dhabi', 'Dubai', 'Sharjah', 'Ajman', 'Umm Al Quwain', 'Ras Al Khaimah', 'Fujairah'],
    ar: ['أبوظبي', 'دبي', 'الشارقة', 'عجمان', 'أم القيوين', 'رأس الخيمة', 'الفجيرة'],
  },
} as const;

export const COMPLIANCE = {
  manpowerSupplyClaimsApproved: false,
  recruitmentClaimsApproved: false,
  travelBookingClaimsApproved: false,
  tourOperatorClaimsApproved: false,
  visaAssistanceClaimsApproved: false,
  socialProfilesVerified: false,
  testimonialsApproved: false,
} as const;

export const SOCIAL_LINKS = {
  instagram: {
    url: 'https://www.instagram.com/alwadizhourconsultancy/',
    verified: false,
    note: 'TEMPORARY VERIFY OWNERSHIP BEFORE PRODUCTION',
  },
  facebook: {
    url: 'https://www.facebook.com/alwadizhourconsultancy/',
    verified: false,
    note: 'TEMPORARY VERIFY OWNERSHIP BEFORE PRODUCTION',
  },
} as const;

export const SEARCH_VERIFICATION = {
  google: '',
  bing: '',
  googleBusinessProfileUrl: '',
} as const;
