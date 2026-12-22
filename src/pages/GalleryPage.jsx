import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { FiX, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { CtaBand, Img, PageHero, useSeo } from '../components/ui';
import { GALLERY } from '../data/site';

const CATS = ['All', ...Array.from(new Set(GALLERY.map((g) => g.cat)))];

export default function GalleryPage() {
  useSeo({
    title: 'Gallery',
    description: 'Photos from Shree Krishna Public School and LKPS English Academy, Bikaner: Olympiad medal winners, results, felicitations and early years.',
    path: '/gallery',
  });
  const [cat, setCat] = useState('All');
  const [idx, setIdx] = useState(-1);
  const items = useMemo(() => (cat === 'All' ? GALLERY : GALLERY.filter((g) => g.cat === cat)), [cat]);

  const step = useCallback((d) => setIdx((i) => (i + d + items.length) % items.length), [items.length]);
  useEffect(() => {
    if (idx < 0) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setIdx(-1);
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [idx, step]);

  const current = items[idx];

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title={<>Moments from <em className="text-gold-300">school life</em></>}
        intro="Medal winners, toppers, celebrations and our youngest learners at play."
        image="/images/gallery/photo_2026-02-05 18.30.04.jpeg"
      />
      <section className="container py-16 md:py-14 md:py-24">
        <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-2" role="tablist" aria-label="Photo categories">
          {CATS.map((c) => (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={cat === c}
              onClick={() => setCat(c)}
              className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-medium transition ${cat === c ? 'bg-ink-950 text-white' : 'border border-ink-900/10 bg-paper text-ink-900/70 hover:border-ink-900/30'}`}
            >
              {c}
              <span className="ml-2 opacity-50">{c === 'All' ? GALLERY.length : GALLERY.filter((g) => g.cat === c).length}</span>
            </button>
          ))}
        </div>

        <div className="mt-10 columns-2 gap-4 md:columns-3 lg:columns-4 [&>*]:mb-4">
          {items.map((g, i) => (
            <button key={g.src} type="button" onClick={() => setIdx(i)} className="group block w-full break-inside-avoid overflow-hidden rounded-2xl bg-sand" aria-label={`Open photo: ${g.alt}`}>
              <Img src={g.src} alt={g.alt} sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw" className="w-full transition duration-700 group-hover:scale-[1.04]" />
            </button>
          ))}
        </div>
      </section>

      {current && (
        <div className="fixed inset-0 z-[60] flex flex-col bg-ink-950/95 backdrop-blur" role="dialog" aria-modal="true" aria-label={current.alt}>
          <div className="flex items-center justify-between p-5 text-white/70">
            <p className="text-sm">{idx + 1} / {items.length} · {current.cat}</p>
            <button type="button" onClick={() => setIdx(-1)} className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white" aria-label="Close"><FiX size={22} /></button>
          </div>
          <div className="relative flex flex-1 items-center justify-center px-4 pb-6" onClick={() => setIdx(-1)}>
            <img src={encodeURI(current.src)} alt={current.alt} className="max-h-[78vh] max-w-full rounded-xl object-contain" onClick={(e) => e.stopPropagation()} />
            <button type="button" onClick={(e) => { e.stopPropagation(); step(-1); }} className="absolute left-3 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white md:left-8" aria-label="Previous photo"><FiChevronLeft size={24} /></button>
            <button type="button" onClick={(e) => { e.stopPropagation(); step(1); }} className="absolute right-3 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white md:right-8" aria-label="Next photo"><FiChevronRight size={24} /></button>
          </div>
          <p className="pb-8 text-center text-white/80">{current.alt}</p>
        </div>
      )}
      <CtaBand />
    </>
  );
}
