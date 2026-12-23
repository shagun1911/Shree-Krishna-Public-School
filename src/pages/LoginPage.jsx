import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiEye, FiEyeOff, FiArrowRight, FiPhone, FiLock, FiUser } from 'react-icons/fi';
import { useSeo } from '../components/ui';
import { SITE } from '../data/site';

// One login for everyone. The account's role decides which dashboard opens:
//   POST {VITE_API_URL}/v1/auth/login  { loginId, password }
//   → { user: { role }, mustChangePassword }  (+ httpOnly refresh cookie)
// then we go to {VITE_APP_URL}/<dashboard>. Until both are set, the form
// explains that online login is not open yet.
const API = import.meta.env.VITE_API_URL || '';
const DASHBOARD = {
  admin: '/admin',
  teacher: '/teacher',
  student: '/student', // parents share the student login
};

export default function LoginPage() {
  useSeo({ title: 'Login', description: 'One login for students, parents and teachers of Shree Krishna Public School.', path: '/login' });
  // Once the app is live there is one sign-in page: the app's own.
  useEffect(() => {
    if (SITE.appUrl) window.location.replace(SITE.loginHref);
  }, []);
  const [loginId, setLoginId] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(null); // { kind: 'error' | 'info', text }

  const submit = async (e) => {
    e.preventDefault();
    if (!loginId.trim() || !password) {
      return setMsg({ kind: 'error', text: 'Enter your login ID and password.' });
    }
    if (!API || !SITE.appUrl) {
      setPassword('');
      return setMsg({
        kind: 'info',
        text: 'Online login is opening soon. The school will give you your login ID and password. For results or attendance now, please call the office.',
      });
    }
    setBusy(true);
    setMsg(null);
    try {
      const res = await fetch(`${API}/v1/auth/login`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ loginId: loginId.trim(), password }),
      });
      if (res.status === 401 || res.status === 400) throw new Error('Wrong login ID or password.');
      if (res.status === 429) throw new Error('Too many attempts. Please wait a few minutes and try again.');
      if (!res.ok) throw new Error('Could not sign in right now. Please try again.');
      const data = await res.json();
      const path = data.mustChangePassword ? '/change-password' : DASHBOARD[data.user?.role] || '/';
      window.location.assign(`${SITE.appUrl}${path}`);
    } catch (err) {
      setPassword('');
      setMsg({ kind: 'error', text: err.message || 'Could not sign in right now. Please try again.' });
      setBusy(false);
    }
  };

  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-ink-950 text-white">
      <div className="grain absolute inset-0 opacity-60" aria-hidden />
      <div className="absolute -right-32 top-24 h-80 w-80 rounded-full bg-gold-500/10 blur-3xl" aria-hidden />

      <div className="container relative grid min-h-[100svh] items-center gap-10 pb-12 pt-28 md:pt-36 lg:grid-cols-2 lg:gap-16">
        {/* Intro: short on phones, fuller on desktop */}
        <div className="max-w-md">
          <p className="eyebrow eyebrow-light">SKPS online</p>
          <h1 className="mt-4 text-[2.1rem] font-medium leading-[1.08] md:text-5xl">
            Sign in to <em className="text-gold-300">your school</em>
          </h1>
          <p className="mt-4 text-[15px] leading-relaxed text-white/65 md:text-lg">
            Students and parents use the same login. Teachers use their employee code. Your account opens your own dashboard.
          </p>
        </div>

        <form onSubmit={submit} noValidate className="w-full rounded-3xl bg-paper p-6 text-ink-950 shadow-lift sm:p-8 lg:max-w-md lg:justify-self-end">
          <h2 className="font-display text-2xl">Login</h2>

          <label htmlFor="login-id" className="mt-6 block">
            <span className="label">Login ID</span>
            <span className="relative block">
              <FiUser className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-900/35" />
              <input
                id="login-id"
                aria-label="Login ID"
                name="username"
                className="field h-14 pl-11 text-base"
                value={loginId}
                onChange={(e) => setLoginId(e.target.value)}
                autoComplete="username"
                autoCapitalize="characters"
                autoCorrect="off"
                spellCheck="false"
                enterKeyHint="next"
                placeholder="e.g. SKPS2026-0451"
                aria-describedby="login-id-help"
              />
            </span>
            <span id="login-id-help" className="mt-2 block text-[13px] leading-snug text-ink-900/50">
              Students & parents: admission no. · Teachers: employee code
            </span>
          </label>

          <label htmlFor="login-password" className="mt-5 block">
            <span className="label">Password</span>
            <span className="relative block">
              <FiLock className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-900/35" />
              <input
                id="login-password"
                aria-label="Password"
                name="password"
                className="field h-14 pl-11 pr-14 text-base"
                type={show ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                enterKeyHint="go"
              />
              <button
                type="button"
                onClick={() => setShow((v) => !v)}
                className="absolute right-1.5 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full text-ink-900/50 hover:text-ink-950"
                aria-label={show ? 'Hide password' : 'Show password'}
              >
                {show ? <FiEyeOff /> : <FiEye />}
              </button>
            </span>
          </label>

          {msg && (
            <p
              role={msg.kind === 'error' ? 'alert' : 'status'}
              className={`mt-5 rounded-xl px-4 py-3 text-sm leading-relaxed ${msg.kind === 'error' ? 'bg-red-50 text-red-700' : 'bg-gold-50 text-ink-900/80 ring-1 ring-gold-200'}`}
            >
              {msg.text}
            </p>
          )}

          <button type="submit" disabled={busy} className="btn-primary mt-6 h-14 w-full text-base disabled:opacity-60">
            {busy ? 'Signing in…' : <>Sign in <FiArrowRight /></>}
          </button>

          <p className="mt-6 text-sm leading-relaxed text-ink-900/60">
            <span className="font-medium text-ink-950">Forgot your password?</span> Ask your class teacher or the school
            office to reset it.
          </p>
          <div className="mt-5 flex flex-col gap-2 border-t border-ink-900/[0.07] pt-5 text-sm sm:flex-row sm:items-center sm:justify-between">
            <a href={`tel:${SITE.phone}`} className="inline-flex min-h-[44px] items-center gap-2 font-medium text-ink-950"><FiPhone className="text-gold-500" /> {SITE.phoneDisplay}</a>
            <Link to="/" className="inline-flex min-h-[44px] items-center text-ink-900/55 hover:text-ink-950">Back to website</Link>
          </div>
        </form>
      </div>
    </section>
  );
}
