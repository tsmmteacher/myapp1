import { Itim, Reem_Kufi } from 'next/font/google'
import "../globals.css";

const itim = Itim({ 
  weight: '400',
  subsets: ['latin'],
  variable: '--font-titre',
})

const reemKufi = Reem_Kufi({ 
  weight: ['400', '700'],
  subsets: ['arabic'],
  variable: '--font-arabe',
})

export default function ClientsLayout({ children }) {
  return (
    <html lang="fr" className={`${itim.variable} ${reemKufi.variable}`}>
      <body>{children}</body>
    </html>
  );
}