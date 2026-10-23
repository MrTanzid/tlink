export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  author: {
    name: string;
    role: string;
    avatar?: string;
  };
  readTime: string;
  category: "Engineering" | "Security" | "Growth & Privacy" | "Hardware & Print";
  tags: string[];
  content: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "why-http-307-temporary-redirects-matter-for-seo",
    title: "Why HTTP 307 Temporary Redirects Protect Search Engine Equity Better than 301 or 302",
    excerpt:
      "Most shorteners blindly issue HTTP 301 or 302 redirects. Here is why HTTP 307 is the only status code that preserves request methods, prevents aggressive browser caching bugs, and preserves canonical indexing equity.",
    publishedAt: "October 16, 2026",
    author: {
      name: "Marcus Vance",
      role: "Lead Infrastructure Architect",
    },
    readTime: "5 min read",
    category: "Engineering",
    tags: ["HTTP", "SEO", "Edge Architecture", "Web Standards"],
    content: `
### The Status Code Mistake Most Shorteners Make

When you shorten a link, the status code in the HTTP Location header decides everything. It tells Googlebot how to index your page. It tells Chrome whether to cache the redirect forever. And it tells API clients whether to preserve form data.

Most link shorteners still use HTTP 301 or HTTP 302. Both cause subtle, expensive bugs in production.

### The Problem with HTTP 301 Permanent Redirects

HTTP 301 tells the browser that the target address will never change again. Ever.

When Chrome or Safari sees a 301, it saves the redirect to local disk cache. The browser will never check your server again.

Here is what happens in real life:

1. You shorten \`tlink.bond/deal\` to point to \`store.com/promo\`.
2. A customer clicks on Monday. Their browser caches the 301 redirect locally.
3. On Friday your sale ends. You edit the link destination in your dashboard to \`store.com/archive\`.
4. The customer clicks the same link on Saturday.
5. The browser skips your server completely. It reads the cached 301 from disk and loads the expired sale.

You lost the customer. Even worse, your dashboard shows zero clicks for Saturday because the request never reached your edge node.

\`\`\`
Client Click -> Local Disk Cache (301 Hit) -> Old Expired Page
(Your server was never queried)
\`\`\`

### Why HTTP 302 Breaks Forms and Webhooks

RFC 1945 originally defined HTTP 302 as a temporary redirect. Web browsers, however, implemented it incorrectly.

When an old browser gets a 302 response to an HTTP POST request, it automatically converts the next request to a GET. It drops the request body completely.

If you route webhook events, checkout forms, or API payloads through a 302 redirect, the payload disappears.

RFC 7231 created HTTP 307 to fix this bug once and for all:

> "The 307 status code indicates that the target resource resides temporarily under a different URI and the user agent MUST NOT change the request method."

A POST stays a POST. Form data remains intact. Webhooks work reliably.

### How Google Handles HTTP 307 for SEO

Googlebot treats HTTP 307 redirects with precision:

1. **Passes Canonical Equity:** Googlebot recognizes that your short link is an intermediary. It does not index the short slug as the content authority. It passes PageRank directly to your destination website.
2. **Re-checks on Every Pass:** Because 307 means temporary, search engines re-crawl the short code on every pass. When you change your destination, Google updates its index without delay.
3. **Controlled Edge Cache:** We pair HTTP 307 with a short cache header (\`Cache-Control: private, max-age=60\`). Repeat visitors get fast redirects under 45ms, while destination edits go live worldwide in 60 seconds.

\`\`\`http
HTTP/1.1 307 Temporary Redirect
Location: https://example.com/target-destination
Cache-Control: private, no-transform, max-age=60
X-Edge-Routing: tlink-stateless-v2
\`\`\`

At TLink, every redirect runs through strict HTTP 307 handlers. Your links stay editable, your payloads stay intact, and your SEO ranking stays clean.
    `,
  },
  {
    slug: "mitigating-ssrf-attacks-in-open-redirection-engines",
    title: "Anatomy of an SSRF Attack: How Open Redirectors Expose Internal Subnets and How We Block Them",
    excerpt:
      "Allowing users to submit arbitrary destination URLs is dangerous if your server checks those URLs without network isolation. Here is how we block loopback probes and RFC 1918 exploitation.",
    publishedAt: "October 18, 2026",
    author: {
      name: "David Chen, CISSP",
      role: "Threat Intelligence Analyst",
    },
    readTime: "6 min read",
    category: "Security",
    tags: ["Cybersecurity", "SSRF", "AppSec", "Networking"],
    content: `
### What Is Server-Side Request Forgery?

URL shorteners are frequent targets for Server-Side Request Forgery (SSRF).

When a short link service checks page titles, generates link previews, or pings destinations for uptime, the backend server makes an outbound HTTP request to the user-supplied URL.

If the server does not inspect the destination IP before making that request, an attacker can use the shortener as a proxy to scan private internal networks, read cloud metadata, and query backend microservices.

### The Cloud Metadata Target: 169.254.169.254

On AWS, GCP, and DigitalOcean, virtual machines access instance configuration and temporary IAM credentials through a local metadata address:

\`\`\`
http://169.254.169.254/latest/meta-data/iam/security-credentials/
\`\`\`

If a user pastes that address into an unprotected shortener:

1. The worker makes an internal request to the link-local IP.
2. The cloud metadata API returns secret IAM access keys and security tokens.
3. The preview worker displays the returned secret keys right on the screen.

### Common Bypass Tricks Attackers Use

Naive filters look for simple strings like "localhost" or "127.0.0.1". Attackers bypass string checks easily:

* **Hexadecimal IPs:** \`http://0x7f000001\` (decodes directly to 127.0.0.1)
* **Dotted decimal integers:** \`http://2130706433\` (decodes to 127.0.0.1)
* **Octal notation:** \`http://0177.0.0.1\`
* **IPv6 loopback:** \`http://[::1]\` or \`http://[::ffff:127.0.0.1]\`
* **DNS Rebinding:** An attacker points a domain to a public IP for the first check, then flips the DNS record to 127.0.0.1 on the second check.

### How TLink Blocks SSRF at the Edge

To stop SSRF attacks before any network packet leaves our workers, TLink enforces a three-stage validation pipeline:

\`\`\`
User URL -> Protocol Check -> DNS Resolution -> CIDR Subnet Block -> Approved
                                                       |
                                                  Private IP -> Rejected (HTTP 400)
\`\`\`

#### 1. Strict Protocol Restrictions
We allow only \`http://\` and \`https://\` schemes. Dangerous protocols like \`file://\`, \`gopher://\`, \`ftp://\`, and \`ldap://\` are rejected immediately.

#### 2. Synchronous Pre-Flight DNS Resolution
Before connecting, our worker resolves the hostname to its underlying IPv4 and IPv6 addresses. We evaluate each address against private subnets:

* **Loopback:** \`127.0.0.0/8\`, \`::1\`
* **Link-Local and Cloud Metadata:** \`169.254.0.0/16\`, \`fe80::/10\`
* **Private RFC 1918 Subnets:** \`10.0.0.0/8\`, \`172.16.0.0/12\`, \`192.168.0.0/16\`
* **Carrier-Grade NAT:** \`100.64.0.0/10\`

If the resolved IP matches any private range, the server terminates the request with an HTTP 400 error.

#### 3. IP Pinning to Stop DNS Rebinding
When automated health workers ping a target, they connect directly to the verified public IP rather than re-querying the hostname. This eliminates time-of-check to time-of-use (TOCTOU) DNS rebinding bugs.

Security is built directly into every layer of TLink.
    `,
  },
  {
    slug: "zero-cookie-telemetry-architecture",
    title: "Zero-Cookie Telemetry: Tracking Campaign Clicks Without Invading Visitor Privacy",
    excerpt:
      "You do not need persistent tracking cookies or canvas fingerprinting to measure marketing campaigns. Here is how we extract clean geographic, device, and referrer insights purely from stateless HTTP headers.",
    publishedAt: "October 20, 2026",
    author: {
      name: "Maya Lin",
      role: "Digital Campaign Producer",
    },
    readTime: "4 min read",
    category: "Growth & Privacy",
    tags: ["Privacy", "GDPR", "Analytics", "Web Performance"],
    content: `
### Why Cookie Banners Hurt Your Conversion Rates

You click a link. Before you can read anything, a full-screen consent popup blocks your view, asking you to accept dozens of advertising cookies.

Most people leave immediately. Research shows cookie banners cause 15% to 30% of visitors to bounce before reading a single sentence.

These popups exist because legacy tracking tools plant persistent identifiers on visitor devices. Under EU GDPR, UK PECR, and California CCPA regulations, storing tracking cookies requires explicit opt-in consent.

### How TLink Measures Clicks Without Cookies

TLink was built around a simple rule: never store or require cookies to measure clicks.

Instead of tracking people, we record events. When someone clicks a link, their browser sends standard HTTP headers during the redirect:

\`\`\`http
GET /launch HTTP/2
Host: tlink.bond
User-Agent: Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15
Referer: https://t.co/
CF-IPCountry: US
\`\`\`

From these standard headers, our edge server parses:

* **Country Code:** Extracted directly from CDN edge headers (\`CF-IPCountry\` or \`X-Vercel-IP-Country\`).
* **Device Category:** Identified as Desktop, Mobile, or Tablet using standard User-Agent strings.
* **Browser and Operating System:** Identified without intrusive hardware canvas tests.
* **Referral Source:** Extracted from the HTTP Referer header to credit Twitter, LinkedIn, or newsletters.
* **Bot Filtering:** Search crawlers and social preview bots (Slack, Discord, Twitterbot) are filtered into a separate bucket so your human click counts remain accurate.

### What We Deliberately Discard

To protect visitor privacy completely:

1. **No Full IP Storage:** We do not save raw IP addresses in our analytics database.
2. **No Cross-Site Tracking:** We do not track what visitors do after they reach your website.
3. **No Fingerprinting:** We do not run JavaScript audio, canvas, or font tests.

\`\`\`
Incoming Request -> Parse Stateless Headers -> Record Event -> Discard Ephemeral IP
\`\`\`

### Clean Data Without the Compliance Headaches

Because TLink short links place zero tracking cookies on your visitors, you never need a consent banner on your redirect path.

You get the campaign metrics you need to evaluate ad spend while respecting your audience's privacy.
    `,
  },
  {
    slug: "why-vector-svg-qr-codes-matter-for-physical-packaging",
    title: "Why Raster QR Codes Fail in Print: The Physics of High-DPI Vector SVG and Error Correction",
    excerpt:
      "Printing low-resolution PNG QR codes on packaging or flyers creates blurry edges and scanning timeouts. Here is why lossless vector SVG and Reed-Solomon error correction matter for physical marketing.",
    publishedAt: "October 22, 2026",
    author: {
      name: "Sarah Jenkins",
      role: "E-Commerce Strategy Lead",
    },
    readTime: "5 min read",
    category: "Hardware & Print",
    tags: ["QR Codes", "Vector Graphics", "Print Design", "Packaging"],
    content: `
### The Blurry Print Problem

Every marketing team has seen it happen: a print run of 5,000 product boxes, flyers, or event banners arrives from the printer, and smartphone cameras fail to scan the printed QR code.

The cause is almost always the file format: exporting a low-resolution PNG screenshot and enlarging it in design software.

### Raster PNG vs. Vector SVG Under a Magnifier

Raster images consist of a fixed pixel grid. When an image made at 72 DPI on a screen is printed on offset presses at 300 to 1,200 DPI, the printer stretches the pixels:

* **Raster PNG Enlarged:** The sharp black module squares blur. Gray anti-aliasing halos appear around the edges.
* **Camera Sensors:** Smartphone camera algorithms look for sharp light-to-dark contrast edges to locate the finder patterns. Blurry edges cause focus hunting and scan failures.
* **Vector SVG Scaled to Any Size:** Scalable Vector Graphics (SVG) are mathematical XML coordinate paths. Whether printed on a tiny 1-inch product label or a 40-foot outdoor billboard, SVG paths render razor-sharp.

\`\`\`xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 33 33" shape-rendering="crispEdges">
  <path fill="#08090C" d="M0 0h7v7H0z..."/>
</svg>
\`\`\`

### Choosing the Right Error Correction Level

QR codes use Reed-Solomon error correction mathematics. This allows cameras to read the data even if part of the code is smudged, scratched, or folded:

* **Level L (7% recovery):** Best for clean screen-to-screen display.
* **Level M (15% recovery):** Good for standard desktop sites and office flyers.
* **Level Q (25% recovery):** Recommended for packaging, outdoor signs, and restaurant table tents.
* **Level H (30% recovery):** Best for industrial equipment and codes with a centered logo icon.

For physical packaging that might get finger smudges or moisture, Level Q (25%) or Level H (30%) is the standard choice.

### The Quiet Zone Rule

Another frequent cause of print scan failures is ignoring the Quiet Zone (the blank margin around the code).

The ISO/IEC 18004 standard requires a blank margin equal to 4 times the width of a single module square on all four sides. If graphics or text touch the outer squares, phone cameras cannot calibrate the code boundaries.

### What TLink Provides for Free

While other platforms charge $35 per month just to download an unwatermarked SVG code, TLink includes:

* Lossless vector SVG export with \`shape-rendering="crispEdges"\`.
* High-DPI raster PNG up to 2000x2000 pixels.
* Configurable Reed-Solomon error correction levels (L, M, Q, H).
* An interactive phone viewfinder simulator to test scannability before sending artwork to print.

Print clean. Scan on the first try.
    `,
  },
];
