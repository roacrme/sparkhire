import type { Metadata } from "next";
import Link from "next/link";
import { SUPPORT_EMAIL, SUPPORT_MAILTO } from "@/lib/contact";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Support",
  description:
    "Help with SparkHire Setup.exe, the Android APK, tray behavior, MMT credit, wallets, backups, and password recovery.",
  alternates: { canonical: "/support/" },
  openGraph: {
    url: `${SITE_URL}/support/`,
    title: "SparkHire Support",
    description:
      "Help with Setup.exe, Android APK, tray behavior, MMT credit, wallets, backups, and password recovery.",
  },
};

const items = [
  {
    q: "I closed the window — did SparkHire quit?",
    a: "No. The X button hides SparkHire to the system tray so it can keep running in the background. Click the tray icon to open it again, or choose Quit in the tray menu to exit completely.",
  },
  {
    q: "I forgot my SparkHire password",
    a: "On Windows: use Forgot password on the unlock screen, enter your Windows sign-in password, then set a new SparkHire password — or choose Create new account to run setup again. On Android: Forgot password unlocks with your phone PIN/pattern/password, then you set a new SparkHire password — or create a new ID. Export a backup first if you want a copy of your progress.",
  },
  {
    q: "I saw a black terminal window",
    a: "The current Setup.exe launches the engine silently. Reinstall from the Download page if you’re on an older build. If a console still appears, press Stop and email us with your Windows version.",
  },
  {
    q: "Why don’t I see dollars?",
    a: "SparkHire shows credit in MMT on phone and PC — not USD. Lifetime and today totals should both read in MMT. Update to the latest app if you still see dollars.",
  },
  {
    q: "Where are my XMR or XTM?",
    a: "What you earn on the device is MMT. Save a personal Monero (XMR) address under Wallet for later withdrawals. Network-level settlement is separate from your personal wallet — we’ll walk through Monero / Binance when you’re ready for that step.",
  },
  {
    q: "My backup won’t restore",
    a: "Phone backups only restore on the phone. PC backups only restore on the PC. Open the matching app for the file you created.",
  },
  {
    q: "What does the setup wizard ask for?",
    a: "Terms & Conditions, a username and password for this computer, and a folder for PC backups. That’s expected before the dashboard opens. SparkHire also opens with Windows automatically.",
  },
];

export default function SupportPage() {
  return (
    <section className="shell py-16 sm:py-20">
      <h1 className="display text-[clamp(2.6rem,6vw,4rem)]">Support</h1>
      <p className="measure muted mt-5 text-[1.15rem] leading-relaxed">
        Quick answers for install, tray, credit, and restore. Still stuck? Email{" "}
        <a href={SUPPORT_MAILTO} className="underline underline-offset-2">
          {SUPPORT_EMAIL}
        </a>
        . Legal details live in{" "}
        <Link href="/terms/" className="underline underline-offset-2">
          Terms
        </Link>{" "}
        and{" "}
        <Link href="/privacy/" className="underline underline-offset-2">
          Privacy
        </Link>
        .
      </p>
      <div className="mt-10 rounded-2xl border border-[var(--line)] bg-[var(--surface)] px-5 py-5 sm:px-6">
        <p className="text-[0.85rem] font-semibold uppercase tracking-[0.08em] text-[var(--muted)]">
          Email
        </p>
        <a
          href={SUPPORT_MAILTO}
          className="mt-2 inline-block text-[1.2rem] font-semibold tracking-[-0.02em] no-underline text-[var(--ink)]"
        >
          {SUPPORT_EMAIL}
        </a>
        <p className="muted mt-2 max-w-xl text-sm leading-relaxed">
          Messages to this address forward to the SparkHire team inbox.
        </p>
      </div>
      <div className="mt-12 divide-y divide-[var(--line)]">
        {items.map((item) => (
          <article key={item.q} className="py-6">
            <h2 className="text-[1.08rem] font-semibold tracking-[-0.02em]">{item.q}</h2>
            <p className="muted mt-3 max-w-3xl text-[0.98rem] leading-relaxed">{item.a}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
