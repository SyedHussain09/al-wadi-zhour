# AL WADI ZHOUR launch checklist

## Owner approvals

- Confirm the exact public Arabic brand presentation. The licence legal name is `الوادي الغور للاستشارات الإدارية ذ.م.م`.
- Confirm the full public English address if more detail than Deira, Dubai is required.
- Provide documentary approval before enabling recruitment, labour supply, deployment, travel booking, tour operation or visa assistance claims.
- Confirm operating hours.
- Verify ownership of the proposed Instagram and Facebook profiles.
- Supply approved testimonials with written client consent and approved Arabic translations.

## Domain and security

- Deploy and approve the temporary Netlify address before connecting the custom domain.
- Follow `docs/NETLIFY_DEPLOYMENT.md` and use only the project specific DNS records shown by Netlify.
- Remove the custom names from the previous Sites hosting project before changing DNS.
- Keep the apex domain canonical and redirect `www` to the apex domain after certificate activation.
- Set `SITE_LAUNCHED=true` only for Netlify Production after both domain names, every other used subdomain and HTTPS are active, then redeploy.
- Confirm HTTPS and the final certificate before enabling long duration HSTS.
- Recheck the Content Security Policy after any future analytics, maps or form provider is added.

## Search and social

- Add Google Search Console and Bing verification values.
- Submit `https://alwadizhourconsultancy.com/sitemap.xml`.
- Request indexing for `/en`, `/ar`, `/en/manpower`, `/ar/manpower`, `/en/travel` and `/ar/travel`.
- Verify the favicon, site name, canonical URLs and language alternates in each search console.
- Test English and Arabic social previews after the custom domain is live.

## Final content review

- Have a professional Arabic editor approve all public Arabic copy.
- Confirm phone, WhatsApp, email, licence number, commercial register and Chamber membership.
- Confirm that every enabled service statement matches current legal authorization.
- Confirm that no private licence data or client information is published.
