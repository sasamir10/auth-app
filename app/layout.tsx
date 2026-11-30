import type { Metadata } from "next";
import { Toaster } from "react-hot-toast";
import "./globals.css";

export const metadata: Metadata = {
    title: "Auth Lab",
    description:
        "A hands-on authentication learning app powered by Better Auth and MongoDB.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html lang="en" className="h-full antialiased">
            <body className="min-h-full flex flex-col">
                {children}
                <Toaster
                    position="top-right"
                    toastOptions={{ duration: 4000 }}
                />
            </body>
        </html>
    );
}
