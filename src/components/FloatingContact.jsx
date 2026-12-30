import React from 'react';
import { useLocation } from 'react-router-dom';
import { FaWhatsapp } from 'react-icons/fa';
import { SITE } from '../data/site';

// A floating WhatsApp button, on larger screens only: on phones nothing covers the page.
export default function FloatingContact() {
  const { pathname } = useLocation();
  if (pathname === '/login') return null;
  const wa = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent('Hello, I would like to know about admissions at Shree Krishna Public School.')}`;
  return (
    <a
      href={wa}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 z-40 hidden h-14 items-center gap-2 rounded-full bg-[#1f9d55] pl-4 pr-5 text-white shadow-lift transition hover:-translate-y-0.5 md:flex"
      aria-label="Chat with the school on WhatsApp"
    >
      <FaWhatsapp size={26} />
      <span className="text-sm font-semibold">Chat with us</span>
    </a>
  );
}
