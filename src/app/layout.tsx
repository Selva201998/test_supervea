import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Inter } from "next/font/google";
import { Toaster } from "sonner";
import { cn } from "@/lib/utils";
const InterFont = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
  preload: true,
});
export const metadata: Metadata = {
  metadataBase: new URL("https://supervea.com"),
  title: {
    default: "Supervea - AI-Powered Virtual Executive Assistant",
    template: "%s | Supervea",
  },
  description:
    "Meet Supervea - Your trusted AI-powered virtual executive assistant that smartly manages your daily fragmented tasks. Reduce admin by 50%, reclaim 5 hours weekly, and achieve 80% of your goals with intelligent task management, strategic insights, and seamless scheduling.",
  keywords: [
    "AI assistant",
    "virtual assistant",
    "executive assistant",
    "productivity",
    "task management",
    "calendar scheduling",
    "email management",
    "travel planning",
    "goal tracking",
    "automation",
  ],
  authors: [{ name: "Supervea Team" }],
  creator: "Supervea Team",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://supervea.com",
    title: "Supervea - AI-Powered Virtual Executive Assistant",
    description:
      "Reduce your admin by up to 50% and reclaim 5 hours of your time every week with Supervea's intelligent AI assistant.",
    siteName: "Supervea",
  },
  twitter: {
    card: "summary_large_image",
    title: "Supervea - AI-Powered Virtual Executive Assistant",
    description:
      "Reduce your admin by up to 50% and reclaim 5 hours of your time every week with Supervea's intelligent AI assistant.",
    creator: "@supervea",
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
  icons: [
    { rel: "icon", type: "image/x-icon", url: "/favicon/favicon.png" },
    {
      rel: "icon",
      type: "image/png",
      sizes: "96x96",
      url: "/favicon/favicon-96x96.png",
    },
    {
      rel: "apple-touch-icon",
      sizes: "180x180",
      url: "/favicon/apple-touch-icon.png",
    },
  ],
  manifest: "/favicon/site.webmanifest",
};
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1.0,
  maximumScale: 1.0,
  userScalable: false,
  viewportFit: "cover",
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "white" },
    { media: "(prefers-color-scheme: dark)", color: "black" },
  ],
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Supervea",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: "https://supervea.com",
    description:
      "AI-powered virtual executive assistant for task management, scheduling, email management, goal tracking, and workflow automation.",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    publisher: {
      "@type": "Organization",
      name: "Supervea",
      url: "https://supervea.com",
    },
  };
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Supervea",
    url: "https://supervea.com",
    logo: "https://supervea.com/favicon/favicon.png",
  };
  return (
    <html lang="en" suppressHydrationWarning>
      {" "}
      <head>
        {" "}
        <link
          rel="icon"
          type="image/png"
          sizes="96x96"
          href="/favicon/favicon-96x96.png"
        />{" "}
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/favicon/apple-touch-icon.png"
        />{" "}
        <meta name="apple-mobile-web-app-title" content="Supervea" />{" "}
        <link rel="manifest" href="/favicon/site.webmanifest" />{" "}
        <meta name="theme-color" content="#ffffff" />{" "}
      </head>{" "}
      <body className={cn("antialiased", InterFont.className)}>
        {" "}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([structuredData, organizationSchema]),
          }}
        />{" "}
        <main>
          {" "}
          {children}{" "}
          <Toaster
            closeButton
            expand={false}
            position="bottom-center"
            richColors
            theme="light"
            visibleToasts={3}
          />{" "}
        </main>{" "}
      </body>{" "}
    </html>
  );
}
