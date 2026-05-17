import type { Metadata } from "next";

import "./globals.css";

import LoginModal from "@/components/LoginModal";
import RegisterModal from "@/components/RegisterModal";

export const metadata: Metadata = {
  title: "Airbnb Clone",
  description: "Airbnb Frontend Clone",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <LoginModal />
        <RegisterModal />

        {children}
      </body>
    </html>
  );
}
