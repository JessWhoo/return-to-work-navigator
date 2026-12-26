import React from 'react';
import WellnessLibrary from '@/pages/WellnessLibrary';
import WellnessResources from '@/pages/WellnessResources';
import ResourceLibrary from '@/pages/ResourceLibrary';

/**
 * A single consolidated "Resources & Libraries" view that brings the
 * previously scattered library tabs — Wellness Library, Wellness Resources
 * (coping techniques), and the Legal & Workplace Resource Library — together
 * into one place inside the Wellbeing Hub.
 *
 * Each embedded library suppresses its own page header and SEO (via the
 * `embedded` prop) so the section headers below are the only headings.
 */
export default function WellbeingResourcesTab() {
  return (
    <div className="space-y-12">
      <section className="space-y-4">
        <div>
          <p className="nv-eyebrow nv-eyebrow--primary">Return-to-Work Moments</p>
          <h2 className="font-heading text-2xl font-bold text-brand-text">
            Find Support for the Moment You&apos;re In
          </h2>
          <p className="text-sm text-brand-muted-foreground">
            Choose the moment that sounds like your week — the first days back, a day that runs out of energy, focus that slips, asking for what you need — and get the matching tools and trusted resources.
          </p>
        </div>
        <WellnessLibrary embedded />
      </section>

      <section className="space-y-4">
        <div>
          <p className="nv-eyebrow nv-eyebrow--primary">Coping Techniques</p>
          <h2 className="font-heading text-2xl font-bold text-brand-text">
            Workplace Stress Relief &amp; Wellness Techniques
          </h2>
          <p className="text-sm text-brand-muted-foreground">
            Quick breathing, grounding, sleep, and cognitive techniques for the workday.
          </p>
        </div>
        <WellnessResources embedded />
      </section>

      <section className="space-y-4">
        <div>
          <p className="nv-eyebrow nv-eyebrow--primary">Legal &amp; Workplace Resources</p>
          <h2 className="font-heading text-2xl font-bold text-brand-text">
            Legal Rights &amp; Workplace Accommodation Resource Library
          </h2>
          <p className="text-sm text-brand-muted-foreground">
            Every ADA guide, FMLA template, and trusted legal resource — searchable and organized in one place.
          </p>
        </div>
        <ResourceLibrary embedded />
      </section>
    </div>
  );
}