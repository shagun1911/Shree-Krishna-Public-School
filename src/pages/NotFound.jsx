import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import { PageHero, useSeo } from '../components/ui';

export default function NotFound() {
  useSeo({ title: 'Page not found', path: '/404' });
  useEffect(() => {
    const m = document.createElement('meta');
    m.name = 'robots';
    m.content = 'noindex';
    document.head.appendChild(m);
    return () => m.remove();
  }, []);
  return (
    <PageHero eyebrow="404" title="This page could not be found" intro="The link may be old or mistyped. Here are some places to start.">
      <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap md:mt-10">
        <Link to="/" className="btn-gold">Home <FiArrowRight /></Link>
        <Link to="/admissions" className="btn-ghost-light">Admissions</Link>
        <Link to="/contact" className="btn-ghost-light">Contact</Link>
      </div>
    </PageHero>
  );
}
