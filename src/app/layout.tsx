import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL('https://cruzfarmresort.vercel.app'),
  title: "Cruz's Farm Private Resort | Angat, Bulacan",
  description: "Experience a peaceful private resort getaway at Cruz's Farm Private Resort in Libis na Malaki, Angat, Bulacan. Enjoy our adult and kiddie pools, pavilion, gazebo, free videoke, and more. Book your stay today!",
  keywords: "Cruz Farm Resort, private resort Bulacan, resort Angat Bulacan, swimming pool resort, day tour Bulacan",
  openGraph: {
    title: "Cruz's Farm Private Resort - Your Perfect Getaway",
    description: "Experience a peaceful private resort getaway with exclusive pools, pavilion, and free videoke in Angat, Bulacan.",
    type: "website",
    url: "https://cruzfarmresort.vercel.app",
    siteName: "Cruz's Farm Private Resort",
    images: [
      {
        url: '/img/POOLWITHCHAIRS.jpg',
        width: 1200,
        height: 630,
        alt: "Cruz's Farm Private Resort Pool Area",
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Cruz's Farm Private Resort",
    description: "Your perfect private resort escape in Angat, Bulacan.",
    images: ['/img/POOLWITHCHAIRS.jpg'],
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
