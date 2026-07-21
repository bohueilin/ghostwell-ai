import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Newsreader } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-interface",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-evidence",
  subsets: ["latin"],
});

const newsreader = Newsreader({
  variable: "--font-editorial",
  subsets: ["latin"],
});

function resolveMetadataBase() {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configuredUrl) {
    try {
      return new URL(configuredUrl);
    } catch {
      // Invalid deployment configuration falls back to the local preview URL.
    }
  }
  return new URL("http://localhost:3000");
}

export const metadata: Metadata = {
  metadataBase: resolveMetadataBase(),
  title: {
    default: "GhostWell AI — Find what the map forgot.",
    template: "%s · GhostWell AI",
  },
  description:
    "An evidence operating system for America's forgotten infrastructure—independent inspection, adversarial challenge, deterministic policy, human authorization, and full trace.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  openGraph: {
    title: "GhostWell AI — Find what the map forgot.",
    description:
      "Historical maps, current aerial imagery, and public records—challenged before any field action.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "GhostWell cross-era Evidence Lens",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "GhostWell AI — Find what the map forgot.",
    description:
      "Historical maps, current aerial imagery, and public records—challenged before any field action.",
    images: ["/og-image.png"],
  },
};

export const viewport: Viewport = {
  colorScheme: "dark light",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f0eadf" },
    { media: "(prefers-color-scheme: dark)", color: "#0d1113" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${newsreader.variable}`}
      >
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
