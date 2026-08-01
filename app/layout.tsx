import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: { default: "Uddokta Growth | Build businesses that matter", template: "%s | Uddokta Growth" },
  description: "A bilingual founder accelerator connecting ambitious entrepreneurs with coaching, capital readiness and an ethical growth network.",
  openGraph: { title: "Uddokta Growth", description: "Build businesses that matter.", type: "website" },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body><a className="skip-link" href="#main">Skip to content</a>{children}</body>
    </html>
  );
}
