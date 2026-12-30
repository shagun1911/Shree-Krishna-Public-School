import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FiArrowRight, FiBook, FiMonitor, FiAward, FiFeather, FiUsers, FiHeart,
  FiShield, FiTruck, FiPhone,
} from 'react-icons/fi';
import { SITE } from '../data/site';

/* ---------- Images: serve the WebP copies from scripts/optimize-images.js ---------- */
const optBase = (src) =>
  src.startsWith('/images/') && !src.startsWith('/images/opt/') && /\.(jpe?g|png)$/i.test(src)
    ? '/images/opt/' + src.slice(8).replace(/\s+/g, '_').replace(/\.(jpe?g|png)$/i, '')
    : null;

export function Img({ src, alt, sizes = '(min-width: 1024px) 50vw, 100vw', className = '', eager = false, ...rest }) {
  const base = optBase(src);
  const img = (
    <img
      src={encodeURI(src)}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={eager ? 'high' : undefined}
      className={className}
      {...rest}
    />
  );
  if (!base) return img;
  return (
    <picture>
      <source type="image/webp" srcSet={`${base}-640.webp 640w, ${base}-1280.webp 1280w`} sizes={sizes} />
      {img}
    </picture>
  );
}

/* ---------- Scroll reveal ---------- */
export function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return setShown(true);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag
      ref={ref}
      className={`reveal ${shown ? 'is-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/* ---------- Headings ---------- */
export function SectionHeading({ eyebrow, title, intro, align = 'left', light = false, className = '' }) {
  const center = align === 'center';
  return (
    <Reveal className={`${center ? 'mx-auto text-center' : ''} max-w-2xl ${className}`}>
      {eyebrow && <p className={`eyebrow ${light ? 'eyebrow-light' : ''} ${center ? 'justify-center' : ''}`}>{eyebrow}</p>}
      <h2 className={`mt-3 text-[1.85rem] font-medium leading-[1.12] md:mt-4 md:text-[2.75rem] ${light ? 'text-white' : 'text-ink-950'}`}>
        {title}
      </h2>
      {intro && <p className={`mt-4 text-base leading-relaxed md:mt-5 md:text-[17px] ${light ? 'text-white/70' : 'text-ink-900/65'}`}>{intro}</p>}
    </Reveal>
  );
}

/* ---------- Inner-page banner (the one H1 on each inner page) ---------- */
export function PageHero({ eyebrow, title, intro, image, children }) {
  return (
    <section className="relative overflow-hidden bg-ink-950 text-white">
      {image && (
        <div className="absolute inset-0">
          <Img src={image} alt="" eager className="h-full w-full object-cover opacity-25" sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/90 to-ink-950/50" />
        </div>
      )}
      <div className="grain absolute inset-0 opacity-60" aria-hidden />
      <div className="container relative pb-12 pt-28 md:pb-24 md:pt-44">
        <div className="max-w-3xl animate-fade-up">
          {eyebrow && <p className="eyebrow eyebrow-light">{eyebrow}</p>}
          <h1 className="mt-4 text-[2.2rem] font-medium leading-[1.06] md:mt-5 md:text-6xl">{title}</h1>
          {intro && <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/70 md:mt-6 md:text-lg">{intro}</p>}
          {children}
        </div>
      </div>
      <div className="hairline absolute bottom-0 left-0" />
    </section>
  );
}

/* ---------- Arch frame: a nod to Rajasthani architecture ---------- */
export function Arch({ src, alt, className = '', imgClass = '', sizes, eager }) {
  return (
    <div className={`relative overflow-hidden rounded-t-[999px] rounded-b-2xl ${className}`}>
      <Img src={src} alt={alt} sizes={sizes} eager={eager} className={`h-full w-full object-cover ${imgClass}`} />
      <div className="pointer-events-none absolute inset-0 rounded-t-[999px] rounded-b-2xl ring-1 ring-inset ring-white/20" />
    </div>
  );
}

/* ---------- Call-to-action band ---------- */
export function CtaBand({
  title = `Admissions open for ${SITE.admissionsYear}`,
  text = 'Visit a campus, meet our teachers and see why families in Bikaner have trusted us since 2004.',
}) {
  return (
    <section className="container py-14 md:py-28">
      <Reveal className="relative overflow-hidden rounded-[1.75rem] bg-ink-950 px-6 py-10 text-white md:rounded-[2rem] md:px-16 md:py-20">
        <div className="grain absolute inset-0" aria-hidden />
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full border border-gold-400/20" aria-hidden />
        <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full border border-gold-400/30" aria-hidden />
        <div className="relative flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <p className="eyebrow eyebrow-light">Join the SKPS family</p>
            <h2 className="mt-4 text-[1.85rem] font-medium leading-tight md:text-5xl">{title}</h2>
            <p className="mt-5 text-white/70">{text}</p>
          </div>
          <div className="grid w-full gap-3 sm:flex sm:w-auto sm:flex-wrap">
            <Link to="/admissions#enquiry" className="btn-gold">
              Send an enquiry <FiArrowRight />
            </Link>
            <a href={`tel:${SITE.phone2}`} className="btn-ghost-light">
              <FiPhone /> {SITE.phone2Display}
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ---------- Icons used by data/site.js ---------- */
const FlaskIcon = (p) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <path d="M9 3h6M10 3v6L4.5 18.5A2 2 0 0 0 6.2 21h11.6a2 2 0 0 0 1.7-2.5L14 9V3" />
    <path d="M7 15h10" />
  </svg>
);
export const ICONS = {
  book: FiBook, flask: FlaskIcon, monitor: FiMonitor, award: FiAward, feather: FiFeather,
  users: FiUsers, heart: FiHeart, shield: FiShield, truck: FiTruck,
};

/* ---------- Per-page title, description and canonical ---------- */
/** While building, the page being rendered leaves its title and description here (see entry-server.jsx). */
export const seoOf = { current: null };

export function useSeo({ title, description, path = '/' }) {
  const full = title ? `${title} | ${SITE.name}` : `${SITE.name}, Udairamsar & Bikaner | RBSE School since 2004`;
  const url = SITE.url + path;
  if (import.meta.env.SSR) seoOf.current = { title: full, description, url };
  useEffect(() => {
    document.title = full;
    const set = (sel, attr, val, create) => {
      let el = document.head.querySelector(sel);
      if (!el) {
        el = document.createElement(create.tag);
        Object.entries(create.attrs).forEach(([k, v]) => el.setAttribute(k, v));
        document.head.appendChild(el);
      }
      el.setAttribute(attr, val);
    };
    if (description) {
      set('meta[name="description"]', 'content', description, { tag: 'meta', attrs: { name: 'description' } });
      set('meta[property="og:description"]', 'content', description, { tag: 'meta', attrs: { property: 'og:description' } });
    }
    set('meta[property="og:title"]', 'content', full, { tag: 'meta', attrs: { property: 'og:title' } });
    set('meta[property="og:url"]', 'content', url, { tag: 'meta', attrs: { property: 'og:url' } });
    set('link[rel="canonical"]', 'href', url, { tag: 'link', attrs: { rel: 'canonical' } });
  }, [full, description, url]);
}
