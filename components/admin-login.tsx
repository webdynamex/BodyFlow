'use client';

import { FormEvent, useState } from 'react';
import { signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { getFirebaseAuth } from '@/lib/firebase/client';

function readableError(error: unknown) {
  const code = error && typeof error === 'object' && 'code' in error ? String(error.code) : '';
  if (code === 'auth/invalid-credential' || code === 'auth/user-not-found' || code === 'auth/wrong-password') {
    return 'Имейлът или паролата не са правилни.';
  }
  if (code === 'auth/too-many-requests') return 'Опитай отново след малко.';
  if (code === 'auth/network-request-failed') return 'Няма връзка. Провери интернет връзката си.';
  return 'Входът не беше успешен. Провери настройките и опитай отново.';
}

export function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setBusy(true);
    try {
      const auth = getFirebaseAuth();
      const credential = await signInWithEmailAndPassword(auth, email.trim(), password);
      const idToken = await credential.user.getIdToken();
      const response = await fetch('/api/auth/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken }),
      });
      if (!response.ok) throw new Error('admin-session-rejected');
      await signOut(auth).catch(() => undefined);
      window.location.assign('/admin');
    } catch (reason) {
      setError(reason instanceof Error && reason.message === 'admin-session-rejected'
        ? 'Този профил няма активен администраторски достъп.'
        : readableError(reason));
      setBusy(false);
    }
  }

  return <form className="admin-login" onSubmit={submit}>
    <label htmlFor="admin-email">Имейл</label>
    <input id="admin-email" name="email" type="email" autoComplete="username" required value={email} onChange={event => setEmail(event.target.value)} />
    <label htmlFor="admin-password">Парола</label>
    <input id="admin-password" name="password" type="password" autoComplete="current-password" required value={password} onChange={event => setPassword(event.target.value)} />
    {error && <p className="admin-error" role="alert">{error}</p>}
    <button className="button" type="submit" disabled={busy}>{busy ? 'Влизане…' : 'Вход в панела ↗'}</button>
  </form>;
}
