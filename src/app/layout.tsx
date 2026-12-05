import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, Geist_Mono } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { MotionProvider } from "@/components/providers/motion-provider";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { LenisProvider } from "@/components/animations/lenis-provider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#050508",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: "Yogita Jha — AI Engineer, Automation Specialist & Full-Stack Developer",
    template: "%s | Yogita Jha",
  },
  description:
    "Independent AI automation engineer and full-stack developer building intelligent AI agents, voice receptionists, CRM systems, and digital platforms for businesses in the USA, UK, Canada, and UAE.",
  keywords: [
    "AI automation services",
    "AI chatbot development",
    "AI receptionist for small businesses",
    "custom business automation",
    "website development for small businesses",
    "CRM automation services",
    "AI solutions for home service businesses",
    "Yogita Jha",
    "Next.js full-stack developer",
  ],
  authors: [{ name: "Yogita Jha" }],
  creator: "Yogita Jha",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.siteUrl,
    siteName: siteConfig.brandTitle,
    title: "Yogita Jha — AI Automation & Full-Stack Software Solutions",
    description:
      "I design and develop intelligent systems, custom AI agents, and scalable software that help businesses automate operations and grow.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yogita Jha — AI Automation & Full-Stack Software Solutions",
    description:
      "Custom AI agents, front-desk automation, voice receptionists, CRM pipelines, and spatial web engineering.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteConfig.siteUrl}/#person`,
        name: "Yogita Jha",
        jobTitle: "AI Engineer, Automation Specialist & Full-Stack Developer",
        url: siteConfig.siteUrl,
        sameAs: [
          siteConfig.contactLinks.github.href,
          siteConfig.contactLinks.linkedin.href,
        ].filter(Boolean),
      },
      {
        "@type": "ProfessionalService",
        "@id": `${siteConfig.siteUrl}/#service`,
        name: siteConfig.brandTitle,
        url: siteConfig.siteUrl,
        description: siteConfig.tagline,
        provider: { "@id": `${siteConfig.siteUrl}/#person` },
        areaServed: ["US", "GB", "CA", "AE"],
        serviceType: [
          "AI Automation & AI Agents",
          "AI Chatbots & Front Desk Automation",
          "AI Voice Receptionists",
          "Website Development",
          "E-commerce Development",
          "CRM & Lead Automation",
          "Custom ERP & Business Software",
          "AI Document & Data Automation",
        ],
      },
    ],
  };

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var s=localStorage.getItem('yj-theme');var t=(s==='light'||s==='dark')?s:'dark';document.documentElement.setAttribute('data-theme',t);document.documentElement.classList.remove('dark','light');document.documentElement.classList.add(t);document.documentElement.style.colorScheme=t;}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)] selection:bg-[#8B5CF6]/35 selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[#6D28D9] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <ThemeProvider>
          <MotionProvider>
            <LenisProvider>{children}</LenisProvider>
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
