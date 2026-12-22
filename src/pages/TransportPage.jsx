import React from 'react';
import { FiShield, FiMap, FiClock, FiPhone } from 'react-icons/fi';
import { CtaBand, Reveal, SectionHeading, PageHero, useSeo } from '../components/ui';
import { SITE } from '../data/site';

const POINTS = [
  { icon: FiShield, title: 'Safe and supervised', text: 'Trained drivers and an attendant on every bus. Safety comes first on every trip.' },
  { icon: FiMap, title: 'Wide coverage', text: 'Routes covering Udairamsar, Bikaner and the surrounding localities.' },
  { icon: FiClock, title: 'On time, every day', text: 'Fixed pick-up and drop timings so children reach school before assembly.' },
];

export default function TransportPage() {
  useSeo({
    title: 'School Transport',
    description: 'School bus service for Shree Krishna Public School, Udairamsar and LKPS English Academy, Gangashahar, with attendants on every bus. Call to check your route.',
    path: '/transport',
  });
  return (
    <>
      <PageHero
        eyebrow="Transport"
        title={<>Safely to school, <em className="text-gold-300">safely home</em></>}
        intro="Our buses have carried children to school since the very first days, when the founder drove the bus himself at 4 AM."
        image="/images/school-building.png"
      >
        <div className="mt-10">
          <a href={`tel:${SITE.phone}`} className="btn-gold"><FiPhone /> Check your route · {SITE.phoneDisplay}</a>
        </div>
      </PageHero>
      <section className="container py-14 md:py-28">
        <SectionHeading eyebrow="Our bus service" title="What parents can count on" />
        <div className="mt-8 md:mt-14 grid gap-6 md:grid-cols-3">
          {POINTS.map((p, i) => (
            <Reveal key={p.title} delay={i * 80} className="card p-9">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-gold-50 text-gold-600 ring-1 ring-gold-200"><p.icon /></span>
              <h2 className="mt-7 text-2xl font-medium text-ink-950">{p.title}</h2>
              <p className="mt-3 leading-relaxed text-ink-900/65">{p.text}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10 rounded-2xl bg-sand px-6 py-5 text-ink-900/70">
          Routes, stops and fees change each session. Call the office on{' '}
          <a href={`tel:${SITE.phone}`} className="font-medium text-ink-950 underline">{SITE.phoneDisplay}</a> to check the route for your area.
        </Reveal>
      </section>
      <CtaBand />
    </>
  );
}
