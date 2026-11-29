import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How SparkHire keeps preferences, backups, and wallet details on your devices.",
  alternates: { canonical: "/privacy/" },
  openGraph: {
    url: `${SITE_URL}/privacy/`,
    title: "Privacy · SparkHire",
    description: "How SparkHire keeps preferences, backups, and wallet details on your devices.",
  },
};

export default function PrivacyPage() {
  return (
    <section className="shell py-16 sm:py-20">
      <h1 className="display text-[clamp(2.4rem,6vw,3.8rem)]">Privacy</h1>
      <div className="measure muted mt-8 space-y-5 text-[1.02rem] leading-relaxed">
        <p>
          SparkHire is built so the important stuff stays on the device that created it. On Windows,
          your account and preferences are sealed locally. On the phone, your profile and backups
          stay on the handset unless you export them yourself.
        </p>
        <p>
          Wallet addresses are saved only after you paste them. Backups are created when you choose
          Save, and each file is tagged for either phone or PC so it can’t be restored on the wrong
          kind of device by mistake.
        </p>
        <p>
          This website may be hosted on your own machine or network. Whoever runs the host may see
          normal web logs such as request time and IP. Set logging the way your organization
          prefers.
        </p>
        <p>
          When advertising is active, this site may load Meta Pixel and/or Google Analytics (GA4)
          to measure visits and download clicks (for example Setup.exe or APK). Those tools can set
          cookies or similar identifiers. We use them to understand which ads lead to real downloads
          — not to sell your personal data. You can block tracking cookies in your browser if you
          prefer.
        </p>
        <p>
          You don’t need a cloud account just to open SparkHire. Any future payout flow will be
          explained clearly before you use it — it isn’t mixed into the first install.
        </p>
      </div>
    </section>
  );
}
