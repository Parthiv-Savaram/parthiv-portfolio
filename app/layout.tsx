import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Parthiv Savaram | Premium Web Portfolio",
  description:
    "Final-year Data Analysis student at the University of Messina creating premium websites, dashboards, and interactive digital experiences.",
  openGraph: {
    title: "Parthiv Savaram | Designing Digital Experiences at the Highest Standard",
    description:
      "A futuristic professional portfolio for web design, data analysis, frontend development, and 3D web experiences.",
    type: "website"
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#040711"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-ink font-sans text-pearl antialiased">{children}</body>
    </html>
  );
}
