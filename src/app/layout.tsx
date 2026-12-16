import type { Metadata, Viewport } from "next";
import { site } from "@/data/site";
import "@/styles/fonts.css";
import "@/styles/globals.css";
import "@/styles/tailwind.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  authors: [{ name: site.name, url: site.url }],
  keywords: ["Mahera Keshan", "Full-Stack Developer", "Software Engineer", "React Developer", "Next.js Developer", "Node.js", "ASP.NET", "AI", "NLP", "Sri Lanka", "Portfolio"],
  alternates: { canonical: "/en" },
  robots: { index: true, follow: true },
  openGraph: { title: site.title, description: site.description, url: "/en", siteName: "Mahera Keshan Portfolio", locale: "en_US", type: "website" },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "dark light",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f6f3" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0d10" },
  ],
};

// Runs before first paint so the saved / system theme is applied without a flash.
// Also syncs the document language with the locale segment in the URL (/en, /fr, /es).
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.setAttribute("data-theme",t)}catch(e){document.documentElement.setAttribute("data-theme","light")}var l=(location.pathname.split("/")[1]||"");if(l==="fr"||l==="es"){document.documentElement.lang=l}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="antialiased font-sans transition-colors duration-300 overflow-x-hidden">{children}</body>
    </html>
  );
}
