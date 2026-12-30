import React from 'react';
import { Link } from 'react-router-dom';
import { FiPhone, FiMail, FiMapPin, FiClock } from 'react-icons/fi';
import { FaInstagram, FaFacebookF, FaWhatsapp } from 'react-icons/fa';
import { Brand } from './Header';
import { CAMPUSES, SITE } from '../data/site';

const COLS = [
  {
    title: 'School',
    links: [
      ['About us', '/about'],
      ['Our story', '/about#story'],
      ['Leadership', '/about#leadership'],
      ['Achievements', '/achievements'],
      ['Faculty', '/faculty'],
    ],
  },
  {
    title: 'Families',
    links: [
      ['Admissions', '/admissions'],
      ['Facilities', '/facilities'],
      ['Transport', '/transport'],
      ['Events', '/events'],
      ['Gallery', '/gallery'],
      ['School app', '/school-app'],
      ['Login', SITE.loginHref],
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink-950 text-white/70">
      <div className="grain absolute inset-0 opacity-50" aria-hidden />
      <div className="container relative pt-14 md:pt-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 pb-12 md:pb-16 lg:grid-cols-12 lg:gap-12">
          <div className="col-span-2 lg:col-span-4">
            <Brand light />
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-white/60">
              Quality education since {SITE.founded}, where values come before money and learning comes before everything.
            </p>
            <div className="mt-6 flex gap-3">
              {[
                [SITE.social.instagram, FaInstagram, 'SKPS on Instagram'],
                [SITE.social.instagramLkps, FaInstagram, 'LKPS English Academy on Instagram'],
                [SITE.social.facebook, FaFacebookF, 'SKPS on Facebook'],
                [`https://wa.me/${SITE.whatsapp}`, FaWhatsapp, 'WhatsApp the school office'],
              ].map(([href, Icon, label]) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} title={label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white/80 transition hover:border-gold-400 hover:text-gold-300">
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {COLS.map((col) => (
            <div key={col.title} className="lg:col-span-2">
              <h3 className="font-sans text-[11px] font-semibold uppercase tracking-eyebrow text-gold-300">{col.title}</h3>
              <ul className="mt-4 space-y-1 text-[15px] md:mt-5 md:space-y-3">
                {col.links.map(([label, to]) => (
                  <li key={to}>{to.startsWith('http')
                    ? <a href={to} className="inline-block py-1.5 hover:text-white md:py-0">{label}</a>
                    : <Link to={to} className="inline-block py-1.5 hover:text-white md:py-0">{label}</Link>}</li>
                ))}
              </ul>
            </div>
          ))}

          <div className="col-span-2 lg:col-span-4">
            <h3 className="font-sans text-[11px] font-semibold uppercase tracking-eyebrow text-gold-300">Visit us</h3>
            <div className="mt-5 space-y-4 text-[15px]">
              {CAMPUSES.map((c) => (
                <Link key={c.id} to={c.page} className="flex gap-3 hover:text-white">
                  <FiMapPin className="mt-1 shrink-0 text-gold-400" />
                  <span>
                    <span className="block font-medium text-white">{c.name}</span>
                    <span className="text-white/55">{c.address}</span>
                  </span>
                </Link>
              ))}
              <div className="flex flex-wrap gap-x-6">
                <a href={`tel:${SITE.phone}`} className="flex min-h-[44px] items-center gap-3 hover:text-white"><FiPhone className="text-gold-400" /> {SITE.phoneDisplay}</a>
                <a href={`tel:${SITE.phone2}`} className="flex min-h-[44px] items-center gap-3 hover:text-white"><FiPhone className="text-gold-400" /> {SITE.phone2Display}</a>
              </div>
              <a href={`mailto:${SITE.email}`} className="flex min-h-[44px] items-center gap-3 break-all hover:text-white"><FiMail className="text-gold-400" /> {SITE.email}</a>
              <p className="flex items-center gap-3"><FiClock className="text-gold-400" /> {SITE.hours}</p>
            </div>
          </div>
        </div>

        <div className="hairline opacity-40" />
        <div className="flex flex-col gap-3 py-8 text-[13px] text-white/45 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {SITE.name}, Udairamsar, Bikaner. All rights reserved.</p>
          <p>RBSE affiliated · Two campuses in Bikaner, Rajasthan</p>
        </div>
      </div>
    </footer>
  );
}
