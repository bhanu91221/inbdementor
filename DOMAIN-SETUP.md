# Connect inbdementor.com to this site

`inbdementor.com` is the main address. The other three domains forward to it, because a GitHub Pages site can have only one custom domain.

Do the GitHub step first. GitHub recommends this order so that nobody else can claim the domain in between.

## 1. GitHub: turn on Pages

1. Open the repository on GitHub, then **Settings**, then **Pages**.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Set **Branch** to `main` and the folder to `/ (root)`. Click **Save**.
4. Under **Custom domain**, type `inbdementor.com` and click **Save**.

GitHub will say the DNS check failed. That is expected until step 2 is done.

## 2. IONOS: change the DNS records for inbdementor.com

1. Log in to IONOS and open **Domains & SSL**.
2. Next to `inbdementor.com`, click the three dots under **Actions**, then **DNS**.
3. **Delete these four records.** They point to IONOS web hosting (values seen on December 25, 2026).

   | Type | Host name | Value |
   |---|---|---|
   | A | @ | 74.208.236.127 |
   | A | www | 74.208.236.127 |
   | AAAA | @ | 2607:f1c0:100f:f000::200 |
   | AAAA | www | 2607:f1c0:100f:f000::200 |

4. **Keep the MX and TXT records.** Email on this domain needs them.
5. Click **Add record** and add each of these. Type only what is shown under Host name.

   | Type | Host name | Points to |
   |---|---|---|
   | A | @ | 185.199.108.153 |
   | A | @ | 185.199.109.153 |
   | A | @ | 185.199.110.153 |
   | A | @ | 185.199.111.153 |
   | AAAA | @ | 2606:50c0:8000::153 |
   | AAAA | @ | 2606:50c0:8001::153 |
   | AAAA | @ | 2606:50c0:8002::153 |
   | AAAA | @ | 2606:50c0:8003::153 |
   | CNAME | www | bhanu91221.github.io |

   The CNAME value has no `https://` and no repository name.

IONOS may warn that the domain will no longer be connected to its web hosting. That is what we want.

## 3. GitHub: turn on HTTPS

IONOS says changes can take up to 1 hour. GitHub says up to 24 hours.

1. Go back to **Settings**, then **Pages**. Wait until the DNS check passes.
2. Tick **Enforce HTTPS**. This box can also take up to 24 hours to become available.

## 4. GitHub: verify the domain (recommended)

This stops anyone else from using the domain on GitHub Pages.

1. Click your profile picture, then **Settings**, then **Pages**, then **Add a domain**.
2. Enter `inbdementor.com`. GitHub shows a TXT record.
3. Add it in IONOS as a **TXT** record. The host name is `_github-pages-challenge-bhanu91221`. Copy the value from GitHub.
4. Return to GitHub and click **Verify**. Leave the TXT record in place.

## 5. IONOS: forward the other three domains

Do this for `inbdementor.ca`, `inbdementor.icu` and `inbdementor.info`.

1. In **Domains & SSL**, click the domain, then **Adjust Destination**. If it is connected to web hosting, disconnect that first.
2. Choose **Domain Forwarding**, then **Arbitrary URL**, and enter `https://inbdementor.com`.
3. Choose **HTTP Redirect**, not Frame Redirect.
4. Turn on forwarding for the `www` subdomain and click **Save**.

If someone types `https://` before one of these three, they may see a browser warning unless that domain has its own certificate in IONOS. This does not affect inbdementor.com.

## Sources

- [GitHub: managing a custom domain](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
- [GitHub: verifying a custom domain](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages)
- [IONOS: A and AAAA records](https://www.ionos.com/help/domains/configuring-your-ip-address/changing-a-domains-ipv4/ipv6-address-a/aaaa-record/)
- [IONOS: CNAME records](https://www.ionos.com/help/domains/configuring-cname-records-for-subdomains/configuring-a-cname-record-for-a-subdomain/)
- [IONOS: forwarding a domain](https://www.ionos.com/help/domains/forwarding-a-domain/forwarding-a-domain-to-a-different-domain/)
