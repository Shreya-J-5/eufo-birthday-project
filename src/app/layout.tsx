import type { Metadata } from 'next';
import { Dancing_Script, Nunito, Pacifico, Poppins } from 'next/font/google';
import './globals.css';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-poppins',
});

const nunito = Nunito({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-nunito',
});

const pacifico = Pacifico({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-pacifico',
});

const dancing = Dancing_Script({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dancing',
});

export const metadata: Metadata = {
  title: 'Happy Birthday 💖 A Little Pink Universe',
  description: 'A magical birthday celebration crafted with love, memories, games, gifts, and sparkles.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} ${nunito.variable} ${pacifico.variable} ${dancing.variable}`}>
      <body className="font-poppins antialiased">{children}</body>
    </html>
  );
}
