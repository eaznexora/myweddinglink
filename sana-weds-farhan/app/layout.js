import './globals.css';

export const metadata = {
  metadataBase: new URL('https://myweddinglink.in'),
  title: 'Safa weds Farhan - Nikah & Reception',
  description:
    'Saturday, 9 Jan 2027 • Nikah Ceremony: After Zuhr Salah (Madrasa Islamia Taloja) • Reception Ceremony: 7:00 PM till Midnight (Pada11 Maidan, Sector 37, Taloja, Panvel)',
  openGraph: {
    url: 'https://myweddinglink.in/sana-weds-farhan',
    title: 'Safa weds Farhan - Nikah & Reception',
    description:
      'Saturday, 9 Jan 2027 • Nikah Ceremony: After Zuhr Salah (Madrasa Islamia Taloja) • Reception Ceremony: 7:00 PM till Midnight (Pada11 Maidan, Sector 37, Taloja, Panvel)',
    type: 'website',
    images: [
      {
        url: 'https://myweddinglink.in/sana-weds-farhan/assets/images/link-preview.jpeg',
        width: 428,
        height: 661,
        type: 'image/jpeg',
        alt: 'Safa weds Farhan — Nikah & Reception Ceremony',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Safa weds Farhan - Nikah & Reception',
    description:
      'Saturday, 9 Jan 2027 • Nikah Ceremony: After Zuhr Salah (Madrasa Islamia Taloja) • Reception Ceremony: 7:00 PM till Midnight (Pada11 Maidan, Sector 37, Taloja, Panvel)',
    images: ['https://myweddinglink.in/sana-weds-farhan/assets/images/link-preview.jpeg'],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
