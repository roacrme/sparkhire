import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms of use for SparkHire apps and this website.",
  alternates: { canonical: "/terms/" },
  openGraph: {
    url: `${SITE_URL}/terms/`,
    title: "Terms of use · SparkHire",
    description: "Terms of use for SparkHire apps and this website.",
  },
};

export default function TermsPage() {
  return (
    <section className="shell py-16 sm:py-20">
      <h1 className="display text-[clamp(2.4rem,6vw,3.8rem)]">Terms of use</h1>
      <div className="measure muted mt-8 space-y-5 text-[1.02rem] leading-relaxed">
        <p>
          Use SparkHire only on devices you own or are clearly allowed to run compute sessions on.
          You’re responsible for power, heat, and any workplace or household rules that apply to
          that hardware.
        </p>
        <p>
          Sessions begin only when you press Start. Hiding the window to the tray does not end an
          active session — press Stop when you want compute to stop.
        </p>
        <p>
          MMT and other figures shown in the apps are device credit and estimates. They may not
          match a final payout. Saving a wallet address prepares for withdrawals; it doesn’t mean a
          payout has already been sent.
        </p>
        <p>
          Only install official Setup.exe and APK packages from a host you trust. Don’t redistribute
          SparkHire as if it were a different product. These terms aren’t legal advice — get counsel
          if you plan a wide public distribution.
        </p>
      </div>
    </section>
  );
}
