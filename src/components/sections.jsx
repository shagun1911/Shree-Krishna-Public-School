import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiArrowUpRight, FiMapPin, FiPlus, FiMinus, FiCheck, FiPhone, FiX, FiMaximize2, FiChevronDown } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { Img, Reveal, SectionHeading } from './ui';
import Dropdown from './Dropdown';
import {
  ACHIEVERS, BOARD_TOPPERS, CAMPUSES, FAQS, LEADERS, PRINCIPAL_MESSAGE, RESULT_2026, SITE, STORY,
} from '../data/site';

/* ---------- Achievers wall ---------- */
export function Achievers({ dark = true, heading = true, flushTop = false }) {
  return (
    <section className={`relative overflow-hidden ${dark ? 'bg-ink-950 text-white' : ''} ${flushTop ? 'pb-14 md:pb-28' : 'py-14 md:py-28'}`}>
      {dark && <div className="grain absolute inset-0 opacity-60" aria-hidden />}
      <div className="container relative">
        {heading && (
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading
              light={dark}
              eyebrow="Our achievers"
              title={<>From Udairamsar to <em className="text-gold-300 not-italic md:italic">MBBS and IIT</em></>}
              intro="Before 2026 too, our students reached MBBS and IIT year after year. A few of the names that make us proud."
            />
            <Reveal>
              <Link to="/achievements" className={dark ? 'btn-ghost-light' : 'btn-outline'}>
                All achievements <FiArrowRight />
              </Link>
            </Reveal>
          </div>
        )}

        <div className="rail mt-8 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-px sm:overflow-hidden sm:rounded-3xl sm:bg-white/10 sm:px-0 sm:pb-0 md:mt-14 lg:grid-cols-4">
          {ACHIEVERS.map((a, i) => (
            <Reveal key={a.name} delay={(i % 4) * 80} className="flex min-h-[220px] w-[72%] flex-col rounded-2xl border border-white/10 bg-ink-950 p-6 sm:w-auto sm:rounded-none sm:border-0 md:p-7">
              <p className="text-[11px] font-semibold uppercase tracking-eyebrow text-gold-300">{a.exam}</p>
              <p className="mt-6 font-display text-4xl font-medium text-white">
                {a.score}
                {a.outOf && <span className="text-xl text-white/40"> / {a.outOf}</span>}
              </p>
              <p className="mt-auto pt-8 text-lg font-medium text-white">{a.name}</p>
              <p className="mt-1 text-sm leading-snug text-white/55">{a.result}</p>
            </Reveal>
          ))}
          <Reveal delay={240} className="flex w-[80%] flex-col justify-between rounded-2xl bg-gold-400 p-6 text-ink-950 sm:w-auto sm:rounded-none md:p-7">
            <p className="text-[11px] font-semibold uppercase tracking-eyebrow">{BOARD_TOPPERS.title}</p>
            <ul className="mt-5 space-y-1.5 text-[15px]">
              {BOARD_TOPPERS.students.slice(0, 4).map((s) => (
                <li key={s.name} className="flex justify-between gap-3 border-b border-ink-950/10 pb-1.5">
                  <span>{s.name}</span><span className="font-semibold">{s.score}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-ink-950/70">+ {BOARD_TOPPERS.students.length - 4} more at 95% and above</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- Result 2026 (NEET & JEE) ---------- */
function Tag({ children, light }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${light ? 'bg-ink-950/10 text-ink-950' : 'bg-gold-400/15 text-gold-300'}`}>
      {children}
    </span>
  );
}

function PosterLightbox({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[80] flex flex-col bg-ink-950/95" role="dialog" aria-modal="true" aria-label="Result 2026 poster">
      <div className="flex items-center justify-between gap-3 px-4 py-3 text-white">
        <p className="text-sm text-white/70">Result {RESULT_2026.year} · <span className="sm:hidden">swipe to see all</span><span className="hidden sm:inline">official poster</span></p>
        <button type="button" onClick={onClose} className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-xl" aria-label="Close poster">
          <FiX />
        </button>
      </div>
      <div className="flex-1 overflow-auto overscroll-contain px-4 pb-6">
        <img
          src={RESULT_2026.poster}
          alt={`Shree Krishna Public School Udairamsar Result ${RESULT_2026.year}: 22 NEET and JEE selections`}
          className="mx-auto h-auto w-[920px] max-w-none rounded-lg sm:w-full sm:max-w-[1600px]"
        />
      </div>
    </div>
  );
}

export function Result2026({ full = false }) {
  const { topper, neet, others, totals } = RESULT_2026;
  const rest = neet.filter((n) => n.rank !== 1);
  const [showAll, setShowAll] = useState(full);
  const [poster, setPoster] = useState(false);
  const shown = showAll ? rest : rest.slice(0, 6);

  return (
    <section className="relative overflow-hidden bg-ink-950 py-14 text-white md:py-28" aria-labelledby="result-2026">
      <div className="grain absolute inset-0 opacity-60" aria-hidden />
      <div className="absolute -right-40 top-0 h-[480px] w-[480px] rounded-full bg-gold-500/10 blur-3xl" aria-hidden />
      <div className="container relative">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal className="max-w-2xl">
            <p className="eyebrow eyebrow-light">Result {RESULT_2026.year} · NEET &amp; JEE</p>
            <h2 id="result-2026" className="mt-3 text-[1.85rem] font-medium leading-[1.12] md:mt-4 md:text-[2.75rem]">
              22 selections. <em className="text-gold-300">16 future doctors.</em>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/70 md:mt-5 md:text-[17px]">
              Our 2026 batch earned seats at AIIMS Raipur, KGMU Lucknow, IIT Roorkee, IIT Guwahati and more. The pride of Udairamsar.
            </p>
          </Reveal>
          <Reveal>
            <button type="button" onClick={() => setPoster(true)} className="btn-ghost-light w-full sm:w-auto">
              <FiMaximize2 /> View result poster
            </button>
          </Reveal>
        </div>

        {/* Totals */}
        <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:mt-12 lg:grid-cols-4">
          {totals.map((t) => (
            <div key={t.label} className="bg-ink-950 px-4 py-5 md:px-8 md:py-6">
              <p className="font-display text-[1.9rem] text-gold-300 md:text-5xl">{t.value}</p>
              <p className="mt-1 text-[13px] leading-snug text-white/60 md:text-sm">{t.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-6 md:mt-10 lg:grid-cols-12 lg:gap-8">
          {/* Topper */}
          <Reveal className="lg:col-span-4">
            <article className="relative h-full overflow-hidden rounded-3xl bg-ivory p-6 text-center text-ink-950 md:p-8">
              <p className="text-[11px] font-semibold uppercase tracking-eyebrow text-gold-600">★ School topper ★</p>
              <div className="mx-auto mt-5 h-32 w-32 overflow-hidden rounded-full ring-4 ring-gold-400 ring-offset-4 ring-offset-ivory md:h-40 md:w-40">
                <img src={topper.photo} alt={`${topper.name}, NEET ${RESULT_2026.year} school topper`} width="324" height="324" loading="lazy" className="h-full w-full scale-[1.06] object-cover" />
              </div>
              <h3 className="mt-6 font-display text-2xl font-medium md:text-[1.75rem]">{topper.name}</h3>
              <p className="mt-1 font-medium text-ink-900/70">{topper.result}</p>
              <p className="mt-5 font-display text-6xl font-medium leading-none text-ink-950 md:text-7xl">
                {topper.score}<span className="text-2xl text-ink-900/40"> / {topper.outOf}</span>
              </p>
              <p className="mt-3 text-sm text-ink-900/60">{topper.exam} · {topper.tag}</p>
            </article>
          </Reveal>

          {/* NEET list */}
          <div className="lg:col-span-8">
            <p className="text-[11px] font-semibold uppercase tracking-eyebrow text-gold-300">Medical · NEET {RESULT_2026.year} · ranked by score</p>
            <ol className="mt-4 grid gap-2 sm:grid-cols-2 sm:gap-3">
              {shown.map((n) => (
                <li key={n.name} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gold-400 text-sm font-semibold text-ink-950" aria-label={`Rank ${n.rank}`}>{n.rank}</span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium text-white">{n.name}</p>
                    <p className={`truncate text-[13px] ${n.college === 'Allotment awaited' ? 'italic text-white/40' : 'text-white/60'}`}>
                      {n.college}
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    {n.score ? (
                      <p className="font-display text-2xl leading-none text-white">{n.score}<span className="text-xs text-white/40">/720</span></p>
                    ) : (
                      <p className="text-sm font-semibold uppercase tracking-wider text-gold-300">Selected</p>
                    )}
                    {n.tag && <div className="mt-1"><Tag>{n.tag}</Tag></div>}
                  </div>
                </li>
              ))}
            </ol>
            {!showAll && (
              <button type="button" onClick={() => setShowAll(true)} className="btn-ghost-light mt-4 w-full">
                Show all {rest.length} NEET selections <FiChevronDown />
              </button>
            )}
          </div>
        </div>

        {/* Engineering & others */}
        <div className="mt-10 md:mt-14">
          <p className="text-[11px] font-semibold uppercase tracking-eyebrow text-gold-300">Engineering &amp; other selections</p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2 sm:gap-3 lg:grid-cols-3">
            {others.map((o) => (
              <li key={o.name} className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3.5">
                <div className="min-w-0">
                  <p className="truncate font-medium text-white">{o.name}</p>
                  <p className="truncate text-[13px] text-white/60">{o.course}</p>
                </div>
                <div className="shrink-0 text-right">
                  <p className="font-display text-lg leading-tight text-gold-300">{o.where}</p>
                  {o.tag && <div className="mt-1"><Tag>{o.tag}</Tag></div>}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-10 text-center font-display text-lg italic text-white/70 md:mt-14 md:text-xl">
          Har safalta mein SKPS ke sanskar, shiksha aur margdarshan ki chhaap.
        </p>
        {!full && (
          <div className="mt-6 text-center">
            <Link to="/achievements" className="btn-gold w-full sm:w-auto">All achievements <FiArrowRight /></Link>
          </div>
        )}
      </div>
      <PosterLightbox open={poster} onClose={() => setPoster(false)} />
    </section>
  );
}

/* ---------- Campus cards ---------- */
export function CampusCards() {
  return (
    <div className="grid gap-6 md:gap-8 lg:grid-cols-2">
      {CAMPUSES.map((c, i) => (
        <Reveal key={c.id} delay={i * 120}>
          <Link to={c.page} className="group card block overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-lift">
            <div className="relative aspect-[16/10] overflow-hidden">
              <Img src={c.image} alt={`${c.name}, ${c.place}`} className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent" />
              <span className="absolute left-5 top-5 rounded-full bg-paper/95 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-ink-900">{c.badge}</span>
              <img src={c.logo} alt="" className="absolute bottom-5 left-5 h-14 w-14 rounded-full bg-white object-contain p-1 shadow-soft" loading="lazy" />
            </div>
            <div className="p-5 md:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-medium text-ink-950 md:text-2xl">{c.name}</h3>
                  <p className="mt-1 text-sm text-ink-900/55">{c.place} · {c.since}</p>
                </div>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-ink-900/10 text-ink-900 transition group-hover:border-gold-400 group-hover:bg-gold-400">
                  <FiArrowUpRight />
                </span>
              </div>
              <p className="mt-5 leading-relaxed text-ink-900/70">{c.summary}</p>
              <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-ink-900/[0.07] pt-6 text-sm">
                <div><dt className="text-ink-900/45">Classes</dt><dd className="mt-1 font-medium">{c.classes}</dd></div>
                <div><dt className="text-ink-900/45">Board & medium</dt><dd className="mt-1 font-medium">{c.board}</dd></div>
              </dl>
            </div>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}

/* ---------- Principal's message ---------- */
export function PrincipalNote() {
  return (
    <section className="container py-14 md:py-28">
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
        <Reveal className="relative lg:col-span-5">
          <div className="relative mx-auto max-w-[260px] sm:max-w-sm">
            <div className="absolute -inset-4 rounded-t-[999px] rounded-b-3xl border border-gold-300/60" aria-hidden />
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-3xl bg-gradient-to-b from-gold-100 to-sand">
              <Img src="/images/leadership/principal-suresh-yadav.png" alt="Mrs. Suresh Yadav, Principal" sizes="400px" className="h-full w-full object-cover object-top" />
            </div>
            <div className="card absolute -bottom-6 -right-2 px-5 py-4 md:-right-8">
              <p className="font-display text-lg text-ink-950">Best Principal Award</p>
              <p className="text-xs text-ink-900/55">Indian Talent Olympiad</p>
            </div>
          </div>
        </Reveal>
        <div className="lg:col-span-7">
          <SectionHeading eyebrow="From the principal" title="“Values and discipline are the true foundation of success.”" />
          <Reveal className="mt-8 space-y-5 text-base leading-relaxed md:text-[17px] text-ink-900/70">
            <p className="text-ink-900/80">Dear students and parents,</p>
            {PRINCIPAL_MESSAGE.map((p) => <p key={p}>{p}</p>)}
          </Reveal>
          <Reveal className="mt-10 flex items-center gap-4">
            <span className="h-px w-12 bg-gold-400" />
            <div>
              <p className="font-display text-xl text-ink-950">Mrs. Suresh Yadav</p>
              <p className="text-sm text-ink-900/55">Principal & Co-Founder</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- Leadership ---------- */
export function Leadership() {
  return (
    <div className="rail md:mx-0 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0">
      {LEADERS.map((l, i) => (
        <Reveal key={l.name} delay={i * 100} className="group w-[72%] md:w-auto">
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-3xl bg-gradient-to-b from-ink-100 to-sand">
            <Img src={l.image} alt={l.name} sizes="400px" className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.03]" />
          </div>
          <h3 className="mt-5 text-xl font-medium text-ink-950 md:mt-6 md:text-2xl">{l.name}</h3>
          <p className="mt-1 text-[11px] font-semibold uppercase tracking-eyebrow text-gold-600">{l.role}</p>
          <p className="mt-3 leading-relaxed text-ink-900/65">{l.note}</p>
        </Reveal>
      ))}
    </div>
  );
}

/* ---------- Founding story ---------- */
export function Story({ compact = false }) {
  return (
    <div className="grid gap-12 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <SectionHeading eyebrow="Our story" title={<>It began under <em className="text-gold-600">a tree</em>.</>} />
        <Reveal className="mt-8 border-l-2 border-gold-400 pl-6">
          <p className="font-display text-xl leading-snug text-ink-900/80">“{STORY.quote}”</p>
        </Reveal>
      </div>
      <Reveal className="space-y-5 text-base leading-relaxed md:text-[17px] text-ink-900/70 lg:col-span-7">
        <p className="font-display text-2xl leading-snug text-ink-950">{STORY.lead}</p>
        {(compact ? STORY.paragraphs.slice(0, 2) : STORY.paragraphs).map((p) => <p key={p}>{p}</p>)}
        {compact && (
          <Link to="/about#story" className="inline-flex items-center gap-2 pt-2 font-semibold text-ink-950 link-underline">
            Read our full story <FiArrowRight />
          </Link>
        )}
      </Reveal>
    </div>
  );
}

/* ---------- FAQ ---------- */
export function Faq({ items = FAQS }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="divide-y divide-ink-900/10 border-y border-ink-900/10">
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? -1 : i)}
              className="flex w-full items-center justify-between gap-4 py-5 text-left md:gap-6 md:py-6"
              aria-expanded={isOpen}
            >
              <span className="font-display text-lg leading-snug text-ink-950 md:text-[22px]">{f.q}</span>
              <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition ${isOpen ? 'border-gold-400 bg-gold-400 text-ink-950' : 'border-ink-900/15'}`}>
                {isOpen ? <FiMinus /> : <FiPlus />}
              </span>
            </button>
            <div className={`grid transition-all duration-300 ${isOpen ? 'grid-rows-[1fr] pb-6' : 'grid-rows-[0fr]'}`}>
              <p className="overflow-hidden leading-relaxed text-ink-900/65 md:pr-14">{f.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ---------- Map ---------- */
export function MapCard({ campus }) {
  const q = encodeURIComponent(campus.mapQuery);
  return (
    <div className="card overflow-hidden">
      <iframe
        title={`Map to ${campus.name}`}
        src={`https://maps.google.com/maps?q=${q}&z=15&output=embed`}
        className="h-56 w-full border-0 grayscale-[30%] md:h-72"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
      <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between md:p-6">
        <div className="flex gap-3">
          <FiMapPin className="mt-1 shrink-0 text-gold-500" />
          <div>
            <p className="font-medium text-ink-950">{campus.name}</p>
            <p className="text-sm text-ink-900/60">{campus.address}</p>
          </div>
        </div>
        <a href={`https://www.google.com/maps/search/?api=1&query=${q}`} target="_blank" rel="noreferrer" className="btn-outline shrink-0 px-5 py-2.5">
          Directions <FiArrowUpRight />
        </a>
      </div>
    </div>
  );
}

/* ---------- Enquiry form: emails the details to the school office ---------- */
const CLASS_LIST = {
  udairamsar: ['Nursery', 'LKG', 'UKG', ...Array.from({ length: 12 }, (_, i) => `Class ${i + 1}`)],
  lkps: ['Pre-Nursery', 'Nursery', 'LKG', 'UKG', ...Array.from({ length: 5 }, (_, i) => `Class ${i + 1}`)],
};
const stageOf = (c) => {
  const n = Number(c.replace('Class ', ''));
  if (!n) return 'Pre-primary';
  if (n <= 5) return 'Primary · Class 1 to 5';
  if (n <= 8) return 'Middle · Class 6 to 8';
  if (n <= 10) return 'Secondary · Class 9 and 10';
  return 'Senior secondary · Class 11 and 12';
};

export function EnquiryForm() {
  const [f, setF] = useState({ parent: '', child: '', grade: '', campus: 'udairamsar', phone: '', note: '', website: '' });
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(null); // 'email' | 'whatsapp'
  const startedAt = useRef(Date.now());
  const box = useRef(null);
  const up = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const classOptions = CLASS_LIST[f.campus].map((c) => ({ value: c, label: c, group: stageOf(c) }));
  useEffect(() => {
    if (sent) box.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, [sent]);

  const digits = f.phone.replace(/\D/g, '').replace(/^91(?=\d{10}$)/, '');
  const campus = CAMPUSES.find((c) => c.id === f.campus);
  const whatsappText = () => [
    'Admission enquiry (website)',
    `Parent: ${f.parent.trim()}`,
    `Child: ${f.child.trim()}`,
    `Class: ${f.grade}`,
    `Campus: ${campus.name}, ${campus.place}`,
    `Mobile: ${digits}`,
    f.note.trim() && `Message: ${f.note.trim()}`,
  ].filter(Boolean).join('\n');
  const openWhatsApp = () => {
    window.open(`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(whatsappText())}`, '_blank', 'noopener');
    setSent('whatsapp');
  };

  const submit = async (e) => {
    e.preventDefault();
    if (busy) return;
    if (!f.parent.trim() || !f.child.trim() || !f.grade) return setErr('Please fill in your name, your child’s name and the class.');
    if (!/^[6-9]\d{9}$/.test(digits)) return setErr('Please enter a valid 10-digit mobile number.');
    setErr('');
    setBusy(true);
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...f, phone: digits, startedAt: startedAt.current }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) return setSent('email');
      if (res.status === 400 || res.status === 429) return setErr(data.message || 'Please check the details.');
      setErr('fallback');
    } catch {
      setErr('fallback');
    } finally {
      setBusy(false);
    }
  };

  if (sent) {
    return (
      <div ref={box} className="card p-8 text-center md:p-12" role="status">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-gold-100 text-gold-700"><FiCheck size={26} /></span>
        <h3 className="mt-6 text-2xl font-medium text-ink-950">Thank you, {f.parent.trim().split(' ')[0]}</h3>
        <p className="mx-auto mt-3 max-w-md text-ink-900/65">
          {sent === 'email'
            ? <>Your enquiry for {f.child.trim().split(' ')[0]} ({f.grade}) has reached our office. We will call you on <span className="font-medium text-ink-950 whitespace-nowrap">{digits.slice(0, 5)} {digits.slice(5)}</span> soon, usually within one working day.</>
            : <>WhatsApp has opened with your details. Press send there and our office will reply soon. If it did not open, call us on {SITE.phone2Display}.</>}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={`tel:${SITE.phone2}`} className="btn-primary"><FiPhone /> Call the office</a>
          <button type="button" onClick={() => { setSent(null); startedAt.current = Date.now(); setF({ ...f, child: '', grade: '', note: '' }); }} className="btn-outline">Send another</button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="card p-5 md:p-10" noValidate>
      {/* Hidden from people; bots fill it in. */}
      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden>
        <label>Website<input tabIndex={-1} autoComplete="off" value={f.website} onChange={up('website')} /></label>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <label className="block">
          <span className="label">Parent’s name</span>
          <input className="field" value={f.parent} onChange={up('parent')} autoComplete="name" maxLength={80} />
        </label>
        <label className="block">
          <span className="label">Mobile number</span>
          <input className="field" value={f.phone} onChange={up('phone')} type="tel" inputMode="tel" autoComplete="tel" placeholder="10-digit mobile" maxLength={16} />
        </label>
        <fieldset className="md:col-span-2">
          <legend className="label">Campus</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {CAMPUSES.map((c) => (
              <label key={c.id} className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition ${f.campus === c.id ? 'border-gold-400 bg-gold-50' : 'border-ink-900/10 bg-white hover:border-ink-900/25'}`}>
                <input
                  type="radio"
                  name="campus"
                  value={c.id}
                  checked={f.campus === c.id}
                  onChange={() => setF({ ...f, campus: c.id, grade: CLASS_LIST[c.id].includes(f.grade) ? f.grade : '' })}
                  className="mt-1 accent-[#bf8f34]"
                />
                <span>
                  <span className="block font-medium text-ink-950">{c.name}</span>
                  <span className="text-sm text-ink-900/55">{c.place} · {c.classes}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
        <label className="block">
          <span className="label">Child’s name</span>
          <input className="field" value={f.child} onChange={up('child')} maxLength={80} />
        </label>
        <div>
          <span className="label" id="enquiry-class-label">Class for admission</span>
          <Dropdown
            id="enquiry-class"
            value={f.grade}
            onChange={(grade) => setF({ ...f, grade })}
            options={classOptions}
            placeholder="Select a class"
            label={`Class at ${campus.name}`}
          />
        </div>
        <label className="block md:col-span-2">
          <span className="label">Anything you would like to ask (optional)</span>
          <textarea className="field min-h-[110px]" value={f.note} onChange={up('note')} maxLength={1000} />
        </label>
      </div>
      {err && err !== 'fallback' && <p className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">{err}</p>}
      {err === 'fallback' && (
        <div className="mt-5 rounded-xl bg-gold-50 px-4 py-3 text-sm text-ink-900/80 ring-1 ring-gold-200" role="alert">
          We could not send this right now. Send the same details on WhatsApp instead, or call {SITE.phone2Display}.
          <button type="button" onClick={openWhatsApp} className="btn mt-3 flex w-full bg-[#25d366] text-white hover:bg-[#1fb857] sm:w-auto"><FaWhatsapp size={18} /> Send on WhatsApp</button>
        </div>
      )}
      <div className="mt-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="text-sm text-ink-900/50">Your details go only to the school office.</p>
        <button type="submit" disabled={busy} className="btn-primary h-14 w-full px-7 text-base disabled:opacity-60 sm:h-auto sm:w-auto sm:py-3.5 sm:text-sm">
          {busy ? 'Sending…' : <>Send enquiry <FiArrowRight /></>}
        </button>
      </div>
    </form>
  );
}
