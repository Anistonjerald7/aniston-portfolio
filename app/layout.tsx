import type { Metadata } from "next";
import { Anton, Courier_Prime } from "next/font/google";
import "./globals.css";
import ClientLayout from "../components/ClientLayout";

const anton = Anton({
  weight: "400",
  variable: "--font-anton",
  subsets: ["latin"],
});

const courierPrime = Courier_Prime({
  weight: ["400", "700"],
  variable: "--font-courier",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Aniston Jerald | Filmmaker & Writer",
  description: "Cinematic Portfolio of M. Aniston Jerald.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${courierPrime.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-[#0a0a0a] text-[#ededed] overflow-x-hidden font-mono cursor-none">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
