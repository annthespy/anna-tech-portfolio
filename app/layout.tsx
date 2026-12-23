import type { Metadata, Viewport } from "next";
import "./globals.css";

const title = "Anna Makagonov — Lead Software Engineer";
const description =
  "Lead Software Engineer at MSG Entertainment. Built thesphere.com from 0 to 1 and leads technical design for msg.com.";

export const metadata: Metadata = {
  metadataBase: new URL("https://annthe.dev"),
  title: {
    default: title,
    template: "%s — Anna Makagonov",
  },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title: {
      default: title,
      template: "%s — Anna Makagonov",
    },
    description,
    url: "/",
    siteName: "Anna Makagonov",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og",
        width: 1200,
        height: 630,
        alt: title,
      },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#050506",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
