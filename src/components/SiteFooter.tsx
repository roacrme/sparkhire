import Image from "next/image";
import Link from "next/link";
import { SUPPORT_EMAIL, SUPPORT_MAILTO } from "@/lib/contact";

export function SiteFooter() {
  return (
    <footer className="shell mt-12 border-t border-[var(--line)] py-10">
      <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-2.5">
            <Image
              src="/brand-logo.png"
              alt="SparkHire app logo"
              width={28}
              height={28}
              className="rounded-lg"
            />
            <span className="font-semibold tracking-[-0.02em]">SparkHire</span>
          </div>
          <p className="muted mt-3 max-w-sm text-sm leading-relaxed">
            Get paid for machine idle time. Setup.exe for Windows, APK for Android — you start and
            stop every session.
          </p>
          <p className="muted mt-3 text-sm">
            <a href={SUPPORT_MAILTO} className="no-underline hover:text-[var(--ink)]">
              {SUPPORT_EMAIL}
            </a>
          </p>
        </div>
        <div className="grid grid-cols-2 gap-x-12 gap-y-3 text-sm text-[var(--muted)]">
          <Link href="/about/" className="no-underline hover:text-[var(--ink)]">
            About
          </Link>
          <Link href="/sparkvault/" className="no-underline hover:text-[var(--ink)]">
            SparkVault
          </Link>
          <Link href="/download/" className="no-underline hover:text-[var(--ink)]">
            Download
          </Link>
          <Link
            href="/guides/earn-money-idle-computer/"
            className="no-underline hover:text-[var(--ink)]"
          >
            Idle PC guide
          </Link>
          <Link href="/press/" className="no-underline hover:text-[var(--ink)]">
            Press / free ads
          </Link>
          <Link href="/support/" className="no-underline hover:text-[var(--ink)]">
            Support
          </Link>
          <Link href="/privacy/" className="no-underline hover:text-[var(--ink)]">
            Privacy
          </Link>
          <Link href="/terms/" className="no-underline hover:text-[var(--ink)]">
            Terms
          </Link>
          <a href="/sitemap.xml" className="no-underline hover:text-[var(--ink)]">
            Sitemap
          </a>
          <a href="/robots.txt" className="no-underline hover:text-[var(--ink)]">
            robots.txt
          </a>
          <a href="/llms.txt" className="no-underline hover:text-[var(--ink)]">
            llms.txt
          </a>
          <a href="/llms-full.txt" className="no-underline hover:text-[var(--ink)]">
            llms-full
          </a>
        </div>
      </div>
      <p className="muted mt-8 text-xs tracking-wide">
        © {new Date().getFullYear()} SparkVault · SparkHire
      </p>
    </footer>
  );
}
