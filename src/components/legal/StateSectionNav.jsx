import React from 'react';

const SECTIONS = [
  { id: 'state-overview', label: 'What state law adds' },
  { id: 'state-paid-leave', label: 'Paid leave' },
  { id: 'state-deadlines', label: 'Deadlines' },
  { id: 'state-browse', label: 'Browse states' },
];

export default function StateSectionNav() {
  return (
    <nav aria-label="Guide sections" className="flex flex-wrap justify-center gap-2">
      {SECTIONS.map((section) => (
        <a
          key={section.id}
          href={`#${section.id}`}
          className="rounded-pill border border-brand-border bg-brand-surface px-3 py-1.5 text-sm font-semibold text-brand-text transition-colors hover:border-brand-primary hover:bg-brand-muted"
        >
          {section.label}
        </a>
      ))}
    </nav>
  );
}