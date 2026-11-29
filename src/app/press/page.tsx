import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbJsonLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_SHARE_DESCRIPTION, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Press kit & free listing links",
  description:
    "Official SparkHire / SparkVault one-liners, logos, and free directory links so people can find us when they search our names.",
  alternates: { canonical: "/press/" },
  openGraph: {
    url: `${SITE_URL}/press/`,
    title: "Press kit & free listing links",
    description:
      "Official SparkHire / SparkVault one-liners, logos, sitemap, and free directory links.",
  },
};

const freeListings = [
  {
    name: "Google Search Console",
    why: "Submit sitemap so Google indexes SparkHire + SparkVault pages",
    url: "https://search.google.com/search-console",
  },
  {
    name: "Bing Webmaster Tools",
    why: "IndexNow + sitemap for Bing/Yahoo/DuckDuckGo",
    url: "https://www.bing.com/webmasters",
  },
  {
    name: "Product Hunt",
    why: "Free product launch — “SparkHire idle PC earnings”",
    url: "https://www.producthunt.com/posts/new",
  },
  {
    name: "AlternativeTo",
    why: "List as alternative to idle-PC / bandwidth sharing apps",
    url: "https://alternativeto.net/account/signin/?returnurl=/draft/",
  },
  {
    name: "SaaSHub",
    why: "Free SaaS directory listing with brand keywords",
    url: "https://www.saashub.com/submit",
  },
  {
    name: "BetaList",
    why: "Startup discovery (free waitlist style exposure)",
    url: "https://betalist.com/submit",
  },
  {
    name: "Indie Hackers",
    why: "Product page + launch post (organic, free)",
    url: "https://www.indiehackers.com/products/new",
  },
  {
    name: "Dev.to",
    why: "Free article: “How SparkHire pays MMT for idle PCs” with link",
    url: "https://dev.to/new",
  },
  {
    name: "Hashnode",
    why: "Same — long-form SEO post with canonical to our guide",
    url: "https://hashnode.com/draft",
  },
  {
    name: "Reddit (organic)",
    why: "r/selfhosted, r/sideproject, r/androidapps — value posts, not spam",
    url: "https://www.reddit.com/",
  },
  {
    name: "X / Twitter",
    why: "Pin sparkhire.dpdns.org + weekly idle-earnings tips",
    url: "https://twitter.com/compose/tweet",
  },
  {
    name: "Telegram / Discord crypto servers",
    why: "Share download + SparkVault phone vault (follow each server’s rules)",
    url: "https://t.me/",
  },
];

export default function PressPage() {
  return (
    <>
      <BreadcrumbJsonLd
        crumbs={[
          { name: SITE_NAME, path: "/" },
          { name: "Press", path: "/press/" },
        ]}
      />
      <section className="shell py-16 sm:py-20">
        <h1 className="display text-[clamp(2.6rem,6vw,4rem)]">Press & free listings</h1>
        <p className="measure muted mt-5 text-[1.15rem] leading-relaxed">
          Copy these lines when you list SparkHire or SparkVault. They help search engines and
          directories know we are <strong className="text-[var(--ink)]">SparkHire by SparkVault</strong>{" "}
          (idle compute + USB vault) — not the hiring site or the encrypted-storage SaaS.
        </p>

        <div className="mt-12 max-w-3xl space-y-8">
          <div className="rounded-2xl border border-[var(--line)] bg-white p-6">
            <h2 className="text-lg font-semibold">One-liner</h2>
            <p className="muted mt-3 leading-relaxed">{SITE_SHARE_DESCRIPTION}</p>
          </div>
          <div className="rounded-2xl border border-[var(--line)] bg-white p-6">
            <h2 className="text-lg font-semibold">Canonical URLs</h2>
            <ul className="muted mt-3 space-y-2 text-sm leading-relaxed">
              <li>
                Home:{" "}
                <a className="underline" href={SITE_URL}>
                  {SITE_URL}
                </a>
              </li>
              <li>
                Download:{" "}
                <a className="underline" href={`${SITE_URL}/download/`}>
                  {SITE_URL}/download/
                </a>
              </li>
              <li>
                SparkVault:{" "}
                <a className="underline" href={`${SITE_URL}/sparkvault/`}>
                  {SITE_URL}/sparkvault/
                </a>
              </li>
              <li>
                Sitemap:{" "}
                <a className="underline" href={`${SITE_URL}/sitemap.xml`}>
                  {SITE_URL}/sitemap.xml
                </a>
              </li>
              <li>
                robots.txt:{" "}
                <a className="underline" href={`${SITE_URL}/robots.txt`}>
                  {SITE_URL}/robots.txt
                </a>
              </li>
              <li>
                llms.txt:{" "}
                <a className="underline" href={`${SITE_URL}/llms.txt`}>
                  {SITE_URL}/llms.txt
                </a>
              </li>
              <li>
                llms-full.txt:{" "}
                <a className="underline" href={`${SITE_URL}/llms-full.txt`}>
                  {SITE_URL}/llms-full.txt
                </a>
              </li>
              <li>
                Logo:{" "}
                <a className="underline" href={`${SITE_URL}/brand-logo.png`}>
                  {SITE_URL}/brand-logo.png
                </a>
              </li>
              <li>
                OG image:{" "}
                <a className="underline" href={`${SITE_URL}/og.jpg`}>
                  {SITE_URL}/og.jpg
                </a>
              </li>
            </ul>
          </div>
        </div>

        <h2 className="display mt-16 text-[clamp(1.8rem,4vw,2.4rem)]">Free places to list us</h2>
        <p className="measure muted mt-3">
          No paid ads required. Submit once, keep the same brand wording, and link back here.
        </p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {freeListings.map((item) => (
            <li
              key={item.name}
              className="rounded-2xl border border-[var(--line)] bg-white p-5"
            >
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[var(--ink)] no-underline hover:underline"
              >
                {item.name}
              </a>
              <p className="muted mt-2 text-sm leading-relaxed">{item.why}</p>
            </li>
          ))}
        </ul>

        <p className="muted mt-12 text-sm">
          Also publish a short post on Dev.to / Hashnode that links to{" "}
          <Link href="/guides/earn-money-idle-computer/" className="underline">
            the idle PC guide
          </Link>{" "}
          — that builds backlinks Google can trust.
        </p>
      </section>
    </>
  );
}
