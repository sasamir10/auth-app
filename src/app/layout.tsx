import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "react-hot-toast";

export const metadata: Metadata = {
  title: "Auth Lab — Authentication, made understandable",
  description: "A hands-on authentication learning app powered by Better Auth and MongoDB.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">{children}<Toaster position="top-right" toastOptions={{ duration: 4000 }} /></body>
    </html>
  );
}
