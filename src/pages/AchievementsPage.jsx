import React, { useEffect, useState } from 'react';
import { FiX } from 'react-icons/fi';
import { CtaBand, Img, Reveal, SectionHeading, PageHero, useSeo } from '../components/ui';
import { Achievers, Result2026 } from '../components/sections';
import { BOARD_TOPPERS, CERTIFICATES, HONOURS } from '../data/site';

export default function AchievementsPage() {
  useSeo({
    title: 'Achievements & Results',
    description: 'Result 2026: 22 NEET & JEE selections, school topper 647/720 (MBBS, AIIMS Raipur), IIT Roorkee and IIT Guwahati. Plus RBSE results, Olympiad gold medals and the Best Principal Award: the achievements of Shree Krishna Public School, Udairamsar, Bikaner.',
    path: '/achievements',
  });
  const [zoom, setZoom] = useState(null);
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setZoom(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <PageHero
        eyebrow="Achievements"
        title={<>Results that speak <em className="text-gold-300">for our students</em></>}
        intro="Doctors, engineers, board toppers, Olympiad champions and black belts. Every one of them started in an SKPS classroom."
        image="/images/gallery/photo_2026-02-05 18.30.19.jpeg"
      />

      <Result2026 full />

      <section className="container pt-14 md:pt-28">
        <SectionHeading eyebrow="Earlier years" title="The names before them" intro="NEET and JEE results from earlier batches." />
      </section>
      <Achievers dark={false} heading={false} flushTop />

      <section className="container py-14 md:py-28">
        <div className="grid gap-8 lg:gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Board results" title={`${BOARD_TOPPERS.title} toppers`} intro="Students who scored 95% and above in the Rajasthan Board Class 10 exams." />
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {BOARD_TOPPERS.students.map((s, i) => (
              <Reveal key={s.name} delay={(i % 2) * 60} className="flex items-center justify-between rounded-2xl border border-ink-900/[0.07] bg-paper px-6 py-5">
                <span className="text-lg text-ink-950">{s.name}</span>
                <span className="font-display text-3xl text-gold-600">{s.score}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-14 md:py-28">
        <div className="container">
          <SectionHeading eyebrow="Honours" title="Medals and recognition" />
          <div className="mt-8 md:mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {HONOURS.map((h, i) => (
              <Reveal key={h.title} delay={i * 60} className="border-t border-gold-400 pt-6">
                <p className="font-display text-4xl text-ink-950">{h.figure}</p>
                <p className="mt-4 font-medium text-ink-950">{h.title}</p>
                <p className="mt-1 text-sm text-ink-900/60">{h.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container py-14 md:py-28">
        <SectionHeading eyebrow="Certificates" title="Awards and coverage" intro="Tap any certificate to see it in full." />
        <div className="mt-8 md:mt-14 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-5">
          {CERTIFICATES.map((c, i) => (
            <Reveal key={c.src} delay={i * 60}>
              <button type="button" onClick={() => setZoom(c)} className="group block w-full text-left">
                <div className="aspect-[3/4] overflow-hidden rounded-2xl border border-ink-900/[0.07] bg-white p-2 shadow-soft transition group-hover:shadow-lift">
                  <Img src={c.src} alt={c.title} sizes="(min-width: 1024px) 20vw, 50vw" className="h-full w-full rounded-xl object-cover object-top" />
                </div>
                <p className="mt-4 font-medium text-ink-950">{c.title}</p>
                <p className="text-sm text-ink-900/55">{c.text}</p>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      {zoom && (
        <div className="fixed inset-0 z-[60] grid place-items-center bg-ink-950/90 p-4 backdrop-blur" onClick={() => setZoom(null)} role="dialog" aria-modal="true" aria-label={zoom.title}>
          <button type="button" className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white" aria-label="Close"><FiX size={22} /></button>
          <img src={zoom.src} alt={zoom.title} className="max-h-[88vh] max-w-full rounded-xl" />
        </div>
      )}

      <CtaBand />
    </>
  );
}
