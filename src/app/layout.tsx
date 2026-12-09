import type { Metadata } from "next";
import { Source_Serif_4, Schibsted_Grotesk, Spline_Sans_Mono } from "next/font/google";
import { Footer } from "@/components/Footer";
import { NavBar } from "@/components/NavBar";
import { loadAuditData } from "@/lib/data";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const sourceSerif4 = Source_Serif_4({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-serif",
  display: "swap",
});

const schibstedGrotesk = Schibsted_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const splineSansMono = Spline_Sans_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

const siteDescription =
  "An AI review of UK law: verified errors in legislation in force and Bills before Parliament, each checked against the official text. Researched with Valyu.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "AI Review of UK Law",
    template: "%s | AI Review of UK Law",
  },
  description: siteDescription,
  openGraph: {
    title: "AI Review of UK Law",
    description: siteDescription,
    type: "website",
    siteName: "AI Review of UK Law",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Review of UK Law",
    description: siteDescription,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const data = loadAuditData();

  return (
    <html
      lang="en"
      className={`${sourceSerif4.variable} ${schibstedGrotesk.variable} ${splineSansMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('uk-law-lint-theme');if(t==='dark'||t==='light'){document.documentElement.setAttribute('data-theme',t);}}catch(e){}})();`,
          }}
        />
      </head>
      <body>
        <div
          id="top"
          className="flex min-h-screen flex-col bg-[var(--paper)] text-[var(--ink)]"
        >
          <NavBar totalFindings={data.summary.totalFindings} />
          <main className="flex-1">{children}</main>
          <Footer generated={data.stats.generated} />
        </div>
      <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
