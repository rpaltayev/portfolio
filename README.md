# Rovshen Paltayev's portfolio

[Visit the website](https://paltayev.dev/).

This is a static HTML, CSS, and JavaScript website hosted with GitHub Pages.
GitHub Pages publishes the root directory of the `master` branch; no local build
or package installation is required.

## Local preview and content

Run `python -m http.server 4173 --bind 127.0.0.1` from this directory, then open
`http://127.0.0.1:4173/`. The landing, selected projects, experience, and contact
sections are all in `index.html`. The light home screen and dark work view are
separate panels: `js/navigation.js` expands the selected-work button into the
work view, which owns its scrolling. Browser Back/Forward, section links,
keyboard focus, and reduced-motion preferences are supported. Without JavaScript,
all content remains readable in normal document flow.
`portfolio.html` redirects older links to the matching section. Shared styles and the
self-hosted Nunito font are configured in `css/site.css`.

The landing canvas keeps the original colorful pointer trail, caps particles,
stops rendering when idle, and honors reduced-motion preferences. Finger and pen
dragging draw the same trail on the landing background. Touch scrolling remains
available when the landing content needs extra height, and pinch zoom is retained.
The work view
uses the original project screenshots with native dialogs for complete views.
Font and icon license notices live alongside the assets.

The public résumé at `assets/my-resume.pdf` excludes a phone number. Its editable
content and reproducible PDF generator are in [`resume/`](resume/README.md).
Keep any private application copy outside this repository.

Pushing to `master` publishes the site through GitHub Pages. Review local design
and résumé changes before pushing.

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
