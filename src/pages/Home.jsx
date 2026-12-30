import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiArrowUpRight } from 'react-icons/fi';
import { Arch, CtaBand, Img, Reveal, SectionHeading, useSeo } from '../components/ui';
import { CampusCards, Faq, PrincipalNote, Result2026, Story } from '../components/sections';
import { FAQS, GALLERY, HONOURS, PILLARS, SITE, STATS } from '../data/site';

function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink-950 text-white">
      <div className="grain absolute inset-0 opacity-60" aria-hidden />
      <div className="absolute -left-40 top-1/3 h-[520px] w-[520px] rounded-full bg-ink-700/40 blur-3xl" aria-hidden />
      <div className="absolute right-0 top-0 h-[420px] w-[420px] rounded-full bg-gold-500/10 blur-3xl" aria-hidden />

      <div className="container relative grid items-center gap-10 pb-10 pt-28 md:gap-14 md:pb-16 md:pt-40 lg:grid-cols-12 lg:gap-10 lg:pb-24 lg:pt-48">
        <div className="lg:col-span-6 xl:col-span-6">
          <p className="eyebrow eyebrow-light animate-fade-up">Udairamsar · Bikaner · Since {SITE.founded}</p>
          <h1 className="mt-4 animate-fade-up font-medium" style={{ animationDelay: '80ms' }}>
            <span className="block text-xl leading-snug text-gold-300 sm:text-2xl">{SITE.name}, Udairamsar</span>{' '}
            <span className="mt-3 block text-[2.5rem] leading-[1.04] sm:text-6xl md:mt-4 xl:text-[4.6rem]">
              Rooted in values,
              <br />
              <em className="font-normal text-gold-300">proven by results.</em>
            </span>
          </h1>
          <p className="mt-5 max-w-xl animate-fade-up text-base leading-relaxed text-white/70 md:mt-7 md:text-lg" style={{ animationDelay: '160ms' }}>
            For more than twenty years Shree Krishna Public School has given the children of Udairamsar and Bikaner a
            disciplined, caring education, and sent them on to MBBS, IIT and beyond.
          </p>
          <div className="mt-8 grid animate-fade-up gap-3 sm:flex sm:flex-wrap md:mt-10" style={{ animationDelay: '240ms' }}>
            <Link to="/admissions" className="btn-gold px-7 py-3.5 text-[15px]">
              Admissions {SITE.admissionsYear} <FiArrowRight />
            </Link>
            <Link to="/campuses" className="btn-ghost-light px-7 py-3.5 text-[15px]">Explore our campuses</Link>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[400px] sm:max-w-[560px] lg:col-span-6">
          <div className="grid grid-cols-12 items-end gap-4">
            <Arch
              src="/images/gallery/photo_2026-02-05 18.29.56.jpeg"
              alt="Olympiad medal winners with Principal Mrs. Suresh Yadav"
              eager
              sizes="(min-width: 1024px) 340px, 60vw"
              className="col-span-7 aspect-[3/4] animate-fade-up"
              imgClass="object-[50%_30%]"
            />
            <div className="col-span-5 space-y-4">
              <Arch
                src="/images/gallery/photo_2026-02-05 18.30.26.jpeg"
                alt="A young student at LKPS English Academy"
                eager
                sizes="(min-width: 1024px) 240px, 40vw"
                className="aspect-[3/4] animate-fade-up"
              />
              <div className="animate-fade-up rounded-2xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur sm:p-5" style={{ animationDelay: '200ms' }}>
                <p className="whitespace-nowrap font-display text-2xl text-gold-300 sm:text-3xl">647<span className="text-sm text-white/40 sm:text-base"> / 720</span></p>
                <p className="mt-1 text-xs text-white/65 sm:text-sm">NEET 2026 · Shree Krishan Siyag, AIIMS Raipur</p>
              </div>
            </div>
          </div>
          <div className="absolute -left-4 top-8 hidden animate-fade-up rounded-2xl bg-paper px-5 py-4 text-ink-950 shadow-lift sm:block md:-left-10" style={{ animationDelay: '320ms' }}>
            <p className="text-[10px] font-semibold uppercase tracking-eyebrow text-gold-600">Indian Talent Olympiad</p>
            <p className="mt-1 font-display text-lg leading-tight">Top 1,000 of 15 lakh schools</p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="container relative pb-10 md:pb-14">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="bg-ink-950/80 px-4 py-5 backdrop-blur md:px-8 md:py-6">
              <p className="font-display text-[1.75rem] text-white md:text-4xl">{s.value}</p>
              <p className="mt-1 text-[13px] leading-snug text-white/55 md:text-sm">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HonoursMarquee() {
  const items = [
    'Result 2026: 22 NEET & JEE selections',
    '16 future doctors · MBBS at AIIMS Raipur',
    'IIT Roorkee · IIT Guwahati',
    'Best Principal Award · Indian Talent Olympiad',
    '38 Olympiad gold medals in one year',
    '5 karate black belts in one year',
    'RBSE affiliated · Senior Secondary',
    'Two campuses in Bikaner',
  ];
  return (
    <div className="overflow-hidden border-y border-gold-300/40 bg-sand py-4" aria-label="Highlights">
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap hover:[animation-play-state:paused]">
        {[...items, ...items].map((t, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-base text-ink-900/80 md:text-lg">
            {t}
            <span className="h-1.5 w-1.5 rotate-45 bg-gold-500" aria-hidden />
          </span>
        ))}
      </div>
    </div>
  );
}

