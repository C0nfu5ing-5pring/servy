import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Servy",
  description:
    "My Dashboard that shows information related to my Raspberry Pi 5",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
