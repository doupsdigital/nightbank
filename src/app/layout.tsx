import type { Metadata, Viewport } from "next";
import { Geist, Outfit } from "next/font/google";
import { site } from "@/content/site";
import { Loader } from "@/components/motion/Loader";
import "./globals.css";

const outfit = Outfit({ variable: "--font-outfit", subsets: ["latin"] });
const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });

// Runs before first paint, so returning visitors never see the loader flash.
const skipLoaderScript = `try{if(sessionStorage.getItem("nb-seen"))document.documentElement.dataset.seen="";sessionStorage.setItem("nb-seen","1")}catch{}`;

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: `${site.name} | ${site.tagline}`,
  description: site.description,
  openGraph: { type: "website", siteName: site.name, title: site.tagline, description: site.description },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#070b16" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${outfit.variable} ${geist.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: skipLoaderScript }} />
      </head>
      <body>
        <a
          href="#main"
          className="fixed left-4 top-4 z-60 -translate-y-24 rounded-full bg-gold px-5 py-3 text-night focus:translate-y-0"
        >
          Skip to content
        </a>
        <Loader />
        {children}
      </body>
    </html>
  );
}
