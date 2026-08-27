export const IS_PUBLIC_LAUNCH = process.env.NETLIFY !== 'true'
  || process.env.SITE_LAUNCHED === 'true';
