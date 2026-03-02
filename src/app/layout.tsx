import type { Metadata } from "next";
import { Roboto, Oswald } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Olympia Gym | Affordable Fitness from ₹600/Month | Nagaroor & Kazhakkootam",
  description:
    "Join Thiruvananthapuram's Best Value Gym — From Just ₹600/Month with NO Admission Fee. Professional fitness training at prices everyone can afford. Certified Trainers, Modern Equipment, 2 Locations.",
  keywords:
    "affordable gym Thiruvananthapuram, gym Nagaroor, cheap gym Trivandrum, no admission fee gym, Olympia Gym, gym Kazhakkootam, couple gym membership, certified trainers gym",
  openGraph: {
    title: "Olympia Gym | Affordable Fitness from ₹600/Month",
    description:
      "Professional fitness training at prices everyone can afford. Certified Trainers, Modern Equipment. No Admission Fee.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${roboto.variable} ${oswald.variable} antialiased bg-brand-black text-white`}
      >
        <Header />
        <main>{children}</main>
        <Footer />
        <FloatingButtons />
      </body>
    </html>
  );
}
