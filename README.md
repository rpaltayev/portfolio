# Rovshen Paltayev's portfolio

[Visit the website](https://paltayev.dev/).

This is a static HTML, CSS, and JavaScript website hosted with GitHub Pages.
GitHub Pages publishes the root directory of the `master` branch; no local build
or package installation is required.

The custom domain is `paltayev.dev`, registered with Cloudflare. Cloudflare
manages DNS; GitHub Pages hosts the website.

## Domain configuration

1. Keep automatic renewal enabled for `paltayev.dev` in Cloudflare.
2. In your personal GitHub **Settings > Pages**, add and verify `paltayev.dev`
   using the DNS TXT record GitHub provides. In Cloudflare, its name is
   `_github-pages-challenge-rpaltayev`; use GitHub's generated value and keep
   that TXT record after verification.
3. In this repository's **Settings > Pages**, save `paltayev.dev` under **Custom
   domain**. GitHub creates the root `CNAME` file for branch-based publishing.
4. In Cloudflare DNS, use these records with proxy status **DNS only** (gray
   cloud). Replace conflicting parking or forwarding records for `@` and `www`;
   preserve the verification TXT record and unrelated email records:

   | Type | Name | Value | Proxy status |
   | --- | --- | --- | --- |
   | A | @ | 185.199.108.153 | DNS only |
   | A | @ | 185.199.109.153 | DNS only |
   | A | @ | 185.199.110.153 | DNS only |
   | A | @ | 185.199.111.153 | DNS only |
   | CNAME | www | rpaltayev.github.io | DNS only |

5. After GitHub's DNS check and certificate provisioning finish, enable
   **Enforce HTTPS** and check both the apex domain and `www`.

The `www` CNAME target is the GitHub account hostname, without `/portfolio/`.
The site's relative links work at both the default project URL and a custom
domain. Check both `https://paltayev.dev/` and `https://www.paltayev.dev/` after
any DNS changes.

See GitHub's [custom domain setup guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
and [domain verification guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages).
