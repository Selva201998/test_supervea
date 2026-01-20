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
        { rel: "icon", url: "/favicon/favicon.ico" },
        {
            rel: "apple-touch-icon",
            sizes: "180x180",
            url: "/favicon/apple-touch-icon.png",
        },
        {
            rel: "icon",
            type: "image/png",
            sizes: "96x96",
            url: "/favicon/favicon-96x96.png",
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
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html className="" lang="en" suppressHydrationWarning>
            <head>
                <link href="/favicon/favicon-96x96.png" rel="icon" sizes="96x96" type="image/png" />
                <link href="/favicon/favicon.svg" rel="icon" type="image/svg+xml" />
                <link href="/favicon/favicon.ico" rel="shortcut icon" />
                <link href="/favicon/apple-touch-icon.png" rel="apple-touch-icon" sizes="180x180" />
                <meta content="Supervea" name="apple-mobile-web-app-title" />
                <link href="/favicon/site.webmanifest" rel="manifest" />
                <meta content="#ffffff" name="theme-color" />
            </head>
            <body className={cn("antialiased", InterFont.className)}>
                <main>
                    {children}
                    <Toaster
                        closeButton
                        expand={false}
                        position="bottom-center"
                        richColors
                        theme="light"
                        visibleToasts={3}
                    />
                </main>
            </body>
        </html>
    );
}
