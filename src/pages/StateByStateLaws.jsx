import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import LawFilter from '@/components/legal/LawFilter';
import FederalBaselineCard from '@/components/legal/FederalBaselineCard';
import { Search, ChevronDown, ChevronUp, Star, AlertTriangle, CheckCircle2, Info } from 'lucide-react';
import useSEO from '@/hooks/useSEO';
import { stateLaws, DETAILED_STATE_COUNT, BASELINE_STATE_COUNT } from '@/components/legal/stateLawsData';
import StateSectionNav from '@/components/legal/StateSectionNav';
import StateLawGuideIntro from '@/components/legal/StateLawGuideIntro';
import StatePaidLeavePrograms from '@/components/legal/StatePaidLeavePrograms';
import StateFilingDeadlines from '@/components/legal/StateFilingDeadlines';

const ratingConfig = {
  strongest: { label: 'Strongest Protections', color: 'bg-brand-secondary text-brand-text', border: 'border-brand-secondary', icon: Star },
  strong: { label: 'Strong Protections', color: 'bg-primary text-white', border: 'border-primary', icon: CheckCircle2 },
  moderate: { label: 'Moderate Protections', color: 'bg-brand-accent text-foreground', border: 'border-brand-accent', icon: Info },
  basic: { label: 'Basic (Close to Federal)', color: 'bg-muted text-muted-foreground', border: 'border-border', icon: AlertTriangle },
};

const EEOC_RESOURCE = { name: 'EEOC (federal rights)', url: 'https://www.eeoc.gov/employees-job-applicants' };

