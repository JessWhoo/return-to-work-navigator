import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Layers, MapPin, Scale, Wallet } from 'lucide-react';

const LEVERS = [
  {
    icon: Scale,
    title: 'Who is covered',
    body: 'The ADA starts at 15 employees. Many states set a lower threshold, and some cover every employer — which is often the difference between having rights and having none at a small company.',
  },
  {
    icon: Layers,
    title: 'How much leave you can take',
    body: 'Federal FMLA gives 12 unpaid weeks at employers with 50+ staff. State leave laws can add weeks, apply at smaller employers, or run separately so the leave stacks on top of FMLA.',
  },
  {
    icon: Wallet,
    title: 'Whether leave is paid',
    body: 'Fifteen states and DC have a required paid family, medical or disability program, though Maryland does not start paying until January 2028 and Virginia until December 2028. For many survivors this is the difference between returning early and finishing recovery.',
  },
  {
    icon: MapPin,
    title: 'Where you can complain',
    body: 'Most states have their own civil rights agency with its own deadline. Some allow a court claim only, and a few have no private-sector law at all.',
  },
];

const READING_TIPS = [
  'Rating badges compare each state with the federal floor, from Strongest Protections down to Basic (close to federal).',
  '"Detailed state rules" cards cover thresholds, leave, disability pay and deadlines rule by rule. "Federal baseline + state agency" cards give the agency, the coverage threshold and any leave program.',
  'Use the "Show laws for" menu at the top to see only federal rules or a single state.',
];

export default function StateLawGuideIntro() {
  return (
    <section id="state-overview" className="scroll-mt-24 space-y-4">
      <div className="space-y-1">
        <p className="nv-eyebrow nv-eyebrow--primary">Start here</p>
        <h2 className="font-heading text-2xl font-bold text-brand-text">What State Law Can Add</h2>
        <p className="text-sm leading-relaxed text-brand-muted-foreground">
          Federal law is the floor, not the ceiling. Four things change from state to state — and each one can decide
          whether an accommodation or a leave request is protected.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {LEVERS.map((lever) => {
          const Icon = lever.icon;
          return (
            <Card key={lever.title}>
              <CardContent className="space-y-1.5 p-4 sm:p-5">
                <div className="flex items-center gap-2">
                  <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-brand border border-brand-border bg-brand-muted">
                    <Icon className="h-4 w-4 text-brand-primary" aria-hidden="true" />
                  </div>
                  <h3 className="font-heading text-base font-bold text-brand-text">{lever.title}</h3>
                </div>
                <p className="text-sm leading-relaxed text-brand-muted-foreground">{lever.body}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card className="nv-card--muted">
        <CardContent className="space-y-2 p-4 sm:p-5">
          <h3 className="font-heading text-base font-bold text-brand-text">How to read this guide</h3>
          <ul className="space-y-2">
            {READING_TIPS.map((tip) => (
              <li key={tip} className="flex gap-2 text-sm leading-relaxed text-brand-text">
                <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-primary" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </section>
  );
}