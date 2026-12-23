import React, { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { FiCheck, FiChevronDown, FiX } from 'react-icons/fi';

/**
 * A styled replacement for <select>.
 * - Desktop: a list that opens below (or above, if there is no room).
 * - Phones: a bottom sheet with large rows.
 * - Keyboard: arrows, Home/End, Enter/Space, Escape, type a letter to jump.
 * options: [{ value, label, hint?, group? }]
 */
export default function Dropdown({ id, value, onChange, options, placeholder = 'Select', label, invalid = false, className = '' }) {
  const autoId = useId();
  const btnId = id || `dd-${autoId}`;
  const listId = `${btnId}-list`;
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [sheet, setSheet] = useState(false);
  const [up, setUp] = useState(false);
  const wrap = useRef(null);
  const btn = useRef(null);
  const list = useRef(null);
  const typed = useRef({ text: '', at: 0 });
  const selectedIndex = options.findIndex((o) => o.value === value);
  const selected = options[selectedIndex];

  const openList = (startAt) => {
    const isPhone = window.matchMedia('(max-width: 639px)').matches;
    setSheet(isPhone);
    if (!isPhone && btn.current) {
      const r = btn.current.getBoundingClientRect();
      const below = window.innerHeight - r.bottom;
      setUp(below < 300 && r.top > below);
    }
    setActive(startAt ?? (selectedIndex >= 0 ? selectedIndex : 0));
    setOpen(true);
  };
  const close = (focusButton = true) => {
    setOpen(false);
    if (focusButton) btn.current?.focus();
  };
  const choose = (i) => {
    const o = options[i];
    if (!o || o.disabled) return;
    onChange(o.value);
    close();
  };

  // Focus the list when it opens; close on outside tap.
  useEffect(() => {
    if (!open) return undefined;
    list.current?.focus({ preventScroll: true });
    const onDown = (e) => { if (!wrap.current?.contains(e.target)) close(false); };
    document.addEventListener('pointerdown', onDown);
    if (sheet) document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('pointerdown', onDown);
      if (sheet) document.body.style.overflow = '';
    };
  }, [open, sheet]);

  // Keep the highlighted row in view.
  useLayoutEffect(() => {
    if (!open || active < 0) return;
    list.current?.querySelector(`[data-index="${active}"]`)?.scrollIntoView({ block: 'nearest' });
  }, [open, active]);

  const move = (from, step) => {
    let i = from;
    for (let n = 0; n < options.length; n += 1) {
      i = (i + step + options.length) % options.length;
      if (!options[i].disabled) return i;
    }
    return from;
  };
  const jumpTo = (key) => {
    const now = Date.now();
    typed.current = { text: (now - typed.current.at < 700 ? typed.current.text : '') + key.toLowerCase(), at: now };
    const q = typed.current.text;
    const start = Math.max(active, 0);
    const order = [...options.keys()].map((k) => (start + k + (q.length === 1 ? 1 : 0)) % options.length);
    const hit = order.find((i) => !options[i].disabled && options[i].label.toLowerCase().startsWith(q));
    return hit ?? -1;
  };

  const onButtonKey = (e) => {
    if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) {
      e.preventDefault();
      openList(e.key === 'ArrowUp' ? move(selectedIndex >= 0 ? selectedIndex : 0, -1) : undefined);
    } else if (e.key.length === 1 && /\S/.test(e.key)) {
      const i = jumpTo(e.key);
      if (i >= 0) onChange(options[i].value);
    }
  };
  const onListKey = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => move(a, 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => move(a, -1)); }
    else if (e.key === 'Home') { e.preventDefault(); setActive(move(-1, 1)); }
    else if (e.key === 'End') { e.preventDefault(); setActive(move(options.length, -1)); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(active); }
    else if (e.key === 'Escape') { e.preventDefault(); close(); }
    else if (e.key === 'Tab') { close(false); }
    else if (e.key.length === 1 && /\S/.test(e.key)) {
      const i = jumpTo(e.key);
      if (i >= 0) setActive(i);
    }
  };

  const rows = [];
  let lastGroup;
  options.forEach((o, i) => {
    if (o.group && o.group !== lastGroup) {
      rows.push(
        <li key={`g-${o.group}`} role="presentation" className={`px-3.5 pb-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-gold-700 ${i === 0 ? 'pt-2' : 'pt-4'}`}>
          {o.group}
        </li>,
      );
      lastGroup = o.group;
    }
    const isSel = o.value === value;
    rows.push(
      <li
        key={o.value}
        id={`${listId}-${i}`}
        data-index={i}
        role="option"
        aria-selected={isSel}
        aria-disabled={o.disabled || undefined}
        onPointerMove={() => !o.disabled && active !== i && setActive(i)}
        onClick={() => choose(i)}
        className={`flex cursor-pointer select-none items-center gap-3 rounded-xl px-3.5 transition-colors ${sheet ? 'min-h-[52px] text-[16px]' : 'min-h-[44px] text-[15px]'} ${
          o.disabled ? 'cursor-not-allowed text-ink-900/30' : i === active ? 'bg-sand text-ink-950' : 'text-ink-900/80'
        }`}
      >
        <span className="min-w-0 flex-1 py-2">
          <span className={`block ${isSel ? 'font-semibold text-ink-950' : ''}`}>{o.label}</span>
          {o.hint && <span className="block text-[13px] text-ink-900/50">{o.hint}</span>}
        </span>
        {isSel && <FiCheck className="shrink-0 text-gold-600" size={18} aria-hidden />}
      </li>,
    );
  });

  const listbox = (
    <ul
      ref={list}
      id={listId}
      role="listbox"
      tabIndex={-1}
      aria-labelledby={btnId}
      aria-activedescendant={active >= 0 ? `${listId}-${active}` : undefined}
      onKeyDown={onListKey}
      className={`overflow-y-auto overscroll-contain p-1.5 outline-none ${sheet ? 'max-h-[60svh] pb-[max(0.75rem,env(safe-area-inset-bottom))]' : 'max-h-72'}`}
    >
      {rows}
    </ul>
  );

  return (
    <div ref={wrap} className={`relative ${className}`}>
      <button
        ref={btn}
        id={btnId}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-invalid={invalid || undefined}
        onClick={() => (open ? close() : openList())}
        onKeyDown={onButtonKey}
        className={`field flex items-center justify-between gap-3 text-left ${open ? 'border-gold-400 ring-4 ring-gold-100' : ''} ${invalid ? 'border-red-300' : ''}`}
      >
        <span className={`truncate ${selected ? 'text-ink-900' : 'text-ink-900/40'}`}>{selected ? selected.label : placeholder}</span>
        <FiChevronDown className={`shrink-0 text-ink-900/45 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} aria-hidden />
      </button>

      {open && !sheet && (
        <div className={`absolute inset-x-0 z-40 animate-dd-in rounded-2xl border border-ink-900/[0.08] bg-white shadow-lift ${up ? 'bottom-full mb-2' : 'top-full mt-2'}`}>
          {listbox}
        </div>
      )}

      {open && sheet && (
        <div className="fixed inset-0 z-[70]">
          <div className="absolute inset-0 animate-dd-fade bg-ink-950/40" onClick={() => close()} aria-hidden />
          <div className="absolute inset-x-0 bottom-0 animate-dd-sheet rounded-t-3xl bg-white shadow-lift">
            <div className="mx-auto mt-2.5 h-1 w-10 rounded-full bg-ink-900/15" aria-hidden />
            <div className="flex items-center justify-between px-5 pb-1 pt-3">
              <p className="font-display text-lg text-ink-950">{label || placeholder}</p>
              <button type="button" onClick={() => close()} className="grid h-10 w-10 place-items-center rounded-full text-ink-900/55 hover:bg-sand" aria-label="Close">
                <FiX size={20} />
              </button>
            </div>
            {listbox}
          </div>
        </div>
      )}
    </div>
  );
}
