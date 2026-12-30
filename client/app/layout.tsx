import type { Metadata } from "next";
import { Geist, Geist_Mono, Public_Sans } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "@/components/providers/theme-provider";
import QueryProvider from "@/components/providers/query-provider";
import { Analytics } from "@vercel/analytics/next";

const publicSans = Public_Sans({subsets:['latin'],variable:'--font-sans'});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DevPilot | GitHub Dashboard & Developer Productivity Platform",
  description:
    "DevPilot is a developer productivity platform that helps developers manage GitHub repositories, track development activity, and streamline their workflow from a unified dashboard.",
  applicationName: "DevPilot",

  authors: [{ name: "Pranchal Singh" }],

  creator: "Pranchal Singh",

  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "MKDfgqJUWHi3fCqt47ly4BRcVbCj8nqOpe1sbp4Ci78",
  },
  openGraph: {
    title: "DevPilot | Your Developer Productivity Companion",
    description:
      "Manage GitHub repositories and streamline your development workflow with DevPilot.",
    siteName: "DevPilot",
    type: "website",
    locale: "en_US",
  },

  twitter: {
    card: "summary_large_image",
    title: "DevPilot | Developer Productivity Platform",
    description:
      "Manage repositories and simplify your GitHub workflow.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", geistSans.variable, geistMono.variable, "font-sans", publicSans.variable)}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <QueryProvider>
        <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            {children}
          </ThemeProvider>
          </QueryProvider>
        <Analytics />
      </body>
    </html>
  );
}
