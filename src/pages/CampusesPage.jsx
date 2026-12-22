import React from 'react';
import { CtaBand, Reveal, SectionHeading, PageHero, useSeo } from '../components/ui';
import { CampusCards, MapCard } from '../components/sections';
import { CAMPUSES } from '../data/site';

const SHARED = [
  { title: 'One set of values', text: 'Both campuses follow the same discipline, care and respect that SKPS has stood for since 2004.' },
  { title: 'Right space for each age', text: 'Child-friendly rooms and play areas at LKPS; labs, library and sports grounds at Udairamsar.' },
  { title: 'Safe every day', text: 'CCTV, staff on duty and trained attendants on our school buses.' },
  { title: 'Easy to reach', text: 'Udairamsar on N.H. 89 and Gangashahar on Gharsisar Road, with buses across Bikaner.' },
];

export default function CampusesPage() {
  useSeo({
    title: 'Our Campuses',
    description: 'Two campuses in Bikaner: Shree Krishna Public School, Udairamsar (Nursery to Class 12, RBSE) and LKPS English Academy, Gangashahar (Pre-Nursery to Class 5).',
    path: '/campuses',
  });
  return (
    <>
      <PageHero
        eyebrow="Our campuses"
        title="Two campuses, one family"
        intro="Children can begin at LKPS English Academy in Gangashahar and continue to Class 12 at our main campus in Udairamsar."
        image="/images/gallery/photo_2026-02-05 18.29.57.jpeg"
      />
      <section className="container py-14 md:py-28"><CampusCards /></section>
      <section className="bg-paper py-14 md:py-28">
        <div className="container">
          <SectionHeading eyebrow="At both campuses" title="What every SKPS child can count on" />
          <div className="mt-8 md:mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SHARED.map((s, i) => (
              <Reveal key={s.title} delay={i * 80} className="border-t border-gold-400 pt-6">
                <h3 className="text-xl font-medium text-ink-950">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-900/65">{s.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="container py-14 md:py-28">
        <SectionHeading eyebrow="Find us" title="Visit either campus" />
        <div className="mt-8 md:mt-12 grid gap-8 lg:grid-cols-2">
          {CAMPUSES.map((c) => <MapCard key={c.id} campus={c} />)}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
