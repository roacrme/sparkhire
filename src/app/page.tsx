import Image from "next/image";
import Link from "next/link";
import { FaqJsonLd, SoftwareAppJsonLd } from "@/components/JsonLd";

const steps = [
  {
    n: "1",
    title: "Download SparkHire",
    body: "Grab Setup.exe for Windows or the APK for Android. The installer walks you through a short setup — terms, account, and a backup folder.",
  },
  {
    n: "2",
    title: "Use your computer as usual",
    body: "Work, study, browse, create. SparkHire only contributes while you’ve pressed Start. Nothing runs in the background until you say so.",
  },
  {
    n: "3",
    title: "Earn for idle time",
    body: "When your machine would otherwise sit unused, that time earns MMT credit on the device. Stop whenever you want.",
  },
];

const reasons = [
  {
    title: "You’re always in control",
    body: "Start and Stop are yours. Closing the window keeps SparkHire in the tray — it doesn’t quit until you choose Quit.",
  },
  {
    title: "Paid for real idle time",
    body: "We don’t ask you to watch ads or complete random tasks. You get credit for spare machine time you actually share.",
  },
  {
    title: "A proper install",
    body: "Windows users get a real Setup.exe. Phone users get an APK. First launch feels like a product — not a zip dump.",
  },
];

const faqs = [
  {
    q: "Is this the same as Spark Hire the hiring website?",
    a: "No. We are SparkHire by SparkVault at sparkhire.dpdns.org — we pay for idle PC and phone time in MMT. We are not the video-interview hiring company at sparkhire.com, and not the encrypted-storage product at sparkvault.com.",
  },
  {
    q: "What is SparkVault?",
    a: "SparkVault is our USB + phone vault: the stick holds the seed, the phone app shows XMR/XTM balances, mining, and claims. SparkHire earns; SparkVault stores and watches payouts.",
  },
  {
    q: "What am I getting paid for?",
    a: "Idle time on a machine you control. When a session is active, SparkHire uses spare capacity and credits you in MMT — the same unit you see on the phone app. We don’t show USD on the dashboard.",
  },
  {
    q: "Will SparkHire slow my PC down?",
    a: "It’s built to stay quiet. The engine doesn’t open a terminal window on your desktop. If you need the machine fully free, press Stop. Closing with X only hides the app to the tray.",
  },
  {
    q: "Where do my earnings show up?",
    a: "On that device, as MMT. You can save a personal Monero (XMR) address in Wallet for later withdrawals. Payout setup is a separate step — your balance and address stay on your machine until then.",
  },
  {
    q: "Can I use both phone and PC?",
    a: "Yes. Both earn MMT for sessions you start. Backups don’t cross over on purpose: a phone backup won’t open on the PC, and a PC backup won’t open on the phone.",
  },
  {
    q: "How do I install on Windows?",
    a: "Download Setup.exe, run it, accept the terms, create a username and password, pick a backup folder, then press Start when you’re ready to share idle time.",
  },
  {
    q: "How do I install on Android?",
    a: "Download the official SparkHire APK, allow installs from that source if Android asks, open the app, and follow the on-phone setup.",
  },
];

