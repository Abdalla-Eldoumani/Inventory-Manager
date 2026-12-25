import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { ToasterProvider } from "@/components/toaster-provider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Inventory Management System",
  description: "Track your inventory with ease",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
      <html lang="en" suppressHydrationWarning>
        <body className={inter.className}>
          <AuthProvider>
            <ToasterProvider />
            {children}
            <footer className="space-x-4 p-4 text-center">
              <a className="underline" href="https://abdallaeldoumani.com">Made by Abdalla Eldoumani</a>
              <a className="underline" href="https://github.com/Abdalla-Eldoumani/Inventory-Manager">Source</a>
            </footer>
          </AuthProvider>
        </body>
      </html>
  )
}