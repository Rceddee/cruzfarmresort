import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cruz's Farm Private Resort | Angat, Bulacan",
  description: "Experience a peaceful private resort getaway at Cruz's Farm Private Resort in Libis na Malaki, Angat, Bulacan. Enjoy our adult and kiddie pools, pavilion, gazebo, free videoke, and more. Book your stay today!",
  keywords: "Cruz Farm Resort, private resort Bulacan, resort Angat Bulacan, swimming pool resort, day tour Bulacan",
  openGraph: {
    title: "Cruz's Farm Private Resort",
    description: "Your perfect private resort escape in Angat, Bulacan.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
