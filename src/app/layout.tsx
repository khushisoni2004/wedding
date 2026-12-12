import type { Metadata } from 'next'; import './globals.css';
export const metadata: Metadata = { title:'Riya & Krish · A Royal Celebration', description:'A royal wedding invitation in motion.' };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html> }
