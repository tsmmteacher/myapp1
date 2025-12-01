import { Itim, Reem_Kufi } from 'next/font/google'
import "../globals.css";
import Header from '../components/Header';
import Footer from '../components/Footer';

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

export default function AcceuilLayout({ children }) {
  return (
    <html lang="fr" className={`${itim.variable} ${reemKufi.variable}`}>
      <body>
        <Header/>
        {children}
        <Footer/>
        </body>
    </html>
  );
}