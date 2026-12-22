import React from 'react';
import { CtaBand, Reveal, SectionHeading, PageHero, useSeo } from '../components/ui';
import { Leadership } from '../components/sections';

// Departments only. Add real teacher names here when the school shares them;
// do not publish placeholder names.
const DEPARTMENTS = [
  { title: 'Science', text: 'Physics, Chemistry and Biology with lab practicals, and NEET and JEE guidance for senior students.' },
  { title: 'Mathematics', text: 'Strong basics in the early classes and problem-solving for boards and entrance exams.' },
  { title: 'Languages', text: 'English and Hindi, with reading, writing and confident speaking.' },
  { title: 'Social Science', text: 'History, geography and civics, connected to the world around our students.' },
  { title: 'Computer Science', text: 'Digital skills and computer lab sessions from the early classes.' },
  { title: 'Arts & Sports', text: 'Art and craft, music, dance, athletics, games and karate training.' },
  { title: 'Early Years (LKPS)', text: 'Teachers trained in early childhood education for Pre-Nursery to Class 5.' },
];

export default function FacultyPage() {
  useSeo({
    title: 'Faculty & Leadership',
    description: 'Meet the leadership and teaching departments of Shree Krishna Public School and LKPS English Academy, Bikaner.',
    path: '/faculty',
  });
  return (
    <>
      <PageHero
        eyebrow="Faculty"
        title={<>Teachers who treat every child <em className="text-gold-300">as their own</em></>}
        intro="More than 30 dedicated teachers across our two campuses, led by the family that founded the school."
        image="/images/gallery/photo_2026-02-05 18.30.08.jpeg"
      />
      <section className="container py-14 md:py-28">
        <SectionHeading align="center" eyebrow="Leadership" title="Guiding the school since 2004" />
        <div className="mt-8 md:mt-16"><Leadership /></div>
      </section>
      <section className="bg-paper py-14 md:py-28">
        <div className="container">
          <SectionHeading eyebrow="Departments" title="How we teach" intro="Every department pairs patient teaching with regular practice and tests, so no child is left behind." />
          <div className="mt-8 md:mt-14 grid gap-px overflow-hidden rounded-3xl border border-ink-900/[0.07] bg-ink-900/[0.07] sm:grid-cols-2 lg:grid-cols-4">
            {DEPARTMENTS.map((d, i) => (
              <Reveal key={d.title} delay={(i % 4) * 60} className="bg-paper p-8">
                <p className="font-display text-3xl text-gold-400">0{i + 1}</p>
                <h2 className="mt-6 text-xl font-medium text-ink-950">{d.title}</h2>
                <p className="mt-3 leading-relaxed text-ink-900/65">{d.text}</p>
              </Reveal>
            ))}
            <Reveal className="flex flex-col justify-center bg-ink-950 p-8 text-white">
              <p className="font-display text-5xl text-gold-300">30+</p>
              <p className="mt-3 text-white/70">teachers across two campuses</p>
            </Reveal>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
