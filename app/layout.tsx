import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.URL ?? "http://localhost:3000"),
  title: { default: "Grădina lui Patrick & Alexia", template: "%s | Grădina lui Patrick & Alexia" },
  description: "Smochine proaspete din grădină, culese cu grijă de Patrick și sora lui, Alexia.",
  keywords: ["smochine proaspete", "smochine de grădină", "Patrick și Alexia", "fructe locale"],
  authors: [{ name: "Grădina lui Patrick & Alexia" }],
  creator: "Grădina lui Patrick & Alexia",
  icons: { icon: "/icon.svg" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "ro_RO",
    title: "Grădina lui Patrick & Alexia",
    description: "Smochine proaspete, culese cu grijă din grădina familiei.",
    images: [{ url: "/patrick-alexia-hero-bright.jpg", width: 1586, height: 992, alt: "Patrick și Alexia alături de recolta lor de smochine" }],
  },
  twitter: { card: "summary_large_image", title: "Grădina lui Patrick & Alexia", description: "Smochine proaspete, culese cu grijă.", images: ["/patrick-alexia-hero-bright.jpg"] },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fffdf8" },
    { media: "(prefers-color-scheme: dark)", color: "#101b14" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ro" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `try{const t=localStorage.getItem('theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}` }} />
      </head>
      <body>
        <a href="#continut" className="skip-link">Sari la conținut</a>
        {children}
      </body>
    </html>
  );
}
