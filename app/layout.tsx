import type { Metadata } from "next";
import { Sora, Inter } from "next/font/google";
import "./globals.css";
import FloatingButton from "@/components/FloatingButton";

const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sora",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = "https://www.vitalcoretherapy.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "VitalCore Physical Therapy | Expert, Compassionate Rehabilitation Care",
    template: "%s | VitalCore Physical Therapy",
  },
  description:
    "VitalCore Physical Therapy offers expert, personalized rehabilitation for every age and stage of recovery — from sports injuries and post-surgical care to pediatric and geriatric therapy. Book your consultation today.",
  keywords: [
    "physical therapy",
    "physiotherapy clinic",
    "rehabilitation services",
    "sports injury recovery",
    "pediatric physical therapy",
    "geriatric physical therapy",
    "pain management therapy",
    "dry needling",
  ],
  openGraph: {
    title: "VitalCore Physical Therapy | Your Path to Better Health Starts Here",
    description:
      "Expert care, personalized treatment plans, and compassionate rehabilitation services for every stage of life.",
    url: siteUrl,
    siteName: "VitalCore Physical Therapy",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "VitalCore Physical Therapy",
    description:
      "Expert care, personalized treatment plans, and compassionate rehabilitation services.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${sora.variable} ${inter.variable}`}>
      <body className="font-body bg-warmwhite text-charcoal-800 antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
        <FloatingButton />
      </body>
    </html>
  );
}
