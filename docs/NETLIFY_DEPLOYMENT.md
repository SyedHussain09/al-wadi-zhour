# Netlify deployment

This project is ready for a normal Netlify Git deployment using the official Next.js runtime.

## First deployment

1. Push this project to GitHub, GitLab or Bitbucket.
2. In Netlify, choose **Add new project**, then **Import an existing project**.
3. Select the repository and confirm these settings:

| Setting | Value |
| --- | --- |
| Build command | `npm run build:netlify` |
| Publish directory | `.next` |
| Node version | `22` |

4. Deploy and test the temporary `netlify.app` address first.
5. Check English, Arabic, mobile navigation, phone, email and WhatsApp actions.

Netlify should detect Next.js and install its current OpenNext adapter automatically. Do not install the old Next.js plugin. Do not add an SPA catchall redirect because this is a real Next.js application.

The temporary Netlify address is automatically marked `noindex` for search engines. Keep `SITE_LAUNCHED` unset during this stage.

## Connect the dot com later

1. Open **Domain management** for the deployed Netlify project.
2. Add `alwadizhourconsultancy.com` as the primary domain.
3. Add `www.alwadizhourconsultancy.com` as the alias.
4. Before changing DNS, remove these domain names from any previous hosting project.
5. Use the exact DNS records displayed by Netlify. Those project specific instructions take priority over generic examples.
6. Wait until Netlify shows the domain and HTTPS certificate as active. Confirm HTTPS works on every subdomain you use.
7. In Netlify environment variables, set `SITE_LAUNCHED` to `true` for the Production context only.
8. Trigger a fresh production deployment. This enables search indexing and long duration HTTPS security for the final domain.
9. Confirm that `www` redirects to the main domain and every English and Arabic route works.

The website already uses `https://alwadizhourconsultancy.com` for canonical links, language links, sitemap entries and social sharing metadata. No code change is required when the domain is connected.

## Important

Do not use the previous Sites DNS records. They belong to the earlier hosting service and will not connect the domain to Netlify.

Do not upload `dist`, `dist/client` or the repository through drag and drop. Use the connected Git repository so Netlify can create the required Next.js functions.
