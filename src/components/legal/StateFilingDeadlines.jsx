import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Clock, FileWarning } from 'lucide-react';

// Keep in step with the deadlines on each card in stateLawsData.js.
const FEDERAL_NOTE = 'The federal EEOC deadline is shorter and runs separately, so do not wait.';
const GROUPS = [
  {
    window: '180 days, federal EEOC charge',
    places: ['Alabama', 'Arkansas', 'Mississippi'],
    note: 'These states have no state agency handling private-sector disability claims. Arkansas also allows some claims in state court.',
  },
  {
    window: '300 days, federal EEOC charge',
    places: ['Georgia', 'North Carolina'],
    note: 'The local EEOC offices list 300 days. File within 180 days if you can, and confirm your deadline with the EEOC. Georgia also allows some claims in state court.',
  },
  {
    window: '180 days or 6 months, state agency',
    places: ['Arizona', 'Hawaii', 'Indiana', 'Kansas', 'Kentucky', 'Michigan', 'Missouri', 'Montana', 'New Hampshire', 'New Jersey', 'Oklahoma', 'Pennsylvania', 'South Carolina', 'South Dakota', 'Tennessee', 'Texas', 'Utah', 'Washington', 'Wyoming'],
    note: 'Easy to miss while you are still in treatment. Michigan also requires a written accommodation request within 182 days.',
  },
  {
    window: '300 days, state agency',
    places: ['Alaska', 'Colorado', 'Connecticut', 'Delaware', 'Iowa', 'Maine', 'Maryland', 'Massachusetts', 'Nebraska', 'Nevada', 'New Mexico', 'North Dakota', 'Vermont', 'Wisconsin'],
    note: 'Usually counted from the discriminatory act.',
  },
  {
    window: '1 year, state agency',
    places: ['Florida', 'Idaho', 'Minnesota', 'Rhode Island', 'Washington, DC', 'West Virginia'],
    note: `${FEDERAL_NOTE} In Minnesota you must file with the EEOC yourself to protect federal rights.`,
  },
  { window: '2 years, state agency', places: ['Illinois', 'Ohio', 'Virginia'], note: FEDERAL_NOTE },
  { window: '3 years, state agency', places: ['California', 'New York'], note: FEDERAL_NOTE },
  { window: '5 years, state agency', places: ['Oregon'], note: FEDERAL_NOTE },
  {
    window: 'Confirm with the agency',
    places: ['Louisiana'],
    note: 'State court claims have a one-year limit, but agency deadlines are shorter. Contact the state commission or the EEOC within 180 days.',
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
          <a
            href="https://www.eeoc.gov/how-file-charge-employment-discrimination"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block py-1 text-sm font-semibold text-primary underline underline-offset-2 hover:text-foreground"
          >
            How to file a charge with the EEOC
          </a>
        </div>
      </div>
    </section>
  );
}