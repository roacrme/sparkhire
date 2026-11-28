/** Canonical production origin — used for sitemap, canonicals, and JSON-LD. */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://sparkhire.dpdns.org";

export const SITE_NAME = "SparkHire";
export const BRAND_PARENT = "SparkVault";
export const SITE_TAGLINE = "Get paid for machine idle time";

/** Shown in search + link previews (WhatsApp, Telegram, X, Discord, Slack). */
export const SITE_DESCRIPTION =
  "SparkHire by SparkVault: earn MMT when your PC or phone sits unused. Download Setup.exe or the Android APK, press Start when idle, Stop anytime. Not the hiring platform Spark Hire — we pay for spare machine capacity.";

export const SITE_SHARE_TITLE = "SparkHire by SparkVault — Get paid for machine idle time";
export const SITE_SHARE_DESCRIPTION =
  "Turn unused PC and phone time into MMT with SparkHire (SparkVault). You press Start and Stop — we credit spare capacity while your device sits idle.";

/** Names people actually type into Google. */
export const BRAND_ALIASES = [
  "SparkHire",
  "Spark Hire",
  "SparkVault",
  "Spark Vault",
  "SparkHire by SparkVault",
  "sparkhire.dpdns.org",
] as const;

/**
 * Installer URLs — same-origin .exe / .apk paths (Vercel rewrites to a
 * byte-identical CDN copy). Free hosts reject raw .exe extensions, so the
 * Windows binary is stored as .bin but served with Content-Disposition .exe.
 * SHA256 of the hosted file matches the original Setup.exe; mining config is untouched.
 */
export const DOWNLOAD_EXE_PATH = "/pc/SparkHire-Setup-1.0.2.exe";
export const DOWNLOAD_APK_PATH = "/SparkHire.apk";
export const DOWNLOAD_EXE_URL =
  process.env.NEXT_PUBLIC_DOWNLOAD_EXE_URL || `${SITE_URL}${DOWNLOAD_EXE_PATH}`;
export const DOWNLOAD_APK_URL =
  process.env.NEXT_PUBLIC_DOWNLOAD_APK_URL || `${SITE_URL}${DOWNLOAD_APK_PATH}`;
export const DOWNLOAD_EXE_MIRROR =
  process.env.NEXT_PUBLIC_DOWNLOAD_EXE_MIRROR || DOWNLOAD_EXE_URL;
export const DOWNLOAD_APK_MIRROR =
  process.env.NEXT_PUBLIC_DOWNLOAD_APK_MIRROR || DOWNLOAD_APK_URL;

/** Primary keyword ownership map (one page owns each primary intent). */
export const KEYWORD_OWNERS = {
  home: "SparkHire by SparkVault idle PC earnings",
  download: "download SparkHire Setup.exe APK",
  about: "what is SparkHire SparkVault",
  sparkvault: "SparkVault USB wallet phone vault",
  support: "SparkHire support password recovery",
  earnGuide: "earn money with idle computer SparkHire",
  press: "SparkHire SparkVault press kit",
} as const;
