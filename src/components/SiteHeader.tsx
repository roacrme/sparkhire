"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useState } from "react";

const links = [
  { href: "/about/", label: "About" },
  { href: "/sparkvault/", label: "SparkVault" },
  { href: "/download/", label: "Download" },
  { href: "/guides/earn-money-idle-computer/", label: "Guide" },
  { href: "/support/", label: "Support" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="site-header">
      <div className="shell site-header-bar">
        <Link href="/" className="site-brand" onClick={() => setOpen(false)}>
          <Image
            src="/brand-logo.png"
            alt="SparkHire app logo"
            width={36}
            height={36}
            className="site-brand-mark"
            priority
          />
          <span className="site-brand-name">SparkHire</span>
        </Link>

        <nav aria-label="Primary" className="site-nav-desktop">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="site-nav-link">
              {l.label}
            </Link>
          ))}
          <Link href="/download/" className="btn btn-primary site-nav-cta">
            Download
          </Link>
        </nav>

        <div className="site-nav-mobile-actions">
          <Link href="/download/" className="btn btn-primary site-nav-cta-compact">
            Download
          </Link>
          <button
            type="button"
            className="site-menu-toggle"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className={open ? "site-menu-icon is-open" : "site-menu-icon"} aria-hidden />
          </button>
        </div>
      </div>

      <div
        id={menuId}
        className={open ? "site-drawer is-open" : "site-drawer"}
        hidden={!open}
        data-open={open ? "1" : "0"}
      >
        <nav aria-label="Mobile" className="site-drawer-nav">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="site-drawer-link"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/download/"
            className="btn btn-primary site-drawer-cta"
            onClick={() => setOpen(false)}
          >
            Download SparkHire
          </Link>
        </nav>
      </div>
    </header>
  );
}
