import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ShopVibe - Modern E-commerce Store',
  description: 'Discover your next favorite product on ShopVibe. Fast shipping, great prices, and amazing quality. Built with Next.js and UI/UX Pro Max design system.',
  keywords: ['e-commerce', 'shopping', 'products', 'store'],
  viewport: 'width=device-width, initial-scale=1.0',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900 antialiased">
        {children}
      </body>
    </html>
  );
}