function StateCard({ data, defaultOpen = false }) {
  const [expanded, setExpanded] = useState(defaultOpen);
  const cfg = ratingConfig[data.rating];
  const RatingIcon = cfg.icon;

  return (
    <Card id={`state-${data.abbr}`} className="scroll-mt-24">
      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        aria-expanded={expanded}
        className="w-full text-left"
      >
        <CardContent className="px-4 pb-4 pt-4 sm:px-6 sm:pt-5">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-brand border border-border bg-muted sm:h-12 sm:w-12">
              <span className="text-sm font-bold text-foreground">{data.abbr}</span>
            </div>
            <div className="min-w-0 flex-1 space-y-2">
              <div className="flex items-start justify-between gap-2">
                <h3 className="min-w-0 font-heading text-lg font-bold text-foreground">{data.state}</h3>
                {expanded
                  ? <ChevronUp className="mt-1 h-4 w-4 flex-shrink-0 text-muted-foreground" aria-hidden="true" />
                  : <ChevronDown className="mt-1 h-4 w-4 flex-shrink-0 text-muted-foreground" aria-hidden="true" />}
              </div>
              <p className="text-sm leading-snug text-muted-foreground">{data.summary}</p>
              <div className="flex flex-wrap items-center gap-1.5">
                <span className={`inline-flex items-center gap-1 rounded-pill px-2 py-1 text-xs font-medium ${cfg.color}`}>
                  <RatingIcon className="h-3 w-3 flex-shrink-0" aria-hidden="true" />
                  {cfg.label}
                </span>
                <span className="rounded-pill bg-muted px-2 py-1 text-xs font-medium text-muted-foreground">
                  {data.detail === 'full' ? 'Detailed state rules' : 'Federal baseline + state agency'}
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </button>

      {expanded && (
        <CardContent className="space-y-4 border-t border-border px-4 pb-5 pt-4 sm:px-6">
          <div className={`rounded-brand border bg-muted p-3 ${cfg.border}`}>
            <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Versus federal law</p>
            <p className="text-sm text-foreground">{data.keyDifferences}</p>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Laws &amp; protections</p>
            {data.highlights.map((h, i) => (
              <div key={i} className="rounded-brand border border-border bg-muted p-3">
                <span className="inline-block rounded bg-primary px-2 py-0.5 text-xs font-bold text-white">{h.label}</span>
                <p className="mt-1.5 text-sm leading-relaxed text-foreground">{h.detail}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-x-4 gap-y-2">
            {[...data.resources, EEOC_RESOURCE].map(r => (
              <a
                key={r.name}
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-primary underline underline-offset-2 hover:text-foreground"
              >
                → {r.name}
              </a>
            ))}
          </div>
        </CardContent>
      )}
    </Card>
  );
}

export default function StateByStateLaws({ embedded = false }) {
  useSEO({
    title: 'State Workplace Laws for Cancer Survivors: 50-State Guide',
    description:
      'A complete guide to state-specific workplace laws for cancer survivors: employer-size thresholds, state leave, paid family and medical leave programs, filing deadlines, and where to file a complaint in all 50 states and Washington, DC.',
    path: '/StateByStateLaws',
    enabled: !embedded,
  });
  const [search, setSearch] = useState('');
  const [ratingFilter, setRatingFilter] = useState('All');
  // 'all' | 'federal' | a state abbreviation
  const [view, setView] = useState('all');
  const showAll = view === 'all';
  const selectedState = stateLaws.find(s => s.abbr === view);

  const filters = ['All', 'Strongest', 'Strong', 'Moderate', 'Basic'];

  const filtered = stateLaws.filter(s => {
    const matchesSearch = search === '' ||
      s.state.toLowerCase().includes(search.toLowerCase()) ||
      s.abbr.toLowerCase().includes(search.toLowerCase()) ||
      s.summary.toLowerCase().includes(search.toLowerCase()) ||
      s.highlights.some(h => h.label.toLowerCase().includes(search.toLowerCase()) || h.detail.toLowerCase().includes(search.toLowerCase()));
    const matchesRating = ratingFilter === 'All' || s.rating === ratingFilter.toLowerCase();
    return matchesSearch && matchesRating;
  });

  const counts = {
    strongest: stateLaws.filter(s => s.rating === 'strongest').length,
    strong: stateLaws.filter(s => s.rating === 'strong').length,
    moderate: stateLaws.filter(s => s.rating === 'moderate').length,
    basic: stateLaws.filter(s => s.rating === 'basic').length,
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6 sm:space-y-8">
      <div className="space-y-2 text-center">
        {embedded ? (
          <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">
            State Workplace Laws for Cancer Survivors: A 50-State Guide
          </h2>
        ) : (
          <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
            State Workplace Laws for Cancer Survivors: A 50-State Guide
          </h1>
        )}
        <p className="mx-auto max-w-2xl text-base text-muted-foreground sm:text-lg">
          How your state adds to federal ADA and FMLA protections — who is covered, how much leave you get, whether it
          is paid, and how long you have to file.
        </p>
        <p className="mx-auto max-w-2xl text-sm text-muted-foreground">
          All 50 states plus Washington, DC listed. {DETAILED_STATE_COUNT} jurisdictions — 12 states and DC — have detailed, rule-by-rule guidance; the other {BASELINE_STATE_COUNT} get the federal baseline plus their state agency, coverage threshold and any leave program.
        </p>
      </div>

      <LawFilter value={view} onChange={setView} />

      {view === 'federal' && <FederalBaselineCard />}
      {selectedState && <StateCard key={selectedState.abbr} data={selectedState} defaultOpen />}

      {showAll && (<>
      <StateSectionNav />

      <StateLawGuideIntro />

      <FederalBaselineCard />

      <StatePaidLeavePrograms />

      <StateFilingDeadlines />

      {/* Rating legend */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {Object.entries(ratingConfig).map(([key, cfg]) => {
          const Icon = cfg.icon;
          return (
            <div key={key} className="rounded-brand border border-border bg-surface p-3 text-center">
              <span className={`flex w-full items-center justify-center gap-1 rounded-pill px-2 py-1 text-center text-xs font-medium leading-tight ${cfg.color}`}>
                <Icon className="h-3 w-3 flex-shrink-0" aria-hidden="true" />
                {cfg.label}
              </span>
              <p className="mt-2 text-lg font-bold text-foreground">{counts[key]}</p>
              <p className="text-xs text-muted-foreground">states</p>
            </div>
          );
        })}
      </div>

      {/* Search & filter */}
      <div className="space-y-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <Input
            placeholder="Search by state, law name, or topic..."
            aria-label="Search state laws"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {filters.map(f => (
            <button
              key={f}
              type="button"
              onClick={() => setRatingFilter(f)}
              aria-pressed={ratingFilter === f}
              className={`rounded-pill px-3 py-1.5 text-sm font-medium transition-all ${
                ratingFilter === f
                  ? 'bg-primary text-white'
                  : 'border border-border bg-surface text-muted-foreground hover:border-primary hover:text-foreground'
              }`}
            >
              {f} {f !== 'All' && <span className="ml-1 opacity-70">({counts[f.toLowerCase()] ?? 0})</span>}
            </button>
          ))}
        </div>
      </div>

      {/* States */}
      <div id="state-list" className="scroll-mt-24">
        {filtered.length === 0 ? (
          <Card>
            <CardContent className="pb-8 pt-8 text-center">
              <Search className="mx-auto mb-3 h-10 w-10 text-muted-foreground" aria-hidden="true" />
              <p className="text-muted-foreground">No states found for "{search}". Try a broader search.</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-3">
            {filtered.map(s => <StateCard key={s.state} data={s} />)}
          </div>
        )}
      </div>
      </>)}

      {/* Disclaimer */}
      <Card className="nv-card--muted">
        <CardContent className="px-4 pb-5 pt-5 sm:px-6">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 flex-shrink-0 text-destructive" aria-hidden="true" />
            <div className="min-w-0">
              <p className="mb-1 text-sm font-semibold text-foreground">Important disclaimer</p>
              <p className="text-sm text-foreground">
                These are general summaries for education only. Laws change, and employer-size thresholds and filing deadlines vary. <strong>Confirm the current rule with the state agency listed</strong> and consult a qualified employment attorney before acting.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}