export default function HomePage() {
  return (
    <>
      <FaqJsonLd items={faqs} />
      <SoftwareAppJsonLd />
      <section className="hero-plane">
        <div className="shell hero-inner relative z-[1]">
          <p className="hero-brand">SparkHire by SparkVault</p>
          <h1 className="display max-w-[13ch] text-[clamp(2.15rem,8.5vw,5.6rem)] text-[var(--ink)]">
            Get paid for machine idle time
          </h1>
          <p className="measure mt-5 text-[1.08rem] leading-relaxed text-[var(--muted)] sm:mt-6 sm:text-[1.2rem]">
            Keep doing what you already do. When your computer or phone has free time, SparkHire
            can put it to work — and pay you in MMT for the hours you choose to share.
          </p>
          <div className="hero-actions">
            <Link href="/download/" className="btn btn-primary">
              Download SparkHire
            </Link>
            <Link href="/about/" className="btn btn-secondary">
              How it works
            </Link>
          </div>
        </div>
        <div className="hero-wash" aria-hidden />
      </section>

      <section className="shell py-16 sm:py-20">
        <h2 className="display text-[clamp(2rem,4.5vw,3rem)]">How it works</h2>
        <p className="measure muted mt-4 text-[1.05rem]">
          Three clear steps. You decide when a session starts and when it ends.
        </p>
        <ol className="mt-10 grid gap-7 sm:mt-12 sm:gap-8 md:grid-cols-3">
          {steps.map((s) => (
            <li key={s.n} className="relative">
              <div className="step-mark" aria-hidden>
                {s.n}
              </div>
              <h3 className="mt-3 text-[1.2rem] font-semibold tracking-[-0.03em] sm:text-[1.25rem]">
                {s.title}
              </h3>
              <p className="muted mt-3 text-[0.98rem] leading-relaxed">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="band py-16 sm:py-20">
        <div className="shell">
          <h2 className="display text-[clamp(2rem,4.5vw,3rem)]">How much can I earn?</h2>
          <p className="measure muted mt-4 text-[1.05rem]">
            Credit shows as <strong className="text-[var(--ink)]">MMT</strong> — the same language as
            the phone app. On desktop, active sessions earn about{" "}
            <strong className="text-[var(--ink)]">1.2 MMT per hour</strong>.
          </p>
          <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="earn-panel">
              <div className="text-sm text-[var(--muted)]">Desktop rate</div>
              <div className="mt-2 display text-[clamp(2.8rem,6vw,4rem)] text-[var(--ink)]">
                1.2 <span className="text-[1.4rem] font-semibold tracking-normal">MMT / hour</span>
              </div>
              <p className="muted mt-4 max-w-md text-sm leading-relaxed">
                That’s device credit, not a dollar ticker. Add your XMR wallet in the app when you’re
                ready for withdrawals.
              </p>
            </div>
            <ul className="space-y-4 text-[0.98rem] leading-relaxed text-[var(--muted)]">
              <li>
                <strong className="text-[var(--ink)]">Only active sessions count.</strong> Installing
                SparkHire doesn’t earn anything by itself — you have to press Start.
              </li>
              <li>
                <strong className="text-[var(--ink)]">Phone and PC speak the same language.</strong>{" "}
                Balances and daily totals are in MMT on both.
              </li>
              <li>
                <strong className="text-[var(--ink)]">Stop anytime.</strong> Stop ends the session.
                The close button keeps the app running quietly in the tray.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="shell py-16 sm:py-20">
        <h2 className="display text-[clamp(2rem,4.5vw,3rem)]">Why does SparkHire pay me?</h2>
        <p className="measure muted mt-4 text-[1.1rem] leading-relaxed">
          Spare machine time is useful. Instead of letting a PC or phone sit completely unused,
          SparkHire lets you share that idle time and get paid for it in MMT.
        </p>
        <p className="measure muted mt-4 text-[1.1rem] leading-relaxed">
          Your device stays yours. Passwords, backups, and wallet addresses live on that phone or
          PC — not in a cloud account you have to sign into just to open the app.
        </p>
        <div className="mt-12 flex items-center gap-4">
          <Image
            src="/brand-logo.png"
            alt="SparkHire app logo"
            width={48}
            height={48}
            className="rounded-[12px]"
          />
          <div>
            <div className="font-semibold tracking-[-0.02em]">SparkHire</div>
            <div className="text-sm text-[var(--muted)]">Idle time that pays · Android &amp; Windows</div>
          </div>
        </div>
        <p className="measure muted mt-8 text-[1.05rem] leading-relaxed">
          New to idle-PC earnings? Read the guide:{" "}
          <Link href="/guides/earn-money-idle-computer/" className="underline underline-offset-2">
            how to earn money with an idle computer
          </Link>
          .
        </p>
      </section>

      <section className="shell pb-8 pt-4">
        <h2 className="display text-[clamp(2rem,4.5vw,3rem)]">Why people choose SparkHire</h2>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {reasons.map((r) => (
            <article key={r.title}>
              <h3 className="text-[1.15rem] font-semibold tracking-[-0.02em]">{r.title}</h3>
              <p className="muted mt-3 text-[0.98rem] leading-relaxed">{r.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="shell py-16 sm:py-20">
        <hr className="rule mb-14" />
        <h2 className="display text-[clamp(2rem,4.5vw,3rem)]">Frequently asked questions</h2>
        <p className="muted mt-4">
          Need something more specific?{" "}
          <Link href="/support/" className="underline underline-offset-2">
            Visit support
          </Link>
          .
        </p>
        <div className="mt-10 divide-y divide-[var(--line)]">
          {faqs.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="cursor-pointer list-none text-[1.05rem] font-semibold tracking-[-0.02em] marker:content-none [&::-webkit-details-marker]:hidden">
                <span className="flex items-center justify-between gap-4">
                  {f.q}
                  <span className="text-[var(--muted)] transition group-open:rotate-45">+</span>
                </span>
              </summary>
              <p className="muted mt-3 max-w-3xl text-[0.98rem] leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="shell pb-24 sm:pb-20">
        <div className="cta-band">
          <div>
            <h2 className="display text-[clamp(1.8rem,4vw,2.6rem)]">Ready when you are</h2>
            <p className="muted mt-3 max-w-xl text-[1.02rem]">
              Download Setup.exe for Windows or the APK for Android, finish the short setup, and
              start earning for idle time you actually share.
            </p>
          </div>
          <Link href="/download/" className="btn btn-primary shrink-0 hidden sm:inline-flex">
            Download SparkHire
          </Link>
        </div>
      </section>

      <div className="phone-dock sm:hidden">
        <Link href="/download/" className="btn btn-primary">
          Download SparkHire
        </Link>
      </div>
    </>
  );
}
