import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Auth Lab",
    description:
        "A hands-on authentication learning app powered by Better Auth and MongoDB.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html lang="en" className="h-full antialiased">
            <body className="min-h-screen bg-white text-slate-900">
                {children}
            </body>
        </html>
    );
}
