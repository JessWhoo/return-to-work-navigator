import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Clock, FileWarning } from 'lucide-react';

const GROUPS = [
  { window: '60 days', places: ['Wyoming'], note: 'The shortest window in the country.' },
  {
    window: '180 days',
    places: ['Idaho', 'Indiana', 'Kentucky', 'Louisiana', 'Michigan', 'Missouri', 'Montana', 'New Hampshire', 'New Jersey', 'North Dakota', 'Oklahoma', 'Pennsylvania', 'South Dakota', 'Tennessee', 'Utah', 'West Virginia'],
    note: 'Six months — easy to miss while you are still in treatment.',
  },
  {
    window: '300 days',
    places: ['Alaska', 'Colorado', 'Delaware', 'District of Columbia', 'Illinois', 'Iowa', 'Massachusetts', 'Nebraska', 'Nevada', 'New Mexico', 'Ohio', 'South Carolina', 'Texas', 'Wisconsin'],
    note: 'Matches the federal EEOC deadline, so a state filing usually preserves both claims.',
  },
  { window: '1 year', places: ['Florida'], note: 'A full year, but only for the state claim.' },
  {
    window: '2–3 years',
    places: ['California', 'New York', 'Virginia', 'Washington'],
    note: 'State claims can be filed long after the federal deadline has passed.',
  },
];

export default function StateFilingDeadlines() {
  return (
    <section id="state-deadlines" className="scroll-mt-24 space-y-4">
      <div className="space-y-1">
        <p className="nv-eyebrow nv-eyebrow--primary">Do not miss the date</p>
        <h2 className="font-heading text-2xl font-bold text-brand-text">Filing Deadlines and Where to File</h2>
        <p className="text-sm leading-relaxed text-brand-muted-foreground">
          A discrimination claim has a hard deadline that starts on the day of the act — not the day you find a lawyer.
          These are the windows to watch.
        </p>
      </div>

      <Card>
        <CardContent className="space-y-4 p-4 sm:p-5">
          {GROUPS.map((group) => (
            <div key={group.window} className="space-y-1">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 flex-shrink-0 text-brand-primary" aria-hidden="true" />
                <h3 className="text-sm font-bold text-brand-text">{group.window}</h3>
              </div>
              <p className="text-sm leading-relaxed text-brand-text">{group.places.join(' · ')}</p>
              <p className="text-xs leading-relaxed text-brand-muted-foreground">{group.note}</p>
            </div>
          ))}
        </CardContent>
      </Card>

      <div className="flex items-start gap-2 rounded-brand border border-brand-border bg-brand-pink-soft p-3">
        <FileWarning className="mt-0.5 h-4 w-4 flex-shrink-0 text-destructive" aria-hidden="true" />
        <div className="space-y-1">
          <p className="text-sm font-semibold text-brand-text">Where to file</p>
          <p className="text-xs leading-relaxed text-brand-text">
            Start with the state civil rights agency listed on your state card. Filing there often dual-files your
            federal ADA claim with the EEOC, which must be filed within 300 days. If your state has no agency, file
            with the EEOC directly.
          </p>
        </div>
      </div>
    </section>
  );
}