function Pillars() {
  return (
    <section className="bg-paper py-14 md:py-28">
      <div className="container">
        <SectionHeading
          align="center"
          eyebrow="Why families choose SKPS"
          title="A school that treats every child as its own"
          intro="Founded on the belief that values come before money, we pair a demanding education with real care."
        />
        <div className="rail mt-8 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 md:mt-16 lg:grid-cols-4">
          {PILLARS.map((p, i) => (
            <Reveal key={p.title} delay={i * 90} className="group relative w-[78%] rounded-3xl border border-ink-900/[0.07] bg-ivory p-7 sm:w-auto md:p-8 transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-lift">
              <p className="font-display text-4xl text-gold-400/70 md:text-5xl">0{i + 1}</p>
              <h3 className="mt-6 text-2xl md:mt-8 font-medium text-ink-950">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-ink-900/65">{p.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Honours() {
  return (
    <section className="bg-paper py-14 md:py-28">
      <div className="container grid gap-8 lg:gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading
            eyebrow="Honours"
            title="Recognised far beyond Bikaner"
            intro="Awards, medals and certificates earned by our students and teachers."
          />
          <Reveal className="mt-8">
            <Link to="/achievements" className="btn-outline">See the certificates <FiArrowRight /></Link>
          </Reveal>
        </div>
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-ink-900/[0.07] bg-ink-900/[0.07] lg:col-span-8">
          {HONOURS.map((h, i) => (
            <Reveal key={h.title} delay={(i % 2) * 80} className={`bg-paper p-5 md:p-8 ${i === 0 ? 'col-span-2' : ''}`}>
              <p className={`font-display font-medium text-ink-950 ${i === 0 ? 'text-[2.6rem] md:text-6xl' : 'text-3xl md:text-4xl'}`}>{h.figure}</p>
              <p className="mt-3 font-medium text-ink-950 md:mt-4 md:text-lg">{h.title}</p>
              <p className="mt-1 text-sm text-ink-900/60 md:text-base">{h.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function GalleryStrip() {
  const picks = [GALLERY[1], GALLERY[22], GALLERY[13], GALLERY[2], GALLERY[16]];
  return (
    <section className="py-14 md:py-28">
      <div className="container">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading eyebrow="Life at SKPS" title="Moments we are proud of" />
          <Reveal><Link to="/gallery" className="btn-outline">Open the gallery <FiArrowUpRight /></Link></Reveal>
        </div>
        <div className="mt-8 md:mt-14 grid auto-rows-[150px] grid-cols-2 gap-3 md:auto-rows-[220px] md:grid-cols-4 md:gap-4">
          {picks.map((p, i) => (
            <Reveal key={p.src} delay={i * 70} className={`group overflow-hidden rounded-2xl ${i === 0 ? 'col-span-2 row-span-2' : ''}`}>
              <Img src={p.src} alt={p.alt} sizes={i === 0 ? '(min-width: 768px) 50vw, 100vw' : '25vw'} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  useSeo({
    description:
      'Shree Krishna Public School, Udairamsar, Bikaner: RBSE senior secondary school since 2004, with LKPS English Academy in Gangashahar. 22 NEET & JEE selections in 2026, school topper 647/720 (MBBS, AIIMS Raipur). Admissions open 2026-27.',
    path: '/',
  });
  return (
    <>
      <Hero />
      <HonoursMarquee />
      <Result2026 />
      <section className="container py-14 md:py-28"><Story compact /></section>
      <Pillars />
      <section className="py-14 md:py-28">
        <div className="container">
          <SectionHeading
            eyebrow="Two campuses, one family"
            title="From the first day of school to the last"
            intro="Start early years in Gangashahar and continue to Class 12 in Udairamsar, with the same values all the way."
          />
          <div className="mt-8 md:mt-14"><CampusCards /></div>
        </div>
      </section>
      <div className="bg-sand/60"><PrincipalNote /></div>
      <Honours />
      <GalleryStrip />
      <section className="bg-paper py-14 md:py-28">
        <div className="container grid gap-8 lg:gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Questions" title="What parents ask us" intro="Anything else? Call the office or message us on WhatsApp." />
          </div>
          <div className="lg:col-span-8"><Faq items={FAQS.slice(0, 5)} /></div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
