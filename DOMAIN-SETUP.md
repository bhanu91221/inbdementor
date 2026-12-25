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
   | A | www | 185.199.108.153 |
   | A | www | 185.199.109.153 |
   | A | www | 185.199.110.153 |
   | A | www | 185.199.111.153 |

   The four AAAA records are optional.

   GitHub's own guide suggests a CNAME for `www` that points to `<user>.github.io`. We use A records so that no GitHub username shows in the DNS. If there is a `www` CNAME, delete it first, because a CNAME cannot sit beside other records with the same name.

IONOS may warn that the domain will no longer be connected to its web hosting. That is what we want.

## 3. GitHub: turn on HTTPS

IONOS says changes can take up to 1 hour. GitHub says up to 24 hours.

1. Go back to **Settings**, then **Pages**. Wait until the DNS check passes.
2. Tick **Enforce HTTPS**. This box can also take up to 24 hours to become available.

## 4. GitHub: verify the domain (optional)

This stops anyone else from using the domain on GitHub Pages. The record's name contains the GitHub username of the owner, and anyone can look it up in the DNS.

1. Click your profile picture, then **Settings**, then **Pages**, then **Add a domain**.
2. Enter `inbdementor.com`. GitHub shows a TXT record.
3. Add it in IONOS as a **TXT** record. Copy the host name and the value from GitHub.
4. Return to GitHub and click **Verify**. Leave the TXT record in place.

## 5. Free SSL, and forwarding the other three domains

You don't need to buy SSL from IONOS, and all four domains can stay registered there.

| Domain | Where the free SSL comes from | What you change |
|---|---|---|
| inbdementor.com | GitHub Pages, in step 3 above | Nothing more. Cloudflare is not needed. |
| inbdementor.ca, .icu, .info | Cloudflare, Free plan | The nameservers, as below |

The other three need Cloudflare because GitHub gives a certificate only to the main domain. Without one, `https://inbdementor.ca` would show a browser warning.

You stay the owner at IONOS and renew there. Only the DNS moves to Cloudflare.

### Add the domain to Cloudflare

Do all of this for `inbdementor.ca`, then again for `.icu` and `.info`.

1. Make a free account at [dash.cloudflare.com](https://dash.cloudflare.com).
2. Go to **Domains** and select **Onboard a domain**. Type the domain, select **Continue** and choose the **Free** plan.
3. Cloudflare lists the DNS records it found. Delete the A and AAAA records for `@` and `www`. They point to IONOS web hosting.
4. Add these two records. `192.0.2.1` is a placeholder address that Cloudflare tells you to use for a domain that only forwards.

   | Type | Name | IPv4 address | Proxy status |
   |---|---|---|---|
   | A | @ | 192.0.2.1 | Proxied (orange cloud) |
   | A | www | 192.0.2.1 | Proxied (orange cloud) |

5. If you use email at this domain, keep the MX, TXT and other CNAME records, and set the CNAME records to **DNS only**. If you don't, they do no harm.
6. Cloudflare shows two nameservers. Keep that page open.

### Change the nameservers at IONOS

1. In IONOS, open **Domains & SSL**.
2. Next to the domain, open the menu under **Actions** and choose **Name Server**.
3. Choose **Use Custom Name Servers**. Paste the two Cloudflare names into **Name Server 1** and **Name Server 2**. Click **Save**.

IONOS says this can take up to 48 hours. Cloudflare emails you when the domain is active. The free certificate then arrives by itself, usually between 15 minutes and 24 hours later.

DNSSEC was off on all four domains on December 25, 2026. If you turned it on after that, turn it off before you change the nameservers.

### Forward it to the main site

1. In Cloudflare, open the domain, then **Rules**, then **Overview**.
2. Select **Create rule**, then **Redirect Rule**. Name it `Forward to main site`.
3. Under **When incoming requests match**, choose **All incoming requests**.
4. Set the target URL to `https://inbdementor.com` and the status code to **301**.
5. Select **Deploy**.

Test it by opening `https://inbdementor.ca` and `https://www.inbdementor.ca`.

### If you want inbdementor.com on Cloudflare too

This is optional. The site gets its SSL from GitHub either way.

1. Add the domain to Cloudflare as above, but use the GitHub records from step 2 in place of the two placeholder records.
2. Set all of them to **DNS only** (gray cloud). If they are proxied, GitHub cannot check the domain and may fail to issue its certificate.
3. Make sure that Cloudflare also has these email records before you change the nameservers. Set every CNAME to **DNS only**.

   | Type | Name | Value |
   |---|---|---|
   | MX | @ | mx00.ionos.com, priority 10 |
   | MX | @ | mx01.ionos.com, priority 10 |
   | TXT | @ | v=spf1 include:_spf-us.ionos.com ~all |
   | CNAME | s1-ionos._domainkey | s1.dkim.ionos.com |
   | CNAME | s2-ionos._domainkey | s2.dkim.ionos.com |
   | CNAME | _dmarc | dmarc.ionos.com |
   | CNAME | autodiscover | adsredir.ionos.info |

4. If you added GitHub's TXT record in step 4, copy that too.

## Sources

- [GitHub: managing a custom domain](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
- [GitHub: verifying a custom domain](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages)
- [IONOS: A and AAAA records](https://www.ionos.com/help/domains/configuring-your-ip-address/changing-a-domains-ipv4/ipv6-address-a/aaaa-record/)
- [IONOS: CNAME records](https://www.ionos.com/help/domains/configuring-cname-records-for-subdomains/configuring-a-cname-record-for-a-subdomain/)
- [IONOS: using your own name servers](https://www.ionos.com/help/domains/using-your-own-name-servers/using-your-own-name-servers-for-a-domain/)
- [Cloudflare: adding a domain](https://developers.cloudflare.com/dns/zone-setups/full-setup/setup/)
- [Cloudflare: free Universal SSL](https://developers.cloudflare.com/ssl/edge-certificates/universal-ssl/enable-universal-ssl/)
- [Cloudflare: redirecting one domain to another](https://developers.cloudflare.com/fundamentals/manage-domains/redirect-domain/)
- [Cloudflare: creating a redirect rule](https://developers.cloudflare.com/rules/url-forwarding/single-redirects/create-dashboard/)
