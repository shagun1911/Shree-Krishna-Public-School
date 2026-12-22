import React from 'react';
import { CtaBand, ICONS, Img, Reveal, SectionHeading, PageHero, useSeo } from '../components/ui';
import { FACILITIES, GALLERY } from '../data/site';

export default function FacilitiesPage() {
  useSeo({
    title: 'Facilities',
    description: 'Library, science and computer labs, sports ground, karate, art and music, auditorium, medical room and school buses at Shree Krishna Public School, Bikaner.',
    path: '/facilities',
  });
  return (
    <>
      <PageHero
        eyebrow="Facilities"
        title={<>Everything a child needs <em className="text-gold-300">to grow</em></>}
        intro="Classrooms, labs, a library and playing fields: spaces for study, sport and creativity at both campuses."
        image="/images/gallery/photo_2026-02-05 18.30.27.jpeg"
      />
      <section className="container py-14 md:py-28">
        <div className="grid gap-px overflow-hidden rounded-3xl border border-ink-900/[0.07] bg-ink-900/[0.07] sm:grid-cols-2 lg:grid-cols-3">
          {FACILITIES.map((f, i) => {
            const Icon = ICONS[f.icon];
            return (
              <Reveal key={f.title} delay={(i % 3) * 70} className="group bg-paper p-9 transition hover:bg-white">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-gold-50 text-gold-600 ring-1 ring-gold-200 transition group-hover:bg-gold-400 group-hover:text-ink-950">
                  <Icon className="h-5 w-5" />
                </span>
                <h2 className="mt-7 text-2xl font-medium text-ink-950">{f.title}</h2>
                <p className="mt-3 leading-relaxed text-ink-900/65">{f.text}</p>
              </Reveal>
            );
          })}
        </div>
      </section>
      <section className="bg-paper py-14 md:py-28">
        <div className="container grid items-center gap-14 lg:grid-cols-2">
          <SectionHeading
            eyebrow="Beyond the classroom"
            title="Sport, karate and the stage"
            intro="Our students won 25 sports medals and 5 karate black belts in a single year, and have taken gold in games four years running. Annual functions and cultural festivals give every child a turn on stage."
          />
          <div className="grid grid-cols-2 gap-4">
            {[GALLERY[4], GALLERY[11]].map((g, i) => (
              <Reveal key={g.src} delay={i * 100} className={`overflow-hidden rounded-2xl ${i === 1 ? 'mt-12' : ''}`}>
                <Img src={g.src} alt={g.alt} sizes="(min-width: 1024px) 25vw, 50vw" className="aspect-[3/4] w-full object-cover" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
