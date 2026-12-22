import React from 'react';
import { CtaBand, Reveal, SectionHeading, PageHero, useSeo } from '../components/ui';
import { Leadership, PrincipalNote, Story } from '../components/sections';
import { PILLARS, yearsSince } from '../data/site';

const VALUES = ['Integrity', 'Excellence', 'Compassion', 'Discipline', 'Respect'];

const TIMELINE = [
  { year: '2004', text: 'Mr. Birendra Singh Yadav starts the school in Udairamsar, teaching under a tree.' },
  { year: 'Early years', text: 'He drives the school bus at 4 AM, teaches by day and tutors students for free in the evening.' },
  { year: 'Growth', text: 'Senior secondary classes under RBSE. Students start reaching MBBS and engineering colleges every year.' },
  { year: '2024', text: 'LKPS English Academy opens in Gangashahar, Bikaner, for Pre-Nursery to Class 5.' },
  { year: 'Recognition', text: 'Best Principal Award from Indian Talent Olympiad: among the top 1,000 of 15 lakh schools. 38 Olympiad golds in one year.' },
];

export default function AboutPage() {
  useSeo({
    title: 'About Us',
    description: 'The story of Shree Krishna Public School, Udairamsar: founded in 2004 by Mr. Birendra Singh Yadav and Mrs. Suresh Yadav on the belief that values come before money.',
    path: '/about',
  });
  return (
    <>
      <PageHero
        eyebrow="About SKPS"
        title={<>{yearsSince()} years of values, <em className="text-gold-300">discipline</em> and results</>}
        intro="Shree Krishna Public School was built by a family that believed every child deserves a good education, whatever their background."
        image="/images/gallery/photo_2026-02-05 18.30.06.jpeg"
      />

      <section id="story" className="container py-14 md:py-28"><Story /></section>

      <section className="bg-paper py-14 md:py-28">
        <div className="container grid gap-8 lg:gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Our journey" title="How a school grew from a single tree" />
          </div>
          <ol className="relative border-l border-gold-300/70 lg:col-span-8">
            {TIMELINE.map((t, i) => (
              <Reveal as="li" key={t.year} delay={i * 60} className="relative pb-12 pl-10 last:pb-0">
                <span className="absolute -left-[7px] top-2 h-3.5 w-3.5 rotate-45 border border-gold-500 bg-paper" />
                <p className="text-[11px] font-semibold uppercase tracking-eyebrow text-gold-600">{t.year}</p>
                <p className="mt-2 font-display text-xl leading-snug text-ink-950 md:text-2xl">{t.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="container py-14 md:py-28">
        <div className="grid gap-6 md:grid-cols-2">
          <Reveal className="rounded-3xl bg-ink-950 p-10 text-white md:p-12">
            <p className="eyebrow eyebrow-light">Our mission</p>
            <p className="mt-6 font-display text-2xl leading-snug md:text-3xl">
              To provide quality education that empowers students to become responsible citizens with strong moral values and academic excellence.
            </p>
          </Reveal>
          <Reveal delay={100} className="rounded-3xl border border-ink-900/[0.07] bg-paper p-10 md:p-12">
            <p className="eyebrow">Our vision</p>
            <p className="mt-6 font-display text-2xl leading-snug text-ink-950 md:text-3xl">
              To be a leading school, recognised for academic excellence, innovation and the all-round growth of every student.
            </p>
          </Reveal>
        </div>
        <Reveal className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 rounded-3xl border border-gold-300/50 bg-gold-50 px-8 py-7">
          <span className="text-[11px] font-semibold uppercase tracking-eyebrow text-gold-700">Our values</span>
          {VALUES.map((v) => <span key={v} className="font-display text-xl text-ink-950">{v}</span>)}
        </Reveal>
      </section>

      <section id="leadership" className="bg-paper py-14 md:py-28">
        <div className="container">
          <SectionHeading align="center" eyebrow="Leadership" title="The family behind the school" />
          <div className="mt-8 md:mt-16"><Leadership /></div>
        </div>
      </section>

      <PrincipalNote />

      <section className="bg-sand/60 py-14 md:py-28">
        <div className="container">
          <SectionHeading eyebrow="What we stand for" title="Four promises to every family" />
          <div className="mt-8 md:mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((p, i) => (
              <Reveal key={p.title} delay={i * 80} className="card p-8">
                <p className="font-display text-4xl text-gold-400">0{i + 1}</p>
                <h3 className="mt-6 text-xl font-medium text-ink-950">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-900/65">{p.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
