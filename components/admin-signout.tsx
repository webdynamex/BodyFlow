'use client';

import { useState } from 'react';

export function AdminSignout() {
  const [busy, setBusy] = useState(false);

  async function signOut() {
    setBusy(true);
    await fetch('/api/auth/session', { method: 'DELETE' });
    window.location.assign('/admin');
  }

  return <button className="admin-signout" type="button" onClick={signOut} disabled={busy}>
    {busy ? 'Излизане…' : 'Изход'}
  </button>;
}
