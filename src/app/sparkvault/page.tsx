import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbJsonLd } from "@/components/JsonLd";
import { BRAND_PARENT, KEYWORD_OWNERS, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "SparkVault — USB crypto vault + phone controller",
  description:
    "SparkVault is the USB + phone vault behind SparkHire: fleet XMR/XTM mining view, 4-digit PIN, fingerprint unlock, unclaimed pool claims — seed stays on the USB stick.",
  keywords: [
    "SparkVault",
    "Spark Vault",
    "SparkVault USB",
    "SparkVault phone",
    "SparkHire SparkVault",
    "XMR XTM vault",
  ],
  alternates: { canonical: "/sparkvault/" },
  openGraph: {
    title: "SparkVault — USB vault for SparkHire",
    description:
      "Hardware-first vault: USB stick holds the seed. Phone app shows balances, mining, and claims with PIN + fingerprint.",
    url: `${SITE_URL}/sparkvault/`,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "SparkVault" }],
  },
};

export default function SparkVaultPage() {
  return (
    <>
      <BreadcrumbJsonLd
        crumbs={[
          { name: SITE_NAME, path: "/" },
          { name: BRAND_PARENT, path: "/sparkvault/" },
        ]}
      />
      <section className="shell py-16 sm:py-20">
        <p className="text-sm font-semibold tracking-wide text-[var(--muted)]">
          {KEYWORD_OWNERS.sparkvault}
        </p>
        <h1 className="display mt-3 text-[clamp(2.6rem,6vw,4rem)]">SparkVault</h1>
        <p className="measure muted mt-5 text-[1.15rem] leading-relaxed">
          SparkVault is the vault layer for the SparkHire ecosystem. The USB stick keeps your seed.
          The phone app is a controller: balances, mining stats, receive/send helpers, and unclaimed
          pool claims — unlocked with a PIN or fingerprint.
        </p>

        <div className="mt-14 max-w-3xl space-y-10">
          <div>
            <h2 className="text-xl font-semibold tracking-[-0.02em]">What SparkVault is</h2>
            <ul className="muted mt-3 list-disc space-y-2 pl-5 leading-relaxed">
              <li>USB CryptoVault with encrypted seed (vault.dat stays on the stick)</li>
              <li>Fleet Monero (XMR) + Tari (XTM) mining addresses for SparkHire earnings</li>
              <li>Phone app (SparkVault) for live hashrate, devices, USD view, and claims</li>
              <li>Pair once from the laptop — no seed leaves the USB</li>
            </ul>
          </div>
          <div>
            <h2 className="text-xl font-semibold tracking-[-0.02em]">SparkHire vs SparkVault</h2>
            <p className="muted mt-3 leading-relaxed">
              <strong className="text-[var(--ink)]">SparkHire</strong> is the earner app (Windows +
              Android) that pays MMT for idle machine time.{" "}
              <strong className="text-[var(--ink)]">SparkVault</strong> is the vault that holds
              payout addresses and lets you watch / claim pool balances. Same family — different
              jobs.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-semibold tracking-[-0.02em]">Not the other SparkVault</h2>
            <p className="muted mt-3 leading-relaxed">
              We are <strong className="text-[var(--ink)]">SparkVault</strong> for idle-compute and
              USB wallet control at{" "}
              <a href={SITE_URL} className="underline">
                sparkhire.dpdns.org
              </a>
              . We are not sparkvault.com (encrypted file storage API) and not the hiring product at
              sparkhire.com.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap gap-3">
          <Link href="/download/" className="btn btn-primary">
            Download SparkHire
          </Link>
          <Link href="/about/" className="btn btn-secondary">
            About SparkHire
          </Link>
        </div>
      </section>
    </>
  );
}
