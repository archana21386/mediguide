import type { Metadata } from 'next';
import './globals.css';
import Header from './components/Header';
import Footer from './components/Footer';
import MedicalDisclaimer from './components/MedicalDisclaimer';

export const metadata: Metadata = {
  title: 'MediGuide - Healthcare Education Platform',
  description: 'Educational information about medicines, health conditions, and wellness guidance. Always consult a healthcare professional before taking any medication.',
  keywords: 'medicines, health conditions, medical information, healthcare education, wellness',
  authors: [{ name: 'MediGuide Team' }],
  openGraph: {
    title: 'MediGuide - Healthcare Education',
    description: 'Educational medicine and health information platform',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MediGuide',
    description: 'Healthcare Education Platform',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="bg-white text-gray-900">
        <Header />
        <MedicalDisclaimer />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
