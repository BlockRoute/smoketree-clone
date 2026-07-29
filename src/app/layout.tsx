import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://smoketreehomesrva.com"),
  title: "Smoketree Homes for Sale North Chesterfield VA | Galen Parker Real Estate",
  description:
    "Find homes for sale in Smoketree, North Chesterfield, VA. Local real estate expert Galen Parker specializes in Smoketree neighborhood properties. Browse listings, open houses, and community insights.",
  keywords:
    "Smoketree homes for sale, North Chesterfield real estate, Galen Parker realtor, Smoketree neighborhood, Virginia homes, Midlothian area real estate, Chesterfield County homes",
  authors: [{ name: "Galen Parker" }],
  openGraph: {
    title:
      "Smoketree Homes for Sale North Chesterfield VA | Galen Parker Real Estate",
    description:
      "Find homes for sale in Smoketree, North Chesterfield, VA. Local real estate expert Galen Parker specializes in Smoketree neighborhood properties.",
    type: "website",
    locale: "en_US",
    images: ["/images/galen-parker.png"],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Smoketree Homes for Sale North Chesterfield VA | Galen Parker Real Estate",
    description:
      "Find homes for sale in Smoketree, North Chesterfield, VA. Local real estate expert Galen Parker.",
    images: ["/images/galen-parker.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="antialiased">
      <body>{children}</body>
    </html>
  );
}
