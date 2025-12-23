import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

import { ChatProvider } from "@/components/chat/chat-context";
import { Chatbot } from "@/components/chat/chatbot";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "JoseOne - AI-Powered SEO Services",
    description: "Get your business on Google's first page with JoseOne's AI-driven SEO strategies.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className={inter.className}>
                <ThemeProvider
                    attribute="class"
                    defaultTheme="system"
                    enableSystem
                    disableTransitionOnChange
                >
                    <ChatProvider>
                        <div className="flex min-h-screen flex-col">
                            <Navbar />
                            <main className="flex-1">{children}</main>
                            <Footer />
                            <Chatbot />
                        </div>
                    </ChatProvider>
                </ThemeProvider>
            </body>
        </html>
    );
}
