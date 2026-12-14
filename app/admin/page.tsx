import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'Управление', robots: { index: false, follow: false } };
export default function AdminPage() {
  return <section className="section admin-setup"><p className="eyebrow">BODYFLOW · УПРАВЛЕНИЕ</p><h1>Работно пространство<br/>на студиото.</h1><p>Административният панел се подготвя. Достъпът до графици и резервации ще бъде активиран след настройката на Firebase и служебните профили.</p></section>;
}
