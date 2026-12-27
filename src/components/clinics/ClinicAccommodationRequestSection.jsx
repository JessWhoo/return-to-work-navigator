import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, ClipboardList, FileText, MessageSquare, Stethoscope, Users } from 'lucide-react';

const STEPS = [
  {
    icon: Stethoscope,
    title: '1. Describe the limitation, not the diagnosis',
    body: 'Ask the care team for a short note on what the patient cannot yet do — lifting, long shifts, sustained focus, standing, driving — rather than the treatment details. Employers only need the functional limits.',
  },
  {
    icon: ClipboardList,
    title: '2. Match the limitation to a specific accommodation',
    body: 'Turn each limit into a concrete request: reduced or flexible hours, a phased return, remote days, extra breaks, a quiet workspace, ergonomic equipment, or intermittent leave for treatment and recovery days.',
  },
  {
    icon: FileText,
    title: '3. Put the request in writing',
    body: 'A short email to a supervisor or HR is enough. It should name the limitation, the accommodation requested, and the dates involved. The patient does not have to disclose a cancer diagnosis.',
  },
  {
    icon: Users,
    title: '4. Expect an interactive process',
    body: 'Under the ADA the employer must discuss options in good faith and may ask for medical documentation supporting the need. Suggest a follow-up date so the conversation cannot stall silently.',
  },
  {
    icon: MessageSquare,
    title: '5. Track responses and escalate if refused',
    body: 'Keep dated notes of every request and reply. A refusal with no alternatives can be raised with HR, the state anti-discrimination agency, or the EEOC — filing deadlines are short, so document as you go.',
  },
];

const CLINIC_ROLES = [
  'A one-page letter describing functional limitations and expected duration.',
  'Treatment and recovery dates so leave requests line up with the schedule.',
  'Confirmation of restrictions after surgery, radiation or a treatment change.',
];

export default function ClinicAccommodationRequestSection() {
  return (
    <section aria-labelledby="accommodation-request-heading" className="space-y-5">
      <div className="space-y-2">
        <p className="nv-eyebrow nv-eyebrow--primary">Practical walkthrough</p>
        <h2 id="accommodation-request-heading" className="font-heading text-2xl font-bold text-brand-text">
          How to Request Workplace Accommodations
        </h2>
        <p className="max-w-3xl text-sm leading-relaxed text-brand-muted-foreground">
          A five-step process you can walk a patient through in a single visit. Most accommodation requests succeed
          when the limitation is documented in functional terms and the ask is specific.
        </p>
      </div>

      <ol className="space-y-3">
        {STEPS.map((step) => {
          const Icon = step.icon;
          return (
            <li key={step.title}>
              <Card>
                <CardContent className="flex items-start gap-3 p-4 sm:p-5">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-brand border border-brand-border bg-brand-muted">
                    <Icon className="h-5 w-5 text-brand-primary" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 space-y-1">
                    <h3 className="font-heading text-base font-bold text-brand-text">{step.title}</h3>
                    <p className="text-sm leading-relaxed text-brand-muted-foreground">{step.body}</p>
                  </div>
                </CardContent>
              </Card>
            </li>
          );
        })}
      </ol>

      <Card className="nv-card--sage">
        <CardContent className="space-y-3 p-5">
          <h3 className="font-heading text-lg font-bold text-brand-text">What the care team can provide</h3>
          <ul className="space-y-2">
            {CLINIC_ROLES.map((item) => (
              <li key={item} className="flex gap-2 text-sm leading-relaxed text-brand-text">
                <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-primary" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="text-xs leading-relaxed text-brand-muted-foreground">
            Patients can build the letter themselves and bring it to you to review — no diagnosis is ever required in it.
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            <Button asChild size="sm">
              <Link to="/AccommodationLetterGenerator">
                Letter generator
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="sm">
              <Link to="/AccommodationWorksheet">Accommodation worksheet</Link>
            </Button>
            <Button asChild variant="outline" size="sm">
              <Link to="/LegalRightsAdvisor">Legal rights advisor</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}