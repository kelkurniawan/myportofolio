import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Michael — QA Engineer & Full-Stack Developer",
  description:
    "Portfolio of Michael Kurniawan — Quality Assurance Engineer, Full-Stack Developer, and AI-Augmented Builder based in Jakarta, Indonesia.",
  keywords: ["QA Engineer", "Full-Stack Developer", "React", "Next.js", "FastAPI", "AI", "Jakarta"],
  openGraph: {
    title: "Michael — QA Engineer & Full-Stack Developer",
    description: "Portfolio of Michael Kurniawan — QA Engineer, Full-Stack Developer, and AI-Augmented Builder.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="min-h-screen antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange={false}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
