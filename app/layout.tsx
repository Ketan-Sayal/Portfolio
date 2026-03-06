import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import LightRays from "../components/LightRays";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Portfolio",
  description: "My personal portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`dark min-h-screen flex overflow-x-hidden flex-col gap-1 ${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar/>
        <div className="absolute top-0 inset-0  min-h-screen min-w-screen">
          <LightRays
            raysOrigin="top-center"
            raysColor="#2563EB"
            raysSpeed={1}
            lightSpread={0.5}
            rayLength={2}
            followMouse={true}
            mouseInfluence={0.1}
            noiseAmount={0}
            distortion={0}
            className="custom-rays"
            pulsating={false}
            fadeDistance={1}
            saturation={1}

        />
        </div>
        {children}
        <Footer/>
      </body>
    </html>
  );
}
