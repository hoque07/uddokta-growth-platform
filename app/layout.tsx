import type { Metadata } from "next";
import "./globals.css";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Uddokta Growth | Build businesses that matter", template: "%s | Uddokta Growth" },
  description: "A bilingual founder accelerator connecting ambitious entrepreneurs with coaching, capital readiness and an ethical growth network.",
  openGraph: {
    title: "Uddokta Growth",
    description: "Build businesses that matter.",
    type: "website",
    url: siteUrl,
    images: [{ url: `${siteUrl}/og.png`, width: 1731, height: 909, alt: "Uddokta Growth — Build businesses that matter." }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Uddokta Growth",
    description: "Build businesses that matter.",
    images: [`${siteUrl}/og.png`]
  },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body><a className="skip-link" href="#main">Skip to content</a>{children}</body>
    </html>
  );
}
