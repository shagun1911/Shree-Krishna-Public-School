import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { FiChevronDown, FiMenu, FiX, FiPhone, FiMail, FiArrowRight, FiLogIn } from 'react-icons/fi';
import { FaInstagram, FaFacebookF } from 'react-icons/fa';
import { NAV, SITE } from '../data/site';

export function Brand({ light = false, compact = false }) {
  return (
    <Link to="/" className="group flex items-center gap-3" aria-label={`${SITE.name}, home`}>
      <img src="/logo-crest.webp" alt="" width="48" height="48" className={`${compact ? 'h-10 w-10' : 'h-11 w-11 md:h-12 md:w-12'} shrink-0 rounded-full bg-white p-0.5 shadow-soft`} />
      <span className="whitespace-nowrap leading-none">
        <span className={`block font-display text-[15px] font-medium tracking-tight sm:text-[17px] md:text-[19px] ${light ? 'text-white' : 'text-ink-950'}`}>
          Shree Krishna Public School
        </span>
        <span className={`mt-1.5 block text-[9px] font-semibold uppercase tracking-[0.14em] sm:text-[10px] sm:tracking-[0.2em] ${light ? 'text-gold-300' : 'text-gold-600'}`}>
          Udairamsar · Bikaner · Est. {SITE.founded}
        </span>
      </span>
    </Link>
  );
}

function LoginLink({ className, onClick }) {
  if (SITE.loginLive) {
    return (
      <a href={SITE.loginHref} className={className} onClick={onClick}>
        <FiLogIn /> Login
      </a>
    );
  }
  return (
    <Link to="/login" className={className} onClick={onClick}>
      <FiLogIn /> Login
    </Link>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  const solid = scrolled || open;
  const linkBase = 'relative whitespace-nowrap rounded-full px-3.5 py-2 text-[14px] font-medium transition';
  const linkColor = solid ? 'text-ink-900/75 hover:text-ink-950' : 'text-white/80 hover:text-white';
  const active = solid ? 'text-ink-950' : 'text-white';

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-ink-950">
        Skip to content
      </a>

      {/* Utility bar */}
      <div className={`hidden overflow-hidden bg-ink-950 text-[12.5px] text-white/70 transition-all duration-300 lg:block ${scrolled ? 'max-h-0' : 'max-h-10'}`}>
        <div className="container flex h-10 items-center justify-between">
          <Link to="/admissions" className="group flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />
            Admissions open for {SITE.admissionsYear}
            <span className="text-gold-300 transition group-hover:translate-x-0.5">Apply now →</span>
          </Link>
          <div className="flex items-center gap-6">
            <a href={`tel:${SITE.phone}`} className="flex items-center gap-2 hover:text-white"><FiPhone /> {SITE.phoneDisplay}</a>
            <a href={`mailto:${SITE.email}`} className="flex items-center gap-2 hover:text-white"><FiMail /> {SITE.email}</a>
            <span className="h-4 w-px bg-white/15" />
            <a href={SITE.social.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="hover:text-white"><FaInstagram /></a>
            <a href={SITE.social.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className="hover:text-white"><FaFacebookF /></a>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div className={`transition-all duration-300 ${solid ? 'border-b border-ink-900/[0.06] bg-paper/90 shadow-soft backdrop-blur-xl' : 'bg-transparent'}`}>
        <div className="container flex h-[72px] items-center justify-between gap-6 md:h-20">
          <Brand light={!solid} />

          <nav className="hidden items-center xl:flex" aria-label="Main">
            {NAV.map((item) =>
              item.children ? (
                <div key={item.label} className="group relative">
                  <NavLink to={item.to} className={({ isActive }) => `${linkBase} ${linkColor} ${isActive ? active : ''} inline-flex items-center gap-1`}>
                    {item.label} <FiChevronDown className="text-xs transition group-hover:rotate-180" />
                  </NavLink>
                  <div className="invisible absolute left-1/2 top-full w-64 -translate-x-1/2 translate-y-2 pt-3 opacity-0 transition duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    <div className="card overflow-hidden p-2 shadow-lift">
                      {item.children.map((c) => (
                        <NavLink key={c.to} to={c.to} className="block rounded-xl px-4 py-2.5 text-sm text-ink-900/80 transition hover:bg-sand hover:text-ink-950">
                          {c.label}
                        </NavLink>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <NavLink key={item.to} to={item.to} className={({ isActive }) => `${linkBase} ${linkColor} ${isActive ? active : ''}`}>
                  {item.label}
                </NavLink>
              ),
            )}
          </nav>

          <div className="hidden items-center gap-2 xl:flex">
            <LoginLink className={`btn px-5 py-2.5 ${solid ? 'border border-ink-900/15 text-ink-900 hover:bg-white' : 'border border-white/25 text-white hover:bg-white/10'}`} />
            <Link to="/admissions#enquiry" className="btn-gold px-5 py-2.5">
              Apply <FiArrowRight />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className={`grid h-11 w-11 shrink-0 place-items-center rounded-full border xl:hidden ${solid ? 'border-ink-900/15 text-ink-950' : 'border-white/25 text-white'}`}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile sheet */}
      <div className={`fixed inset-x-0 bottom-0 top-[72px] overflow-y-auto bg-paper transition duration-300 xl:hidden ${open ? 'visible opacity-100' : 'invisible opacity-0'}`}>
        <nav className="container flex flex-col py-6" aria-label="Mobile">
          {NAV.map((item) => (
            <div key={item.label} className="border-b border-ink-900/[0.07] py-1">
              <NavLink to={item.to} className="block py-3 font-display text-2xl text-ink-950">{item.label}</NavLink>
              {item.children && (
                <div className="mb-3 grid gap-1 pl-1">
                  {item.children.map((c) => (
                    <NavLink key={c.to} to={c.to} className="py-1.5 text-[15px] text-ink-900/65">{c.label}</NavLink>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div className="mt-8 grid grid-cols-2 gap-3">
            <LoginLink className="btn-outline" />
            <Link to="/admissions#enquiry" className="btn-gold">Apply <FiArrowRight /></Link>
          </div>
          <a href={`tel:${SITE.phone}`} className="mt-6 flex items-center gap-2 text-ink-900/70"><FiPhone /> {SITE.phoneDisplay}</a>
          <a href={`mailto:${SITE.email}`} className="mt-3 flex items-center gap-2 text-ink-900/70"><FiMail /> {SITE.email}</a>
        </nav>
      </div>
    </header>
  );
}
