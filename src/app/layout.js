import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000")
  ),
  title: "the designs i have made",
  description: "Sumit - fedup studio",
  openGraph: {
    title: "the designs i have made",
    description: "Sumit - fedup studio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "the designs i have made - Sumit - fedup studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "the designs i have made",
    description: "Sumit - fedup studio",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#ffffff]">
        {children}
      </body>
    </html>
  );
}
