import type { Metadata } from "next";
import { Geist, Geist_Mono, Fraunces } from "next/font/google";
import "./globals.css";
import BackToTop from "@/components/BackToTop";
import SiteHeader from "@/components/SiteHeader";
import { getCv } from "@/lib/cv";
import { SITE_URL, getSocialCover } from "@/lib/social";

const socialCover = getSocialCover();
const siteTitle = "Maria Jesus Huaccha | Systems Engineering & Artificial Intelligence";
const siteDescription =
  "Systems Engineering student developing expertise in artificial intelligence through reinforcement learning, machine learning and research projects, with professional experience as a Senior UX Designer.";

// Applies the saved palette to <html> before first paint to avoid a flash.
const themeInit = `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark')t='light';document.documentElement.dataset.theme=t;}catch(e){document.documentElement.dataset.theme='light';}})();`;

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz", "SOFT", "WONK"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: siteTitle,
    template: "%s — Maria Jesus Huaccha",
  },
  description: siteDescription,
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: "Maria Jesus Huaccha",
    title: siteTitle,
    description: siteDescription,
    url: "/",
    ...(socialCover && { images: [socialCover] }),
  },
  twitter: {
    card: socialCover ? "summary_large_image" : "summary",
    title: siteTitle,
    description: siteDescription,
    ...(socialCover && { images: [socialCover] }),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cv = getCv();
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${fraunces.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body className="min-h-full flex flex-col bg-[var(--bg)] font-sans text-[var(--ink)]">
        <SiteHeader cv={cv} />
        <main id="main" tabIndex={-1} className="flex-1 w-full focus:outline-none">
          {children}
        </main>
        <footer className="border-t border-[var(--line)]">
          <div className="container-page flex flex-col gap-3 py-6 text-sm text-[var(--faint)] sm:flex-row sm:items-center sm:justify-between">
            <span>© {new Date().getFullYear()} Maria Jesus Huaccha</span>
            <ul className="flex flex-wrap gap-x-5 gap-y-1">
              {[
                ["LinkedIn", "https://www.linkedin.com/in/maria-jesus-ho/?locale=en-US"],
                ["GitHub", "https://github.com/MariaJesusHO"],
              ].map(([label, href]) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-8 items-center underline-offset-4 hover:text-[var(--ink)] hover:underline"
                  >
                    {label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </footer>
        <BackToTop />
      </body>
    </html>
  );
}
