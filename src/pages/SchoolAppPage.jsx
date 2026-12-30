import React from 'react';
import { FiArrowRight, FiBell, FiBarChart2, FiEdit3, FiMessageCircle, FiPhone, FiPlayCircle, FiUsers } from 'react-icons/fi';
import { CtaBand, Reveal, SectionHeading, PageHero, useSeo } from '../components/ui';
import { SITE } from '../data/site';

const FEATURES = [
  { icon: FiEdit3, title: 'Online tests', text: 'Students write class tests on their phone, and practise with past exam papers.' },
  { icon: FiBarChart2, title: 'Results', text: 'Marks, class rank and progress in every subject, in one place.' },
  { icon: FiPlayCircle, title: 'Lectures', text: 'Video lessons chosen by our teachers, sorted by subject and chapter.' },
  { icon: FiMessageCircle, title: 'Ask a teacher', text: 'Send a doubt as text, a photo or a voice note, and get an answer from your teacher.' },
  { icon: FiBell, title: 'School notices', text: 'Holidays, exam dates and events, straight from the school office.' },
  { icon: FiUsers, title: 'One login per family', text: 'Parents use the same login as their child.' },
];

const STEPS = [
  { title: 'Get your login slip', text: 'The school gives each student a login ID and a first password.' },
  { title: 'Open the app and sign in', text: 'It works in the browser of any phone or computer. There is nothing to download.' },
  { title: 'Choose your own password', text: 'The app asks for a new password the first time. Keep it private.' },
];

export default function SchoolAppPage() {
  useSeo({
    title: 'Shree Krishna School App: Student & Parent Login',
    description: 'The Shree Krishna Public School app (SKPS App), Udairamsar, Bikaner: online tests, results, lectures, doubts and notices for students and parents. Sign in here.',
    path: '/school-app',
  });
  return (
    <>
      <PageHero
        eyebrow="SKPS App"
        title={<>Shree Krishna <em className="text-gold-300">School App</em></>}
        intro="Tests, results, lectures and school notices for students and parents of Shree Krishna Public School, in one place."
        image="/images/school-building.png"
      >
        <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap md:mt-10">
          <a href={SITE.loginHref} className="btn-gold">Open the app <FiArrowRight /></a>
          <a href={`tel:${SITE.phone}`} className="btn-ghost-light"><FiPhone /> Need help? {SITE.phoneDisplay}</a>
        </div>
      </PageHero>
      <section className="container py-14 md:py-28">
        <SectionHeading eyebrow="What it does" title="School, on your phone" />
        <div className="mt-8 grid gap-6 md:mt-14 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 80} className="card p-8">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-gold-50 text-gold-600 ring-1 ring-gold-200"><f.icon /></span>
              <h3 className="mt-6 text-2xl font-medium text-ink-950">{f.title}</h3>
              <p className="mt-3 leading-relaxed text-ink-900/65">{f.text}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="bg-sand/60 py-14 md:py-28">
        <div className="container">
          <SectionHeading eyebrow="First time?" title="How to sign in" />
          <ol className="mt-8 grid gap-6 md:mt-14 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 80} className="card p-8">
                <p className="font-display text-3xl text-gold-600">{i + 1}</p>
                <h3 className="mt-4 text-2xl font-medium text-ink-950">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-900/65">{s.text}</p>
              </Reveal>
            ))}
          </ol>
          <Reveal className="mt-10 text-ink-900/70">
            Forgot your password? Ask your class teacher or the school office to reset it.
          </Reveal>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
