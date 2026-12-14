import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import { AdminLogin } from '@/components/admin-login';
import { AdminSignout } from '@/components/admin-signout';
import {
  ADMIN_SESSION_COOKIE,
  verifyAdminSessionCookie,
} from '@/lib/firebase/admin-session';

export const metadata: Metadata = {
  title: 'Управление',
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const cookieStore = await cookies();
  const admin = await verifyAdminSessionCookie(cookieStore.get(ADMIN_SESSION_COOKIE)?.value);

  if (!admin) {
    return <section className="section admin-setup">
      <p className="eyebrow">BODYFLOW · УПРАВЛЕНИЕ</p>
      <h1>Вход в панела.</h1>
      <p className="admin-lead">Достъпът е само за предварително одобрени профили на студиото.</p>
      <AdminLogin />
    </section>;
  }

  return <section className="section admin-setup">
    <div className="admin-panel-head">
      <div>
        <p className="eyebrow">BODYFLOW · УПРАВЛЕНИЕ</p>
        <h1>Здравейте.</h1>
        <p className="admin-lead">{admin.email} · {admin.role === 'owner' ? 'Собственик' : 'Администратор'}</p>
      </div>
      <AdminSignout />
    </div>
    <div className="admin-panel-card">
      <p className="eyebrow">СЛЕДВАЩА СТЪПКА</p>
      <h2>Настройване на графиците</h2>
      <p>Входът е готов. За да показва календарът реални свободни часове, трябва да добавим потвърдените услуги, специалисти, работно време и кабинети на студиото.</p>
    </div>
  </section>;
}
