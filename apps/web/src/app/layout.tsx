import type { Metadata } from 'next';
import { Cormorant_Garamond, Inter, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-jakarta' });
const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-serif-luxury',
});

export const metadata: Metadata = {
  title: {
    default: 'SOLVÉRAN® Global Realty Group — A New Standard in Real Estate',
    template: '%s | SOLVÉRAN® Global Realty Group',
  },
  description:
    'SOLVÉRAN® Global Realty Group (Akul Dravin Realty OS) — Buy, Sell, Rent, Invest & Manage. Launching 1 Jan 2027 with RERA/DLD verified estates, 4D Glass Digital Twins, and Autonomous AI.',
  keywords: [
    'SOLVÉRAN Global Realty Group',
    'A New Standard in Real Estate',
    'Luxury Real Estate',
    'Dubai Luxury Villas',
    'Mumbai Sea-View Penthouses',
    '4D Digital Twin',
    'Akul Dravin Realty',
  ],
  openGraph: {
    title: 'SOLVÉRAN® Global Realty Group — A New Standard in Real Estate',
    description: 'BUY | SELL | RENT | INVEST | MANAGE — One Global AI Real Estate OS.',
    type: 'website',
    locale: 'en_US',
    siteName: 'SOLVÉRAN® Global Realty Group',
  },
  manifest: '/manifest.webmanifest',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'SOLVÉRAN® Global Realty Group',
      url: 'https://solveran.akuldravin.com',
      email: 'info@solveran.akuldravin.com',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'F1-01, Noida Sector 15',
        addressLocality: 'Noida',
        addressRegion: 'Uttar Pradesh',
        postalCode: '201301',
        addressCountry: 'IN',
      },
      description:
        'A New Standard in Real Estate — Buy, Sell, Rent, Invest & Manage across India, UAE, UK, and USA with RERA/DLD verification and 4D Glass Digital Twins.',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What is SOLVÉRAN® Global Realty Group?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'SOLVÉRAN® Global Realty Group is a Global AI Real Estate Operating System offering RERA and DLD verified Ready-to-Move homes, 4D Glass Digital Twins, AI Valuation, automated Email/WhatsApp/Voice concierge, and multi-country investment intelligence across India, UAE, UK, and USA.',
          },
        },
        {
          '@type': 'Question',
          name: 'How does SOLVÉRAN® verify properties?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Every listing displays 4 independent status axes: Availability, Authority Verification (RERA/DLD/EPC/RESO), Construction Progress, and Ownership.',
          },
        },
      ],
    },
  ];

  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable} ${cormorant.variable}`}>
      <body className="antialiased selection:bg-[#C89B3C]/30 selection:text-[#0D0F14]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
