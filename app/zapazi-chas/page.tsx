import type { Metadata } from 'next';
import { BookingCalendar } from '@/components/booking-calendar';
import { services } from '@/lib/catalog';
export const metadata: Metadata = { title: 'Запази час' };
export default async function BookingPage({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const params = await searchParams;
  const service = services.find(item => item.id === params.service);
  return <section className="booking-page"><div><p className="eyebrow">ВРЕМЕ ЗА ТЕБ</p><h1>Твоят следващ<br/>момент на грижа.</h1><p className="intro">Избери дата и се свържи с екипа за удобен час.</p>{service && <div className="selection"><b>{service.name}</b><p>{service.minutes} мин. · {service.price} €</p></div>}<a className="button" href="tel:+359885888018">Обади се на студиото ↗</a></div><BookingCalendar/></section>;
}
