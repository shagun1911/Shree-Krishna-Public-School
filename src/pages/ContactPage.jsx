import React from 'react';
import { FiPhone, FiMail, FiClock } from 'react-icons/fi';
import { FaWhatsapp, FaInstagram, FaFacebookF } from 'react-icons/fa';
import { Reveal, SectionHeading, PageHero, useSeo } from '../components/ui';
import { EnquiryForm, MapCard } from '../components/sections';
import { CAMPUSES, SITE } from '../data/site';

export default function ContactPage() {
  useSeo({
    title: 'Contact Us',
    description: `Call ${SITE.phoneDisplay} or ${SITE.phone2Display}, email ${SITE.email}, or visit Shree Krishna Public School in Udairamsar or LKPS English Academy in Gangashahar, Bikaner.`,
    path: '/contact',
  });
  const ways = [
    { icon: FiPhone, label: 'Admissions', value: SITE.phone2Display, href: `tel:${SITE.phone2}` },
    { icon: FiPhone, label: 'School office', value: SITE.phoneDisplay, href: `tel:${SITE.phone}` },
    { icon: FaWhatsapp, label: 'WhatsApp', value: 'Message the office', href: `https://wa.me/${SITE.whatsapp}` },
    { icon: FiMail, label: 'Email', value: SITE.email, href: `mailto:${SITE.email}` },
  ];
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={<>We would love <em className="text-gold-300">to hear from you</em></>}
        intro="Call, message or visit us. Our office is open Monday to Saturday, 8:00 AM to 4:00 PM."
        image="/images/gallery/photo_2026-02-05 18.28.52.jpeg"
      />
      <section className="container py-14 md:py-28">
        <div className="grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {ways.map((w, i) => (
            <Reveal key={w.label} delay={i * 60}>
              <a href={w.href} target={w.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="card group flex h-full items-center gap-4 p-4 transition hover:-translate-y-1 hover:shadow-lift sm:block sm:p-7">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gold-50 text-gold-600 ring-1 ring-gold-200 transition group-hover:bg-gold-400 group-hover:text-ink-950"><w.icon /></span>
                <span className="min-w-0">
                  <span className="block text-[11px] font-semibold uppercase tracking-eyebrow text-ink-900/50 sm:mt-6">{w.label}</span>
                  <span className="mt-1 block break-all font-medium text-ink-950 sm:mt-2 sm:text-lg">{w.value}</span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl bg-sand px-6 py-5 sm:flex-row sm:items-center">
          <p className="flex items-center gap-3 text-ink-900/70"><FiClock className="text-gold-500" /> {SITE.hours}</p>
          <div className="flex flex-wrap gap-2">
            <a href={SITE.social.instagram} target="_blank" rel="noreferrer" className="btn-outline px-4 py-2"><FaInstagram /> SKPS</a>
            <a href={SITE.social.instagramLkps} target="_blank" rel="noreferrer" className="btn-outline px-4 py-2"><FaInstagram /> LKPS</a>
            <a href={SITE.social.facebook} target="_blank" rel="noreferrer" className="btn-outline px-4 py-2"><FaFacebookF /> Facebook</a>
          </div>
        </Reveal>
      </section>

      <section className="bg-paper py-14 md:py-28">
        <div className="container grid gap-8 lg:gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Send a message" title="Admission enquiry" intro="Fill this in and it opens WhatsApp with your details, ready to send to our office." />
          </div>
          <div className="lg:col-span-8"><EnquiryForm /></div>
        </div>
      </section>

      <section className="container py-14 md:py-28">
        <SectionHeading eyebrow="Visit" title="Our two campuses" />
        <div className="mt-8 md:mt-12 grid gap-8 lg:grid-cols-2">
          {CAMPUSES.map((c) => <MapCard key={c.id} campus={c} />)}
        </div>
      </section>
    </>
  );
}
