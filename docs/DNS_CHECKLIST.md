# Netlify domain activation

The final website addresses are:

* `https://alwadizhourconsultancy.com`
* `https://www.alwadizhourconsultancy.com`

Connect the domain only after the temporary Netlify deployment is working correctly.

## Before changing DNS

1. Add both domain names inside the Netlify project under **Domain management**.
2. Remove the same names from the previous Sites hosting project.
3. Open Netlify's **Awaiting External DNS** instructions.
4. Copy the exact project specific records shown there.

Do not use the old `custom-domains.chatgpt.site` records or their verification records. They do not belong to Netlify.

## Typical external DNS shape

Netlify normally asks for:

| Name | Typical target |
| --- | --- |
| `www` | The project's `netlify.app` address |
| Apex `@` | The apex target or fallback address shown by Netlify |

Always follow the records shown in the Netlify dashboard because they are authoritative for the project.

## Final verification

1. Wait for DNS propagation.
2. Confirm both names are active in Netlify.
3. Confirm HTTPS is valid on both names.
4. Confirm `www` redirects to the main domain.
5. Set the Production environment variable `SITE_LAUNCHED=true` and redeploy.
6. Confirm `robots.txt` allows indexing only after that deployment.
7. Check all English and Arabic routes.
8. Submit `https://alwadizhourconsultancy.com/sitemap.xml` in the search consoles.
