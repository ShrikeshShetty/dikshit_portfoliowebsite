import { Outfit } from 'next/font/google';
import './globals.css';

const outfit = Outfit({ 
  subsets: ['latin'],
  variable: '--font-outfit',
  weight: ['300', '400', '500', '600', '700']
});

export const metadata = {
  title: 'Dikshit Shetty - Portfolio',
  description: 'Portfolio of Dikshit Shetty, B.COM Graduate in Finance & Accounting',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${outfit.variable} font-sans antialiased bg-[#0f172a] text-slate-100 selection:bg-blue-500/30`}>
        {children}
      </body>
    </html>
  );
}
