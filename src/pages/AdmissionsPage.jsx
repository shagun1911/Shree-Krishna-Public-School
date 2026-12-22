import React from 'react';
import { FiPhone, FiMail, FiClock, FiFileText } from 'react-icons/fi';
import { Reveal, SectionHeading, PageHero, useSeo } from '../components/ui';
import { CampusCards, EnquiryForm, Faq } from '../components/sections';
import { ADMISSION_STEPS, DOCUMENTS, FAQS, SITE } from '../data/site';

export default function AdmissionsPage() {
  useSeo({
    title: `Admissions ${SITE.admissionsYear}`,
    description: `Admissions open for ${SITE.admissionsYear} at Shree Krishna Public School, Udairamsar (Nursery to Class 12) and LKPS English Academy, Gangashahar (Pre-Nursery to Class 5). Send an enquiry or call ${SITE.phone2Display}.`,
    path: '/admissions',
  });
  return (
    <>
      <PageHero
        eyebrow={`Admissions ${SITE.admissionsYear}`}
        title={<>Begin your child’s journey <em className="text-gold-300">with us</em></>}
        intro="Admissions are open at both campuses, Pre-Nursery to Class 12. Send an enquiry and our office will call you back."
        image="/images/gallery/photo_2026-02-05 18.30.24.jpeg"
      >
        <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap md:mt-10">
          <a href="#enquiry" className="btn-gold">Send an enquiry</a>
          <a href={`tel:${SITE.phone2}`} className="btn-ghost-light"><FiPhone /> {SITE.phone2Display}</a>
        </div>
      </PageHero>

      <section className="container py-14 md:py-28">
        <SectionHeading eyebrow="How it works" title="Five simple steps" />
        <ol className="mt-8 md:mt-14 grid gap-6 md:grid-cols-5">
          {ADMISSION_STEPS.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 70} className="relative">
              <div className="flex items-center gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-gold-400 font-display text-lg text-ink-950">{i + 1}</span>
                {i < ADMISSION_STEPS.length - 1 && <span className="hidden h-px flex-1 bg-gold-300/70 md:block" />}
              </div>
              <h3 className="mt-6 text-xl font-medium text-ink-950">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-900/65">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <section id="enquiry" className="bg-paper py-14 md:py-28">
        <div className="container grid gap-8 lg:gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Enquiry" title="Tell us about your child" intro="Fill this in and press send. It opens WhatsApp with your details ready for our office." />
            <Reveal className="mt-6 space-y-1 text-[15px] text-ink-900/70 md:mt-10">
              <a href={`tel:${SITE.phone2}`} className="flex min-h-[44px] items-center gap-3 hover:text-ink-950"><FiPhone className="text-gold-500" /> {SITE.phone2Display} <span className="text-ink-900/45">Admissions</span></a>
              <a href={`tel:${SITE.phone}`} className="flex min-h-[44px] items-center gap-3 hover:text-ink-950"><FiPhone className="text-gold-500" /> {SITE.phoneDisplay} <span className="text-ink-900/45">Office</span></a>
              <a href={`mailto:${SITE.email}`} className="flex min-h-[44px] items-center gap-3 break-all hover:text-ink-950"><FiMail className="text-gold-500" /> {SITE.email}</a>
              <p className="flex items-center gap-3"><FiClock className="text-gold-500" /> {SITE.hours}</p>
            </Reveal>
            <Reveal className="mt-10 rounded-2xl border border-ink-900/[0.07] bg-ivory p-6">
              <p className="flex items-center gap-2 font-medium text-ink-950"><FiFileText className="text-gold-500" /> Documents to bring</p>
              <ul className="mt-4 space-y-2 text-[15px] text-ink-900/65">
                {DOCUMENTS.map((d) => <li key={d} className="flex gap-2"><span className="mt-2 h-1 w-1 shrink-0 rotate-45 bg-gold-500" />{d}</li>)}
              </ul>
              <p className="mt-4 text-sm text-ink-900/50">The office will confirm the full list and fees when you visit.</p>
            </Reveal>
          </div>
          <div className="lg:col-span-8"><EnquiryForm /></div>
        </div>
      </section>

      <section className="container py-14 md:py-28">
        <SectionHeading eyebrow="Choose a campus" title="Where will your child study?" />
        <div className="mt-8 md:mt-14"><CampusCards /></div>
      </section>

      <section className="bg-paper py-14 md:py-28">
        <div className="container grid gap-8 lg:gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4"><SectionHeading eyebrow="Questions" title="Admissions FAQ" /></div>
          <div className="lg:col-span-8"><Faq items={FAQS} /></div>
        </div>
      </section>
    </>
  );
}
