# Branded domain activation

The final website addresses are:

* `https://alwadizhourconsultancy.com`
* `https://www.alwadizhourconsultancy.com`

Both names are already attached to the Sites project. They remain pending because the domain currently has no public DNS records.

## Apex records

At the domain registrar, use either the two A records below or the CNAME target if the provider supports CNAME flattening at the apex. Do not configure both approaches.

| Type | Name | Value |
| --- | --- | --- |
| A | `@` | `162.159.143.30` |
| A | `@` | `172.66.3.26` |
| CNAME alternative | `@` | `custom-domains.chatgpt.site.` |
| TXT | `_openai-site-verification` | `openai-site-verification=UYz1Fs_wBGPJ65o6_tKWRqZJCopZUQPsy6mZAMWxVaA` |
| TXT | `_cf-custom-hostname` | `d05c8317-0398-4f25-a080-511d717046d6` |

## WWW records

| Type | Name | Value |
| --- | --- | --- |
| CNAME | `www` | `custom-domains.chatgpt.site.` |
| TXT | `_openai-site-verification.www` | `openai-site-verification=b3uI2PcHQ7tQr6ZclX7itTOWIoFBdVw4Dy2UOeKlzsY` |
| TXT | `_cf-custom-hostname.www` | `7b7d9547-105c-4f84-bc75-aaa3b9b86ec2` |

Some registrars ask for the complete TXT host instead. In that case use `_openai-site-verification.www.alwadizhourconsultancy.com` and `_cf-custom-hostname.www.alwadizhourconsultancy.com`.

## Final verification

1. Wait for DNS propagation.
2. Confirm both custom names become active in Sites.
3. Confirm HTTPS is valid on both names.
4. Keep the apex name as the canonical website address and redirect `www` to it.
5. Submit `https://alwadizhourconsultancy.com/sitemap.xml` in the search consoles.
