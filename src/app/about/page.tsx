import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "About SparkHire by SparkVault",
  description:
    "What SparkHire and SparkVault are: earn MMT for idle PC/phone time, USB vault for payouts — not the hiring site sparkhire.com.",
  keywords: [
    "what is SparkHire",
    "SparkHire SparkVault",
    "Spark Hire idle computer",
    "SparkVault USB",
  ],
  alternates: { canonical: "/about/" },
  openGraph: {
    url: `${SITE_URL}/about/`,
    title: "About SparkHire by SparkVault",
    description:
      "Earn MMT for idle PC/phone time with SparkHire — USB vault by SparkVault. Not the hiring site sparkhire.com.",
  },
};

export default function AboutPage() {
  return (
    <section className="shell py-16 sm:py-20">
      <h1 className="display text-[clamp(2.6rem,6vw,4rem)]">About SparkHire</h1>
      <p className="measure muted mt-5 text-[1.15rem] leading-relaxed">
        SparkHire by SparkVault is a simple idea done carefully: if your computer or phone has free
        time, you should be able to earn from it — without losing control of the device. Search for{" "}
        <strong className="text-[var(--ink)]">SparkHire</strong>,{" "}
        <strong className="text-[var(--ink)]">SparkVault</strong>, or{" "}
        <strong className="text-[var(--ink)]">sparkhire.dpdns.org</strong> to find this product —
        not the unrelated hiring or storage brands that share similar names.
      </p>

      <div className="mt-14 max-w-3xl space-y-10">
        <div>
          <h2 className="text-xl font-semibold tracking-[-0.02em]">What we do</h2>
          <p className="muted mt-3 leading-relaxed">
            We pay for machine idle time. You press Start when you’re ready to share spare capacity,
            and you earn MMT on that device for the session. Everyday use continues; contribution is
            always intentional and always stoppable.
          </p>
        </div>
        <div>
          <h2 className="text-xl font-semibold tracking-[-0.02em]">The apps</h2>
          <p className="muted mt-3 leading-relaxed">
            On Windows, Setup.exe installs the full PC experience: terms, a local account, a backup
            folder, tray behavior, and a quiet background engine. On Android, the APK gives you the
            same MMT language and Start / Stop controls on your phone.
          </p>
        </div>
        <div>
          <h2 className="text-xl font-semibold tracking-[-0.02em]">What we won’t do</h2>
          <ul className="muted mt-3 list-disc space-y-2 pl-5 leading-relaxed">
            <li>Start a session without you pressing Start</li>
            <li>Show USD where the product tracks MMT</li>
            <li>Let a phone backup silently restore on a PC (or the reverse)</li>
            <li>Leave a terminal window open on your desktop for the engine</li>
          </ul>
        </div>
      </div>

      <div className="cta-band mt-14">
        <div>
          <h2 className="display text-[1.8rem]">Start earning from idle time</h2>
          <p className="muted mt-2 max-w-lg text-[0.98rem]">
            Download Setup.exe or the APK — setup takes a few minutes.
          </p>
        </div>
        <Link href="/download/" className="btn btn-primary shrink-0">
          Download
        </Link>
      </div>
    </section>
  );
}
