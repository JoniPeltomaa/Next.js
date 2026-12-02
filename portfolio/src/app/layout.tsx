import type { Metadata } from "next";
import { Montserrat, Geist } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Toaster } from "@/components/ui/sonner"

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const montserrat = Montserrat ({
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Joni Peltomaa",
  description: "A personal website built with Next.js , Tailwind CSS and subapase",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", montserrat.className, "font-sans", geist.variable)}
    >
      <body cz-shortcut-listen="true" className="min-h-full flex flex-col">{children}<Toaster position="top-right" /></body>
    </html>
  );
}
