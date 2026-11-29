import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { TrackedDownload } from "@/components/TrackedDownload";
import {
  DOWNLOAD_APK_MIRROR,
  DOWNLOAD_APK_URL,
  DOWNLOAD_EXE_MIRROR,
  DOWNLOAD_EXE_URL,
  SITE_URL,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Download SparkHire for Windows & Android",
  description:
    "Download SparkHire Setup.exe for Windows 10/11 or the official Android APK. Install once, press Start, and earn MMT for idle time you choose to share.",
  alternates: { canonical: "/download/" },
  openGraph: {
    url: `${SITE_URL}/download/`,
    title: "Download SparkHire for Windows & Android",
    description:
      "Get Setup.exe or the official Android APK. Press Start to earn MMT for idle time you choose to share.",
  },
  keywords: [
    "download SparkHire",
    "SparkHire Setup.exe",
    "SparkHire APK",
    "SparkHire by SparkVault download",
    "earn idle PC Windows",
    "SparkVault phone APK",
  ],
};

export default function DownloadPage() {
  return (
    <section className="shell py-16 sm:py-20">
      <h1 className="display text-[clamp(2.6rem,6vw,4rem)]">Download SparkHire</h1>
      <p className="measure muted mt-5 text-[1.15rem] leading-relaxed">
        Pick your device. Windows gets the official Setup.exe. Android gets the official APK. Same
        binaries we ship — mining addresses and pool settings are not modified.
      </p>

      <div className="mt-8 flex items-center gap-4">
        <Image
          src="/icon-512.png"
          alt="SparkHire app icon"
          width={72}
          height={72}
          className="rounded-[18px] border border-[var(--line)]"
          priority
        />
        <p className="muted max-w-xl text-[1.02rem] leading-relaxed">
          Desktop shortcut and Android launcher both use this SparkHire logo.
        </p>
      </div>

      <div className="mt-10 grid gap-5 sm:mt-14 sm:gap-6 lg:grid-cols-2">
        <article className="download-card">
          <p className="text-sm font-semibold text-[var(--muted)]">Windows</p>
          <h2 className="mt-2 display text-[clamp(1.7rem,6vw,2rem)]">Setup.exe</h2>
          <p className="muted mt-4 flex-1 text-[0.98rem] leading-relaxed">
            One installer for the PC app: terms, username, recovery password (not asked on open),
            backup folder, tray background, and a quiet engine — no black terminal window.
          </p>
          <ul className="muted mt-5 space-y-2 text-sm">
            <li>Windows 10 and 11</li>
            <li>Opens with Windows · Start keeps mining after reboot</li>
            <li>Close (X) keeps SparkHire in the tray</li>
            <li>File: SparkHire-Setup-1.0.2.exe (~80 MB)</li>
            <li>Auto-updates when a new version is published</li>
          </ul>
          <TrackedDownload
            href={DOWNLOAD_EXE_URL}
            platform="windows"
            surface="primary"
            fileName="SparkHire-Setup-1.0.2.exe"
            downloadAttr="SparkHire-Setup-1.0.2.exe"
            className="btn btn-primary mt-8 self-start"
          >
            Download Setup.exe
          </TrackedDownload>
          <TrackedDownload
            href={DOWNLOAD_EXE_MIRROR}
            platform="windows"
            surface="mirror"
            fileName="SparkHire-Setup-1.0.2.exe"
            className="mt-3 text-sm text-[var(--muted)] underline underline-offset-2 hover:text-[var(--ink)]"
          >
            Direct link
          </TrackedDownload>
        </article>

        <article className="download-card">
          <p className="text-sm font-semibold text-[var(--muted)]">Android</p>
          <h2 className="mt-2 display text-[clamp(1.7rem,6vw,2rem)]">SparkHire.apk</h2>
          <p className="muted mt-4 flex-1 text-[0.98rem] leading-relaxed">
            The phone app for mobile sessions, MMT credit, wallet address storage, and phone-only
            backups. Install with Android’s normal package installer.
          </p>
          <ul className="muted mt-5 space-y-2 text-sm">
            <li>Android 8 and newer</li>
            <li>MMT balances match the PC app</li>
            <li>Phone backups stay on the phone</li>
            <li>File: SparkHire.apk (~12 MB)</li>
          </ul>
          <TrackedDownload
            href={DOWNLOAD_APK_URL}
            platform="android"
            surface="primary"
            fileName="SparkHire.apk"
            downloadAttr="SparkHire.apk"
            className="btn btn-primary mt-8 self-start"
          >
            Download APK
          </TrackedDownload>
          <TrackedDownload
            href={DOWNLOAD_APK_MIRROR}
            platform="android"
            surface="mirror"
            fileName="SparkHire.apk"
            className="mt-3 text-sm text-[var(--muted)] underline underline-offset-2 hover:text-[var(--ink)]"
          >
            Direct link
          </TrackedDownload>
        </article>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="surface p-6">
          <h2 className="font-semibold tracking-[-0.02em]">After you install on Windows</h2>
          <ol className="muted mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed">
            <li>Accept the Terms &amp; Conditions</li>
            <li>Create a username and password for this PC</li>
            <li>Choose a backup folder</li>
            <li>Press Start when you want to earn from idle time</li>
          </ol>
        </div>
        <div className="surface p-6">
          <h2 className="font-semibold tracking-[-0.02em]">Need a hand?</h2>
          <p className="muted mt-3 text-sm leading-relaxed">
            Closing the window does not quit SparkHire — it keeps running in the tray. Use Quit in
            the tray menu when you want a full exit. More answers are on{" "}
            <Link href="/support/" className="underline underline-offset-2">
              Support
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
