import { Manrope } from 'next/font/google';
import './globals.css';

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL('https://thinkerva.com'),
  title: 'Thinkerva.com | AI & Technology Consulting — Dr. Naveed Iqbal',
  description: 'Thinkerva.com — Led by Dr. Naveed Iqbal. Global AI & Technology Consulting, Business Transformation, Aviation, Automotive & FinTech Solutions.',
  keywords: 'Thinkerva, Dr. Naveed Iqbal, AI Consultant, Technology Consulting, Systems Architect, Business Transformation, FinTech, Aviation, Automotive',
  openGraph: {
    title: 'Thinkerva.com | AI & Technology Consulting — Dr. Naveed Iqbal',
    description: 'Thinkerva — Global consulting firm led by Dr. Naveed Iqbal. AI, Engineering, Business Transformation for Governments, Enterprises & Startups.',
    url: 'https://thinkerva.com',
    siteName: 'Thinkerva.com',
    images: ['/naveed.jpg'],
  },
};

// Applies the saved theme before first paint so light mode never flashes dark.
const themeScript = `try{var t=localStorage.getItem('theme');if(t)document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark" className={manrope.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <noscript><style>{'.reveal,.timeline-item.reveal{opacity:1;transform:none}'}</style></noscript>
      </head>
      <body>{children}</body>
    </html>
  );
}
