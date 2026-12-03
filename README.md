# Rovshen Paltayev's portfolio

[Visit the website](https://rpaltayev.github.io/portfolio/).

This is a static HTML, CSS, and JavaScript website hosted with GitHub Pages.
GitHub Pages publishes the root directory of the `master` branch; no local build
or package installation is required.

## Connecting a new domain

1. Register the domain and enable automatic renewal.
2. In your personal GitHub **Settings > Pages**, add and verify the domain using
   the DNS TXT record GitHub provides. Keep that TXT record after verification.
3. In this repository's **Settings > Pages**, save the domain under **Custom
   domain**. GitHub creates the root `CNAME` file for branch-based publishing.
4. At your DNS provider, add these records (replace conflicting parking or
   forwarding records for `@` and `www`; preserve unrelated email records):

   | Type | Name | Value |
   | --- | --- | --- |
   | A | @ | 185.199.108.153 |
   | A | @ | 185.199.109.153 |
   | A | @ | 185.199.110.153 |
   | A | @ | 185.199.111.153 |
   | CNAME | www | rpaltayev.github.io |

5. After GitHub's DNS check and certificate provisioning finish, enable
   **Enforce HTTPS** and check both the apex domain and `www`.

The `www` CNAME target is the GitHub account hostname, without `/portfolio/`.
The site's relative links work at both the default project URL and a custom
domain. Update the website link above when the new domain is live.

See GitHub's [custom domain setup guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
and [domain verification guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages).
