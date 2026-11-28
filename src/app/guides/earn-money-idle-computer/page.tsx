import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbJsonLd, FaqJsonLd } from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Earn Money With an Idle Computer (2026 Guide)",
  description:
    "How to earn from spare PC or phone capacity without screen recording. Compare idle-compute apps, what “idle time” really means, and how SparkHire credits MMT when you press Start.",
  alternates: { canonical: "/guides/earn-money-idle-computer/" },
  openGraph: {
    title: "Earn money with an idle computer — SparkHire guide",
    description:
      "A practical guide to getting paid for unused PC and phone capacity — with Start/Stop control and no screen recording.",
    url: `${SITE_URL}/guides/earn-money-idle-computer/`,
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "SparkHire — get paid for machine idle time",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Earn money with an idle computer — SparkHire",
    description:
      "Get paid for unused PC and phone capacity. Press Start when idle, Stop anytime — earn MMT with SparkHire.",
    images: ["/og.jpg"],
  },
};

const faqs = [
  {
    q: "Can I really get paid for an idle computer?",
    a: "Yes — several apps pay for spare bandwidth, CPU, or GPU when you allow it. SparkHire focuses on intentional idle-time sessions you start and stop yourself, with credit shown as MMT on the device.",
  },
  {
    q: "Is idle-PC earning the same as Loggy3?",
    a: "No. Loggy3 pays for screen recording used to train AI. SparkHire does not ask you to record your screen — it credits spare machine capacity during sessions you start.",
  },
  {
    q: "Will earning from idle time slow my PC?",
    a: "Any background workload uses some resources. SparkHire is built to stay quiet, and you can press Stop anytime you need the machine fully free.",
  },
  {
    q: "Do I need a powerful gaming PC?",
    a: "Stronger hardware can contribute more capacity, but SparkHire is designed for everyday Windows PCs and Android phones you already own. You decide when a session runs.",
  },
];

export default function EarnIdleGuidePage() {
  return (
    <section className="shell py-16 sm:py-20">
      <BreadcrumbJsonLd
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Earn with idle computer", path: "/guides/earn-money-idle-computer/" },
        ]}
      />
      <FaqJsonLd items={faqs} />

      <p className="text-sm font-semibold uppercase tracking-[0.08em] text-[var(--muted)]">
        Guide
      </p>
      <h1 className="display mt-3 text-[clamp(2.4rem,6vw,3.8rem)]">
        Earn money with an idle computer
      </h1>
      <p className="measure muted mt-5 text-[1.12rem] leading-relaxed">
        Your PC and phone often sit unused between tasks. Idle-earning apps try to turn that spare
        capacity into credit — if you stay in control of when they run.
      </p>

      <div className="mt-12 max-w-3xl space-y-10 text-[1.02rem] leading-relaxed">
        <div>
          <h2 className="text-xl font-semibold tracking-[-0.02em]">
            What “idle computer earnings” usually means
          </h2>
          <p className="muted mt-3">
            Most products in this space pay for one of three things: unused internet bandwidth,
            spare CPU/GPU compute, or (in some cases) screen recordings of how people use apps.
            Those models are not interchangeable — and the privacy tradeoffs are different.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold tracking-[-0.02em]">
            How SparkHire approaches idle time
          </h2>
          <p className="muted mt-3">
            SparkHire credits <strong className="text-[var(--ink)]">MMT</strong> for machine idle
            capacity during sessions you start. You download Setup.exe for Windows or the Android
            APK, finish a short local setup, then press Start only when you want to contribute.
            Closing the Windows window keeps the app in the tray; Quit ends it completely.
          </p>
          <ul className="muted mt-4 list-disc space-y-2 pl-5">
            <li>No screen recording product model</li>
            <li>Start / Stop always yours</li>
            <li>Phone and PC both speak MMT</li>
            <li>Local account and backups stay on that device</li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-semibold tracking-[-0.02em]">
            Practical steps to start earning from spare capacity
          </h2>
          <ol className="muted mt-3 list-decimal space-y-3 pl-5">
            <li>
              <Link href="/download/" className="underline underline-offset-2">
                Download SparkHire
              </Link>{" "}
              for your device.
            </li>
            <li>Accept terms, create a local username/password, and pick a backup folder (PC).</li>
            <li>Press Start when the machine would otherwise sit idle.</li>
            <li>Press Stop when you need full performance back.</li>
            <li>Optionally save a personal XMR address under Wallet for later withdrawals.</li>
          </ol>
        </div>

        <div>
          <h2 className="text-xl font-semibold tracking-[-0.02em]">
            Tips before you leave a PC earning overnight
          </h2>
          <ul className="muted mt-3 list-disc space-y-2 pl-5">
            <li>Use a machine you own or have permission to run compute on</li>
            <li>Watch temperature and power use on laptops</li>
            <li>Keep Windows and GPU drivers updated if you share heavy capacity</li>
            <li>Export a SparkHire backup after your first successful session</li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-semibold tracking-[-0.02em]">FAQ</h2>
          <div className="mt-4 divide-y divide-[var(--line)]">
            {faqs.map((item) => (
              <article key={item.q} className="py-5">
                <h3 className="text-[1.05rem] font-semibold tracking-[-0.02em]">{item.q}</h3>
                <p className="muted mt-2 leading-relaxed">{item.a}</p>
              </article>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-14 flex flex-wrap gap-3">
        <Link href="/download/" className="btn btn-primary">
          Download SparkHire
        </Link>
        <Link href="/about/" className="btn btn-ghost">
          About SparkHire
        </Link>
      </div>
    </section>
  );
}
