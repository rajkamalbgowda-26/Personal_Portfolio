import type { Metadata } from "next";
import "./globals.css";
import { LenisScrollProvider } from "@/components/layout/LenisScrollProvider";
import { QualityDetector } from "@/components/layout/QualityDetector";
import { MercuryMeltTransition } from "@/components/layout/MercuryMeltTransition";
import { CommandPalette } from "@/components/ui/CommandPalette";

export const metadata: Metadata = {
  metadataBase: new URL("https://rajkamalgowda.dev"),
  title: {
    default: "Rajkamal B Gowda | Forward Deployed Engineer",
    template: "%s | Rajkamal B Gowda",
  },
  description:
    "Portfolio of Rajkamal B Gowda — Forward Deployed Engineer building end-to-end Generative AI & Multi-Agent systems, Azure Databricks data pipelines, and full-stack applications.",
  keywords: [
    "Forward Deployed Engineer",
    "Agentic AI",
    "Generative AI",
    "Azure Databricks",
    "PySpark",
    "FastAPI",
    "Python 3.12",
    "Next.js",
    "React",
    "RAG",
    "LangGraph",
    "MCP",
  ],
  authors: [{ name: "Rajkamal B Gowda", url: "https://rajkamalgowda.dev" }],
  creator: "Rajkamal B Gowda",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://rajkamalgowda.dev",
    siteName: "Rajkamal B Gowda — Forward Deployed Engineer",
    title: "Rajkamal B Gowda | Forward Deployed Engineer",
    description:
      "Building end-to-end Generative AI & Multi-Agent systems, Azure Databricks data engineering pipelines, and full-stack Python & React/Next.js applications.",
    images: [
      {
        url: "/assets/portrait/og-portrait.png",
        width: 1200,
        height: 630,
        alt: "Rajkamal B Gowda — Forward Deployed Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rajkamal B Gowda | Forward Deployed Engineer",
    description:
      "Building end-to-end Generative AI & Multi-Agent systems, Azure Databricks data engineering pipelines, and full-stack applications.",
    images: ["/assets/portrait/og-portrait.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://rajkamalgowda.dev/#person",
      name: "Rajkamal B Gowda",
      givenName: "Rajkamal B",
      familyName: "Gowda",
      jobTitle: "Forward Deployed Engineer",
      description:
        "Forward Deployed Engineer delivering end-to-end Generative AI & Multi-Agent workflows, enterprise RAG, Azure Databricks data pipelines, and full-stack applications.",
      url: "https://rajkamalgowda.dev",
      image: "https://rajkamalgowda.dev/assets/portrait/og-portrait.png",
      sameAs: [
        "https://github.com/rajkamalbgowda-26",
        "https://www.linkedin.com/in/rajkamal-b-gowda-751081170/",
      ],
      knowsAbout: [
        "Agentic AI & MCP",
        "Multi-Agent Graph Orchestration",
        "Generative AI & Enterprise RAG",
        "Azure Databricks & PySpark Data Engineering",
        "Full-Stack Python (FastAPI, Django) & React/Next.js",
        "End-to-End Application Architecture",
        "Microsoft Azure Cloud Infrastructure",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://rajkamalgowda.dev/#website",
      url: "https://rajkamalgowda.dev",
      name: "Quicksilver — Rajkamal B Gowda Portfolio Atelier",
      publisher: {
        "@id": "https://rajkamalgowda.dev/#person",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" data-theme="light">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  document.documentElement.classList.remove('dark');
                  document.documentElement.setAttribute('data-theme', 'light');
                  localStorage.removeItem('kairos_theme');
                } catch (e) {}
              })();
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-body bg-porcelain text-graphite-900 min-h-screen selection:bg-silver-300 selection:text-graphite-900">
        {/* Accessible Skip Link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 z-50 px-4 py-2 bg-graphite-900 text-white rounded-lg font-mono text-xs shadow-lg outline-none ring-2 ring-signal"
        >
          Skip to main content
        </a>

        <QualityDetector />
        <MercuryMeltTransition />
        <CommandPalette />
        <LenisScrollProvider>
          <main id="main-content">{children}</main>
        </LenisScrollProvider>
      </body>
    </html>
  );
}
