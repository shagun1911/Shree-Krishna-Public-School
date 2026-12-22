import React from 'react';
import { FiMapPin } from 'react-icons/fi';
import { CtaBand, Reveal, SectionHeading, PageHero, useSeo } from '../components/ui';
import { EVENTS, SITE } from '../data/site';

export default function EventsPage() {
  useSeo({
    title: 'Events',
    description: 'Sports day, science exhibition, cultural festival, Olympiads and the annual function at Shree Krishna Public School, Bikaner.',
    path: '/events',
  });
  return (
    <>
      <PageHero
        eyebrow="Events"
        title={<>A year full of <em className="text-gold-300">celebrations</em></>}
        intro="The highlights of our school calendar. Exact dates are shared with parents through the school each session."
        image="/images/gallery/photo_2026-02-05 18.29.43.jpeg"
      />
      <section className="container py-14 md:py-28">
        <SectionHeading eyebrow="School calendar" title="What happens through the year" />
        <div className="mt-8 md:mt-14 divide-y divide-ink-900/10 border-y border-ink-900/10">
          {EVENTS.map((e, i) => (
            <Reveal key={e.title} delay={i * 50} className="grid gap-4 py-8 md:grid-cols-12 md:items-center">
              <p className="font-display text-2xl text-gold-600 md:col-span-3">{e.month}</p>
              <div className="md:col-span-6">
                <h2 className="text-2xl font-medium text-ink-950">{e.title}</h2>
                <p className="mt-2 leading-relaxed text-ink-900/65">{e.text}</p>
              </div>
              <div className="flex items-center gap-4 md:col-span-3 md:justify-end">
                <span className="flex items-center gap-2 text-sm text-ink-900/55"><FiMapPin className="text-gold-500" /> {e.place}</span>
                <span className="rounded-full border border-ink-900/10 px-3 py-1 text-xs font-medium text-ink-900/70">{e.tag}</span>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10 rounded-2xl bg-sand px-6 py-5 text-ink-900/70">
          For this session’s dates, call the office on <a className="font-medium text-ink-950 underline" href={`tel:${SITE.phone}`}>{SITE.phoneDisplay}</a> or follow us on{' '}
          <a className="font-medium text-ink-950 underline" href={SITE.social.instagram} target="_blank" rel="noreferrer">Instagram</a>.
        </Reveal>
      </section>
      <CtaBand />
    </>
  );
}
