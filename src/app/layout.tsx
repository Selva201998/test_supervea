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
        default: "Supervea - AI Workflow Intelligence Platform",
        template: "%s | Supervea",
    },
    description:
        "Supervea is an AI-Native Workflow Intelligence platform. Streamline workflows, automate operations, and coordinate intelligent execution across your tools, teams, and AI systems.",

    keywords: [
        "AI workflow intelligence",
        "workflow automation",
        "intelligent execution",
        "AI orchestration",
        "managed AI agents",
        "workflow governance",
        "process automation",
        "operational coordination",
        "unified AI runtime",
        "AI engineering workflows",
    ],

    authors: [{ name: "Supervea Team" }],
    creator: "Supervea Team",

    openGraph: {
        type: "website",
        locale: "en_US",
        url: "https://supervea.com",
        title: "Supervea - AI Workflow Intelligence Platform",
        description:
            "Turn complexity into intelligent execution. Streamline workflows, automate operations, and coordinate work across your tools, teams, and AI systems.",
        siteName: "Supervea",
    },

    twitter: {
        card: "summary_large_image",
        title: "Supervea - AI Workflow Intelligence Platform",
        description:
            "Turn complexity into intelligent execution. Streamline workflows, automate operations, and coordinate work across your tools, teams, and AI systems.",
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
        {
            rel: "icon",
            type: "image/x-icon",
            url: "/favicon/favicon.png",
        },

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

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" suppressHydrationWarning>
            <head>
                <link href="/favicon/favicon-96x96.png" rel="icon" sizes="96x96" type="image/png" />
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
