import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "SRIYOGESH B | Java Spring Boot Developer",
  description:
    "Portfolio of SRIYOGESH B - Java Spring Boot Developer building robust backend solutions with a focus on scalability and performance.",
  keywords: [
    "Java Developer",
    "Spring Boot",
    "Backend Developer",
    "Portfolio",
    "SRIYOGESH B",
  ],
  openGraph: {
    title: "SRIYOGESH B | Java Spring Boot Developer",
    description:
      "Building robust backend solutions with a focus on scalability and performance",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${poppins.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
