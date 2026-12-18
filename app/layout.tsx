import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'FOUYE Hotel | Luxury Stay in Oye-Ekiti, Ekiti State',
  description: 'Discover FOUYE Hotel in Oye-Ekiti, Ekiti State. Enjoy a comfortable luxury stay with a swimming pool, restaurant, gym, conference facilities and WhatsApp reservations.',
  openGraph: { title: 'FOUYE Hotel | Oye-Ekiti', description: 'A more considered way to stay. Discover comfort, hospitality and thoughtful facilities at FOUYE Hotel.', type: 'website' },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
