import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';

export const metadata: Metadata = {
  title: { default: 'BodyFlow · Масажи и кинезитерапия', template: '%s | BodyFlow' },
  description: 'Индивидуална грижа, масажи и кинезитерапия в София. BodyFlow, ул. Тодор Бурмов 2А.',
  robots: { index: false, follow: false }, // Enable only after replacing the current production site.
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="bg"><body>
    <header className="header"><Link className="logo" href="/" aria-label="BodyFlow начало"><span aria-hidden="true">◌</span> BODYFLOW</Link><nav aria-label="Основно меню"><Link href="/#services">Масажи и терапии</Link><Link href="/#team">Екип</Link><Link href="/#contacts">Контакти</Link></nav><Link className="button" href="/zapazi-chas">Запази час <span aria-hidden="true">↗</span></Link></header>
    <main>{children}</main>
    <footer id="contacts"><Link className="logo" href="/">◌ BODYFLOW</Link><p>София, ул. Тодор Бурмов 2А<br/><a href="tel:+359885888018">+359 885 888 018</a></p><p><a href="mailto:info@bodyflow.bg">info@bodyflow.bg</a><br/>Масажи и кинезитерапия</p></footer>
  </body></html>;
}
