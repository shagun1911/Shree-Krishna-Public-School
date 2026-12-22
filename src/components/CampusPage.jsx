import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiPhone, FiCheck } from 'react-icons/fi';
import { CtaBand, Img, Reveal, SectionHeading, PageHero, useSeo } from './ui';
import { MapCard } from './sections';
import { SITE } from '../data/site';

// Shared layout for the two campus pages.
export default function CampusPage({ campus, seo, heroTitle, intro, highlights, programmes, gallery, extra }) {
  useSeo(seo);
  return (
    <>
      <PageHero eyebrow={`${campus.badge} · ${campus.place}`} title={heroTitle} intro={intro} image={campus.image}>
        <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap md:mt-10">
          <Link to="/admissions#enquiry" className="btn-gold">Apply for {SITE.admissionsYear} <FiArrowRight /></Link>
          <a href={`tel:${SITE.phone2}`} className="btn-ghost-light"><FiPhone /> {SITE.phone2Display}</a>
        </div>
      </PageHero>

      <section className="container py-14 md:py-28">
        <div className="grid items-start gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow="At a glance" title={`About ${campus.name}`} />
            <Reveal className="mt-8 space-y-5 text-base leading-relaxed md:text-[17px] text-ink-900/70">
              {campus.formerly && <p className="text-ink-900/55">Formerly {campus.formerly}.</p>}
              <p>{campus.summary}</p>
              {extra}
            </Reveal>
          </div>
          <Reveal className="card p-8 lg:col-span-5">
            <img src={campus.logo} alt={`${campus.name} logo`} className="h-20 w-20 rounded-full bg-white object-contain" loading="lazy" />
            <dl className="mt-8 divide-y divide-ink-900/[0.07] text-[15px]">
              {[
                ['Classes', campus.classes],
                ['Board & medium', campus.board],
                ['Established', campus.since.replace('Since ', '')],
                ['Office hours', SITE.hours],
                ['Address', campus.address],
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-3 gap-4 py-3.5">
                  <dt className="text-ink-900/50">{k}</dt>
                  <dd className="col-span-2 font-medium text-ink-950">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper py-14 md:py-28">
        <div className="container">
          <SectionHeading eyebrow="Why parents choose us" title="What makes this campus special" />
          <div className="mt-8 md:mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {highlights.map((h, i) => (
              <Reveal key={h.title} delay={(i % 3) * 80} className="rounded-3xl border border-ink-900/[0.07] bg-ivory p-8">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-gold-100 text-gold-700"><FiCheck /></span>
                <h3 className="mt-6 text-xl font-medium text-ink-950">{h.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-900/65">{h.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {programmes && (
        <section className="container py-14 md:py-28">
          <SectionHeading eyebrow="Programmes" title="Learning at every stage" />
          <div className="mt-8 md:mt-14 grid gap-6 md:grid-cols-3">
            {programmes.map((p, i) => (
              <Reveal key={p.title} delay={i * 90} className="card p-8">
                <p className="text-[11px] font-semibold uppercase tracking-eyebrow text-gold-600">{p.age}</p>
                <h3 className="mt-4 text-2xl font-medium text-ink-950">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-900/65">{p.text}</p>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {gallery && (
        <section className="container pb-8 pt-8">
          <div className="grid auto-rows-[200px] grid-cols-2 gap-4 md:grid-cols-4">
            {gallery.map((g, i) => (
              <Reveal key={g.src} delay={i * 60} className={`overflow-hidden rounded-2xl ${i === 0 ? 'col-span-2 row-span-2' : ''}`}>
                <Img src={g.src} alt={g.alt} sizes="(min-width: 768px) 25vw, 50vw" className="h-full w-full object-cover" />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      <section className="container py-14 md:py-24">
        <SectionHeading eyebrow="Visit" title={`Find ${campus.name}`} />
        <div className="mt-10"><MapCard campus={campus} /></div>
      </section>

      <CtaBand />
    </>
  );
}
