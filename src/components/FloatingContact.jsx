import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaWhatsapp } from 'react-icons/fa';
import { FiPhone, FiArrowRight } from 'react-icons/fi';
import { SITE } from '../data/site';

// Phones: a fixed action bar at the bottom (thumb reach).
// Desktop: a floating WhatsApp button.
export default function FloatingContact() {
  const { pathname } = useLocation();
  if (pathname === '/login') return null;
  const wa = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent('Hello, I would like to know about admissions at Shree Krishna Public School.')}`;
  return (
    <>
      <nav
        aria-label="Quick contact"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-ink-900/10 bg-paper/95 backdrop-blur-xl md:hidden"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        <div className="grid h-16 grid-cols-3 gap-2 px-3 py-2">
          <a href={`tel:${SITE.phone2}`} className="flex items-center justify-center gap-2 rounded-full border border-ink-900/15 text-sm font-semibold text-ink-950">
            <FiPhone /> Call
          </a>
          <a href={wa} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 rounded-full bg-[#1f9d55] text-sm font-semibold text-white">
            <FaWhatsapp size={18} /> WhatsApp
          </a>
          <Link to="/admissions#enquiry" className="flex items-center justify-center gap-1.5 rounded-full bg-gold-400 text-sm font-semibold text-ink-950">
            Apply <FiArrowRight />
          </Link>
        </div>
      </nav>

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
    </>
  );
}
