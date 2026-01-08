import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { siteConfig } from '@/lib/content';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.agencyName} - Digital Marketing Agency for Indonesian UMKM`,
    template: `%s | ${siteConfig.agencyName}`
  },
  description: 'SakuScale helps Indonesian small businesses and growing brands get more customers, increase revenue, and build lasting online presence through proven digital strategies. SEO, Google Ads, Social Media, and GEO for AI optimization.',
  keywords: [
    'digital marketing Indonesia',
    'UMKM marketing',
    'SEO Indonesia',
    'Google Ads Indonesia',
    'social media marketing',
    'GEO for AI',
    'Jakarta digital agency',
    'Bandung marketing',
    'Surabaya SEO',
    'Bali digital marketing',
    'Indonesian business growth',
    'online marketing Indonesia'
  ],
  authors: [{ name: siteConfig.agencyName }],
  creator: siteConfig.agencyName,
  publisher: siteConfig.agencyName,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(siteConfig.website),
  alternates: {
    canonical: '/',
    languages: {
      'en-US': '/en',
      'id-ID': '/id',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    alternateLocale: ['en_US'],
    url: siteConfig.website,
    title: `${siteConfig.agencyName} - Digital Marketing Agency for Indonesian UMKM`,
    description: 'Grow your Indonesian business with data-driven digital marketing. SEO, Google Ads, Social Media, and AI optimization for UMKM and growing brands.',
    siteName: siteConfig.agencyName,
    images: [
      {
        url: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/16e4e00e-cac6-4069-960c-a84254750627.png',
        width: 1200,
        height: 630,
        alt: `${siteConfig.agencyName} - Digital Marketing for Indonesian Businesses`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.agencyName} - Digital Marketing Agency for Indonesian UMKM`,
    description: 'Grow your Indonesian business with data-driven digital marketing. SEO, Google Ads, Social Media, and AI optimization.',
    images: ['https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/9df79be7-20ef-4a94-a7a9-4bad80f04ff1.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
    yandex: 'your-yandex-verification-code',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* JSON-LD Schema Markup */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": `${siteConfig.website}/#organization`,
                  "name": siteConfig.agencyName,
                  "url": siteConfig.website,
                  "logo": {
                    "@type": "ImageObject",
                    "url": `${siteConfig.website}/logo.png`,
                    "width": 200,
                    "height": 60
                  },
                  "contactPoint": {
                    "@type": "ContactPoint",
                    "telephone": siteConfig.whatsapp,
                    "contactType": "customer service",
                    "availableLanguage": ["English", "Indonesian"]
                  },
                  "sameAs": [
                    siteConfig.social.instagram,
                    siteConfig.social.linkedin,
                    siteConfig.social.facebook,
                    siteConfig.social.tiktok
                  ]
                },
                {
                  "@type": "LocalBusiness",
                  "@id": `${siteConfig.website}/#localbusiness`,
                  "name": siteConfig.agencyName,
                  "image": `${siteConfig.website}/logo.png`,
                  "telephone": siteConfig.whatsapp,
                  "email": siteConfig.email,
                  "address": {
                    "@type": "PostalAddress",
                    "addressCountry": "ID",
                    "addressRegion": "Jakarta"
                  },
                  "geo": {
                    "@type": "GeoCoordinates",
                    "latitude": -6.2088,
                    "longitude": 106.8456
                  },
                  "url": siteConfig.website,
                  "priceRange": "$$",
                  "areaServed": siteConfig.serviceAreas.map(area => ({
                    "@type": "City",
                    "name": area
                  }))
                },
                {
                  "@type": "WebSite",
                  "@id": `${siteConfig.website}/#website`,
                  "url": siteConfig.website,
                  "name": siteConfig.agencyName,
                  "description": "Digital marketing agency for Indonesian UMKM and growing brands",
                  "publisher": {
                    "@id": `${siteConfig.website}/#organization`
                  },
                  "potentialAction": {
                    "@type": "SearchAction",
                    "target": {
                      "@type": "EntryPoint",
                      "urlTemplate": `${siteConfig.website}/search?q={search_term_string}`
                    },
                    "query-input": "required name=search_term_string"
                  }
                },
                {
                  "@type": "Service",
                  "serviceType": "Digital Marketing",
                  "provider": {
                    "@id": `${siteConfig.website}/#organization`
                  },
                  "areaServed": {
                    "@type": "Country",
                    "name": "Indonesia"
                  },
                  "hasOfferCatalog": {
                    "@type": "OfferCatalog",
                    "name": "Digital Marketing Services",
                    "itemListElement": [
                      {
                        "@type": "Offer",
                        "itemOffered": {
                          "@type": "Service",
                          "name": "SEO Optimization",
                          "description": "Search engine optimization for Indonesian businesses"
                        }
                      },
                      {
                        "@type": "Offer",
                        "itemOffered": {
                          "@type": "Service",
                          "name": "Google Ads Management",
                          "description": "Targeted advertising campaigns for lead generation"
                        }
                      },
                      {
                        "@type": "Offer",
                        "itemOffered": {
                          "@type": "Service",
                          "name": "Social Media Marketing",
                          "description": "Instagram, Facebook, and TikTok marketing for brands"
                        }
                      },
                      {
                        "@type": "Offer",
                        "itemOffered": {
                          "@type": "Service",
                          "name": "GEO for AI",
                          "description": "Optimization for AI-powered search engines and voice assistants"
                        }
                      }
                    ]
                  }
                }
              ]
            })
          }}
        />
        

        
        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        
        {/* Viewport and mobile optimization */}
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <meta name="theme-color" content="#000000" />
        
        {/* Performance hints */}
        <link rel="dns-prefetch" href="//fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={`${inter.className} antialiased bg-white text-gray-900`}>
        <div className="min-h-screen">
          {children}
        </div>
      </body>
    </html>
  );
}