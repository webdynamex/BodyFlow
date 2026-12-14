import Link from 'next/link';
import { services, team } from '@/lib/catalog';

export default function Home() {
  return <>
    <section className="hero"><div className="hero-content"><p className="eyebrow">МАСАЖИ & КИНЕЗИТЕРАПИЯ · СОФИЯ</p><div className="hero-grid"><h1>Възстановете<br/>свободата си.</h1><div><p className="hero-intro">Експертна кинезитерапия<br/>и индивидуален подход.</p><Link className="button white" href="/zapazi-chas">Открий своя час ↗</Link></div></div></div></section>
    <section className="section" id="services"><div className="section-heading"><div><p className="eyebrow">ТВОЕТО ТЯЛО, ТВОЯТ РИТЪМ</p><h2>Грижа, съобразена с теб.</h2></div><p>Време за възстановяване.<br/>Внимание към всяко движение.</p></div><div className="service-grid">{services.map((service, i) => <article className="service" key={service.id}><span className="index">0{i + 1} /</span><h3>{service.name}</h3><p>{service.text}</p><div className="service-bottom"><span>{service.minutes} мин. · <b>{service.price} €</b></span><Link className="round" href={`/zapazi-chas?service=${service.id}`} aria-label={`Избери ${service.name}`}>↗</Link></div></article>)}</div></section>
    <section className="section" id="team"><div className="section-heading"><div><p className="eyebrow">ХОРАТА ЗАД ГРИЖАТА</p><h2>В добри ръце.</h2></div><p>Лично отношение.<br/>Грижа с внимание.</p></div><div className="team-grid">{team.map(person => <article className="person" key={person.name}><span className="avatar" aria-hidden="true">{person.name[0]}</span><h3>{person.name}</h3><p>{person.role}</p></article>)}</div></section>
    <section className="gift"><div><p className="eyebrow">МАЛЪК ЖЕСТ. ГОЛЯМО УСЕЩАНЕ.</p><h2>Подари време за себе си.</h2><p>Подаръчен ваучер за масаж и грижа в BodyFlow.</p></div><a className="button white" href="tel:+359885888018">Попитай за ваучер ↗</a></section>
  </>;
}
