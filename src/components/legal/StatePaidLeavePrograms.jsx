import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Info } from 'lucide-react';

// Mandatory statewide programs only. Percentages are of usual wages, up to each
// program's cap; "disability" rows are the ones that cover your own illness.
const PROGRAMS = [
  { place: 'California', program: 'SDI + Paid Family Leave', weeks: 'Up to 52 (disability)', pay: '70–90%' },
  { place: 'Colorado', program: 'FAMLI', weeks: '12 weeks', pay: 'Up to 90%' },
  { place: 'Connecticut', program: 'CT Paid Leave', weeks: '12 weeks', pay: 'Up to 95%' },
  { place: 'Delaware', program: 'Delaware Paid Leave', weeks: '6 in 24 months (own illness)', pay: 'Up to 80%' },
  { place: 'District of Columbia', program: 'Universal Paid Leave', weeks: 'Up to 12 weeks', pay: 'Up to 90%' },
  { place: 'Hawaii', program: 'Temporary Disability Insurance', weeks: 'Up to 26 (disability)', pay: '58%' },
  { place: 'Maryland', program: 'Maryland FAMLI (starts January 2028)', weeks: 'Up to 12 weeks', pay: 'Up to 90%' },
  { place: 'Massachusetts', program: 'MA PFML', weeks: '20 medical, 12 family (26 max)', pay: 'Up to 80%' },
  { place: 'Maine', program: 'Maine PFML', weeks: 'Up to 12 weeks', pay: 'Up to 90%' },
  { place: 'Minnesota', program: 'MN PFML', weeks: '12 medical + 12 family (20 max)', pay: 'Up to 90%' },
  { place: 'New Jersey', program: 'TDI + Family Leave Insurance', weeks: 'Up to 26 (disability)', pay: 'Up to 85%' },
  { place: 'New York', program: 'DBL + Paid Family Leave', weeks: 'Up to 26 (disability)', pay: '50%, max $170/week (own illness)' },
  { place: 'Oregon', program: 'Paid Leave Oregon', weeks: 'Up to 12 (14 pregnancy)', pay: '60–100%' },
  { place: 'Rhode Island', program: 'TDI + Caregiver Insurance', weeks: 'Up to 30 (disability)', pay: 'About 60%; 70% from 2027' },
  { place: 'Virginia', program: 'Virginia paid leave (starts December 2028)', weeks: 'Up to 12 weeks', pay: '80%' },
  { place: 'Washington', program: 'WA PFML', weeks: '12 (16 combined, 18 pregnancy)', pay: 'Up to 90%' },
];

export default function StatePaidLeavePrograms() {
  return (
    <section id="state-paid-leave" className="scroll-mt-24 space-y-4">
      <div className="space-y-1">
        <p className="nv-eyebrow nv-eyebrow--primary">Money while you are out</p>
        <h2 className="font-heading text-2xl font-bold text-brand-text">Paid Leave and Disability Programs</h2>
        <p className="text-sm leading-relaxed text-brand-muted-foreground">
          {PROGRAMS.length} jurisdictions have a program that replaces part of your wages; Maryland and Virginia are not paying yet. Federal FMLA does not
          pay anything, so this is the piece most survivors miss.
        </p>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="hidden border-b border-brand-border px-4 py-2 text-xs font-semibold uppercase tracking-wide text-brand-muted-foreground sm:grid sm:grid-cols-12 sm:gap-2">
            <span className="col-span-3">Where</span>
            <span className="col-span-4">Program</span>
            <span className="col-span-3">Longest leave</span>
            <span className="col-span-2">Replaces</span>
          </div>
          <ul className="divide-y divide-brand-border">
            {PROGRAMS.map((row) => (
              <li key={row.place} className="px-4 py-3 sm:grid sm:grid-cols-12 sm:items-center sm:gap-2">
                <span className="block text-sm font-bold text-brand-text sm:col-span-3">{row.place}</span>
                <span className="block text-xs text-brand-muted-foreground sm:col-span-4 sm:text-sm">{row.program}</span>
                <span className="mt-1 block text-sm text-brand-text sm:col-span-3 sm:mt-0">{row.weeks}</span>
                <span className="mt-1 block text-sm text-brand-text sm:col-span-2 sm:mt-0">{row.pay}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <div className="flex items-start gap-2 rounded-brand border border-brand-border bg-brand-muted p-3">
        <Info className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-primary" aria-hidden="true" />
        <p className="text-xs leading-relaxed text-brand-muted-foreground">
          Rows marked <strong>disability</strong> pay for your own illness. Family leave in New York, New Jersey and
          Rhode Island mainly covers caring for someone else. Percentages are capped at a state maximum and change
          yearly — confirm the current figure with the program before you rely on it.
        </p>
      </div>
    </section>
  );
}