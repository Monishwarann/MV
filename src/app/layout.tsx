import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { CustomCursor } from "@/components/CustomCursor";
import { Preloader } from "@/components/Preloader";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: {
    default: "MV Technologies — Building Tomorrow's Technology. Today.",
    template: "%s | MV Technologies",
  },
  description:
    "MV Technologies is a full-service software development and AI technology company delivering custom software, web & mobile apps, .NET, Microsoft BI, database engineering, and cloud solutions.",
  keywords: [
    "Software Development Company",
    "AI Development Services",
    "Mobile App Development",
    "Website Development",
    "Custom Software Solutions",
    "Enterprise Software Development",
    "Web Application Development",
    "AI Solutions",
  ],
  icons: {
    icon: "/logo/Favicon.png",
    shortcut: "/logo/Favicon.png",
    apple: "/logo/Favicon.png",
  },
  metadataBase: new URL("https://MVtechnologies.com"),
  openGraph: {
    title: "MV Technologies — Innovate. Develop. Transform.",
    description:
      "Full-service software engineering, AI development, enterprise platforms, and cloud transformation.",
    type: "website",
    images: [{ url: "/mv-logo.png", width: 1200, height: 880, alt: "MV Technologies" }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "MV Technologies",
    description:
      "Full-service software development, AI solutions, web & mobile applications, and cloud engineering company.",
    url: "https://MVtechnologies.com",
    logo: "https://MVtechnologies.com/mv-logo.png",
    slogan: "Innovate. Develop. Transform.",
  };

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} dark antialiased`}
    >
      <body className="min-h-screen bg-[#050505] text-white selection:bg-[#FFFFFF]/35 selection:text-white flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <CustomCursor />
        <Preloader />
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
