import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Clock, FileWarning } from 'lucide-react';

// Only deadlines checked against a state statute, state agency, EEOC or US
// Department of Labor page belong here.
const GROUPS = [
  {
    window: '180 days, federal EEOC charge',
    places: ['Alabama', 'Arkansas', 'Georgia', 'Mississippi', 'North Carolina'],
    note: 'These states have no state agency handling private-sector disability claims, so the longer 300-day federal deadline generally does not apply.',
  },
  {
    window: '180 days or 6 months, state agency',
    places: ['Arizona', 'South Carolina', 'Texas', 'Wyoming'],
    note: 'Easy to miss while you are still in treatment.',
  },
  { window: '300 days, state agency', places: ['Alaska', 'Connecticut'], note: 'Counted from the discriminatory act.' },
  { window: '1 year, state agency', places: ['Idaho', 'Washington, DC', 'West Virginia'], note: 'The federal EEOC deadline is shorter and runs separately.' },
  { window: '2 years, state agency', places: ['Illinois', 'Ohio', 'Virginia'], note: 'The federal EEOC deadline is shorter and runs separately.' },
  { window: '3 years, state agency', places: ['California'], note: 'The federal EEOC deadline is shorter and runs separately.' },
  {
    window: 'All other states',
    places: ['Ask your state agency or the EEOC'],
    note: 'Deadlines vary and change. Contact them as soon as you can, ideally well within 180 days.',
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
            federal ADA claim with the EEOC, but ask them to confirm. If your state has no agency, file with the EEOC
            directly, generally within 180 days.
          </p>
        </div>
      </div>
    </section>
  );
}