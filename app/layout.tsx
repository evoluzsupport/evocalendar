import './globals.css';
import type { ReactNode } from 'react';
import { Inter, Roboto_Slab } from 'next/font/google';

// Inter for the interface; Roboto Slab matches the slab lettering of the OneCalendar logo and is used for headings.
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const slab = Roboto_Slab({ subsets: ['latin'], variable: '--font-slab', display: 'swap' });

export const metadata = { title: 'OneCalendar', description: 'All your meetings from every email account, in one calendar' };
export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en" className={`${inter.variable} ${slab.variable}`}><body>{children}</body></html>;
}
