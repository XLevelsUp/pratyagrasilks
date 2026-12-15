import type { Metadata } from "next";
import { Playfair_Display, Inter, Jost } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@kandangi/auth/context";
import { Toaster } from "react-hot-toast";

const playfair = Playfair_Display({
    subsets: ["latin"],
    variable: "--font-playfair",
    display: "swap",
});

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter",
    display: "swap",
});

const jost = Jost({
    subsets: ["latin"],
    variable: "--font-jost",
    display: "swap",
});

export const metadata: Metadata = {
    title: "Kandangi Sarees — Admin",
    robots: { index: false, follow: false },
    icons: {
        icon: [
            { url: "/logo.svg", type: "image/svg+xml" },
            { url: "/logo.png", type: "image/png", sizes: "512x512" },
        ],
        shortcut: "/favicon.svg",
    },
};

// No cart, wishlist, header, footer or analytics — the back office doesn't need them
export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className={`${playfair.variable} ${inter.variable} ${jost.variable}`}>
            <body className="antialiased">
                <AuthProvider>{children}</AuthProvider>
                <Toaster position="top-right" />
            </body>
        </html>
    );
}
