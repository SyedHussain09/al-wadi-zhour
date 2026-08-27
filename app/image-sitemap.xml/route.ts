import { ASSETS } from '@/config/assets';
import { BUSINESS } from '@/config/business';

const pages = [
  { path: '/en', images: [ASSETS.homeHero.src, ASSETS.workforceRequirement.src, ASSETS.travelConsultation.src, ASSETS.contactGateway.src] },
  { path: '/ar', images: [ASSETS.homeHero.src, ASSETS.workforceRequirement.src, ASSETS.travelConsultation.src, ASSETS.contactGateway.src] },
  { path: '/en/manpower', images: [ASSETS.workforceOperations.src, ASSETS.workforceReadiness.src, ASSETS.workforceWorkshop.src] },
  { path: '/ar/manpower', images: [ASSETS.workforceOperations.src, ASSETS.workforceReadiness.src, ASSETS.workforceWorkshop.src] },
  { path: '/en/travel', images: [ASSETS.travelAirport.src, ASSETS.travelPlanning.src, ASSETS.travelFamily.src] },
  { path: '/ar/travel', images: [ASSETS.travelAirport.src, ASSETS.travelPlanning.src, ASSETS.travelFamily.src] },
  { path: '/en/about', images: [ASSETS.consultancyOffice.src] },
  { path: '/ar/about', images: [ASSETS.consultancyOffice.src] },
] as const;

function escapeXml(value: string) {
  return value.replace(/[<>&'\"]/g, (character) => ({
    '<': '&lt;',
    '>': '&gt;',
    '&': '&amp;',
    "'": '&apos;',
    '"': '&quot;',
  })[character] ?? character);
}

export function GET() {
  const body = pages.map(({ path, images }) => {
    const entries = images.map((src) => `<image:image><image:loc>${escapeXml(`${BUSINESS.domain}${src}`)}</image:loc></image:image>`).join('');
    return `<url><loc>${escapeXml(`${BUSINESS.domain}${path}`)}</loc>${entries}</url>`;
  }).join('');

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">${body}</urlset>`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } },
  );
}
