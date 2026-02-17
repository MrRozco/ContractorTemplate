import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "../styles/main.scss";
import Navbar from "./components/global/Navbar";
import Footer from "./components/global/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BuildCo - Construction & Building Services",
  description: "Professional construction and building services. We build your dreams with quality and excellence.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.variable}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
