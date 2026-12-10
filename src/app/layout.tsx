import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { site } from "@/lib/site";
import "./globals.css";

// Fonts are self-hosted from src/app/fonts (subset to Latin plus the symbols the site uses, e.g. ₹ · — →), so builds never
// depend on reaching Google Fonts (a Vercel build failed when Google answered with an unexpected file URL).
// Noto Sans stands in for Segoe UI on every platform. Static weights mirror Segoe UI's set (no 500/800), so font-weight
// 800 resolves to Black and 500 to Regular, as it does on Windows. No width axis: font-stretch stays a no-op.
const noto = localFont({
  variable: "--font-noto",
  display: "swap",
  src: [
    { path: "./fonts/noto-300.woff2", weight: "300", style: "normal" },
    { path: "./fonts/noto-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/noto-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/noto-700.woff2", weight: "700", style: "normal" },
    { path: "./fonts/noto-900.woff2", weight: "900", style: "normal" },
  ],
});

// Geist Mono, variable weight 100–900, Latin
const geistMono = localFont({
  variable: "--font-geist-mono",
  display: "swap",
  src: [{ path: "./fonts/geist-mono.woff2", weight: "100 900", style: "normal" }],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: "technology",
  keywords: [
    "software development company",
    "custom software development",
    "website development",
    "web design and development",
    "web platform development",
    "AI integration",
    "LLM integration",
    "AI chatbot development",
    "full-stack development",
    "SaaS development",
    "design system",
    "brand identity design",
    "logo design",
    "performance marketing",
    "paid social advertising",
    "ecommerce development",
    "ecommerce growth",
    "technical SEO",
    "Next.js development",
    "CODA",
    "Citizen Of Digital Age",
  ],
  openGraph: {
    title: site.title,
    description: site.share,
    url: "/",
    siteName: site.name,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.share,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#eef1f5" },
    { media: "(prefers-color-scheme: dark)", color: "#090c17" },
  ],
};

// Sets the theme before first paint so there is no flash, and the performance tier's cheap signals (see lib/perf.ts).
const themeScript = `(function(){try{var t=localStorage.getItem('coda-theme');if(!t){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme='light'}try{var q=new URLSearchParams(location.search).get('perf'),c=navigator.connection,h=navigator.hardwareConcurrency||8,p=q==='full'?'full-forced':q==='lite'||sessionStorage.getItem('coda-perf')==='lite'||(c&&c.saveData)||h<=2?'lite':'';if(p)document.documentElement.dataset.perf=p}catch(e){}try{var n=performance.getEntriesByType('navigation')[0];if(sessionStorage.getItem('coda-booted')==='1'&&!(n&&n.type==='reload'))document.documentElement.dataset.booted='1'}catch(e){}})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${noto.variable} ${geistMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {/* the service photos come from here; a first visit opens the connection while the loader runs */}
        <link rel="preconnect" href="https://images.unsplash.com" />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-ground"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
