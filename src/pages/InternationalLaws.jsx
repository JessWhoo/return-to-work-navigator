import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Search, ChevronDown, ChevronUp, Star, AlertTriangle, CheckCircle2, Info, Globe } from 'lucide-react';
import useSEO from '@/hooks/useSEO';

const countries = [
  {
    country: 'United Kingdom',
    abbr: 'UK',
    flag: '🇬🇧',
    rating: 'strong',
    summary: 'Cancer is automatically a protected disability from diagnosis, with mandatory reasonable adjustments, day-one Statutory Sick Pay, and flexible working rights.',
    highlights: [
      {
        label: 'Equality Act 2010 (England, Scotland & Wales)',
        detail: 'Cancer is automatically classed as a disability from diagnosis and for life — covering recruitment, terms, promotion, and dismissal without needing to prove day-to-day impairment. Employers must make reasonable adjustments (such as phased return, lighter duties, time off for appointments, or remote work) and cannot discriminate or harass.',
      },
      {
        label: 'Disability Discrimination Act 1995 (Northern Ireland)',
        detail: 'Provides equivalent automatic disability protection from diagnosis and the duty to make reasonable adjustments for workers in Northern Ireland.',
      },
      {
        label: 'Statutory Sick Pay (SSP)',
        detail: 'Paid from the first full day of sickness absence for up to 28 weeks at £123.25/week (2026–27) or 80% of average weekly earnings if lower, with no lower earnings limit. Many employers also offer enhanced contractual sick pay.',
      },
      {
        label: 'Flexible Working Rights',
        detail: 'Day-one statutory right to request flexible working (hours, times, or location) — up to two requests per 12 months, and employers must consult and respond reasonably within 2 months.',
      },
      {
        label: 'Fit Notes & Phased Return',
        detail: 'A GP, hospital doctor, nurse, occupational therapist, or pharmacist can issue a Fit Note recommending a phased return, amended duties, altered hours, or workplace adaptations.',
      },
      {
        label: 'Access to Work Scheme',
        detail: 'UK government grant programme that can help fund specialist equipment, workplace adaptations, travel-to-work support, or a support worker when returning to or staying in work.',
      },
      {
        label: 'Carers & Employment Tribunals',
        detail: 'Carers of someone with cancer are protected from associative discrimination and have statutory unpaid carer’s leave. Discrimination claims generally require starting ACAS Early Conciliation (or LRA in Northern Ireland) within 3 months less 1 day.',
      },
    ],
    keyPoints: 'Automatic lifelong disability protection from diagnosis (Equality Act 2010 in GB; DDA 1995 in NI), mandatory reasonable adjustments, day-one Statutory Sick Pay (£123.25/week up to 28 weeks), day-one flexible working requests, and Access to Work funding.',
    resources: [
      { name: 'Macmillan Work & Cancer Rights', url: 'https://www.macmillan.org.uk/cancer-information-and-support/impacts-of-cancer/work-and-cancer/cancer-and-employment-rights' },
      { name: 'ACAS (Workplace Advice)', url: 'https://www.acas.org.uk' },
      { name: 'GOV.UK Access to Work', url: 'https://www.gov.uk/access-to-work' },
      { name: 'Equality Advisory Service', url: 'https://www.equalityadvisoryservice.com' },
      { name: 'Labour Relations Agency (NI)', url: 'https://www.lra.org.uk' },
    ],
  },
  {
    country: 'Canada',
    abbr: 'CA',
    flag: '🇨🇦',
    rating: 'strong',
    summary: 'Cancer is a protected disability nationwide, backed by a duty to accommodate, 26–27 weeks of job-protected leave, and up to 26 weeks of EI sickness benefits.',
    highlights: [
      {
        label: 'Human Rights Codes (Federal & Provincial)',
        detail: 'Both the Canadian Human Rights Act (federally regulated workplaces) and every provincial and territorial human rights code recognize cancer as a disability, prohibiting discrimination in hiring, employment terms, promotion, and dismissal.',
      },
      {
        label: 'Duty to Accommodate',
        detail: 'Employers are legally required to accommodate cancer-related limitations — such as phased return, modified duties, reduced hours, or remote work — up to the point of undue hardship. You generally only need to share functional limitations, not your specific diagnosis.',
      },
      {
        label: 'EI Sickness Benefits',
        detail: 'Employment Insurance pays 55% of insurable earnings up to $729/week (2026 maximum) for up to 26 weeks when you cannot work for medical reasons.',
      },
      {
        label: 'Job-Protected Medical Leave',
        detail: 'Every Canadian province provides 26 or 27 weeks of job-protected leave for serious illness. Federally regulated workers under the Canada Labour Code also receive up to 10 paid medical leave days per year plus up to 27 weeks of unpaid medical leave.',
      },
      {
        label: 'CPP/QPP Disability & Group Plans',
        detail: 'Canada Pension Plan (CPP) Disability — or the Québec Pension Plan (QPP) in Quebec — provides ongoing support for severe and prolonged disability, alongside any employer Short-Term or Long-Term Disability (STD/LTD) coverage.',
      },
      {
        label: 'Caregiver Benefits',
        detail: 'Loved ones caring for a critically ill adult can access the EI Family Caregiver Benefit (up to 15 weeks) or the Compassionate Care Benefit (up to 26 weeks), paired with provincial job-protected caregiver leave.',
      },
    ],
    keyPoints: 'Duty to accommodate to undue hardship in every jurisdiction, 26–27 weeks of job-protected medical leave, up to 26 weeks of EI sickness benefits ($729/week max in 2026), and CPP/QPP disability support.',
    resources: [
      { name: 'Canadian Human Rights Commission', url: 'https://www.chrc-ccdp.gc.ca' },
      { name: 'Service Canada EI Sickness', url: 'https://www.canada.ca/en/services/benefits/ei/ei-sickness.html' },
      { name: 'Canadian Cancer Society: Job-Protected Leave', url: 'https://cancer.ca/en/get-involved/advocacy/what-we-are-doing/job-protected-leave' },
      { name: 'Cancer and Work Canada', url: 'https://cancerandwork.ca' },
    ],
  },
  {
    country: 'Australia',
    abbr: 'AU',
    flag: '🇦🇺',
    rating: 'strong',
    summary: 'Cancer is a protected disability under federal law, with reasonable adjustments, accruing paid personal leave, flexible work rights, and JobAccess funding.',
    highlights: [
      {
        label: 'Disability Discrimination Act 1992 (Cth)',
        detail: 'Protects people with current or past cancer across recruitment, employment terms, promotion, and dismissal. Employers must make reasonable adjustments unless doing so would cause unjustifiable hardship, with parallel protections under state and territory laws.',
      },
      {
        label: "Fair Work Act: Personal & Carer's Leave",
        detail: "Full-time employees receive 10 days of paid personal/carer's leave per year (pro-rata for part-time), accruing year-to-year with no cap, plus 2 days of unpaid carer's leave per occasion once paid leave is exhausted.",
      },
      {
        label: 'Right to Request Flexible Working',
        detail: 'Employees with a disability (including cancer) who have 12 months of continuous service can formally request changes to hours, schedules, or work location. Employers must consult, reply in writing within 21 days, and can only refuse on reasonable business grounds — disputes can go to the Fair Work Commission.',
      },
      {
        label: 'Temporary Absence & Adverse Action Protections',
        detail: 'The Fair Work Act bars dismissal for a temporary absence due to illness or injury (up to 3 months of unpaid absence in a 12-month period, plus any paid sick leave) and prohibits adverse action because of disability. Unfair dismissal and general protections claims generally carry a strict 21-day deadline.',
      },
      {
        label: 'JobAccess & Employment Assistance Fund (EAF)',
        detail: 'Free Australian Government service offering expert workplace adjustment advice and EAF grants to fund workplace modifications, specialist equipment, and support services.',
      },
      {
        label: 'Income Support, Superannuation & Workers Comp',
        detail: 'When paid leave runs out, Centrelink payments or Income Protection / TPD cover inside your superannuation fund may help; work-related cancer may qualify for state or territory workers’ compensation.',
      },
    ],
    keyPoints: 'Federal and state disability discrimination protection, reasonable adjustments, 10 accruing paid personal days/year, right to request flexible work, 3-month temporary absence protection, and JobAccess EAF funding.',
    resources: [
      { name: 'Australian Human Rights Commission', url: 'https://humanrights.gov.au' },
      { name: 'Fair Work Ombudsman', url: 'https://www.fairwork.gov.au' },
      { name: 'JobAccess (Workplace Adjustments)', url: 'https://www.jobaccess.gov.au' },
      { name: 'Cancer Council Australia', url: 'https://www.cancer.org.au' },
    ],
  },
  {
    country: 'Germany',
    abbr: 'DE',
    flag: '🇩🇪',
    rating: 'strongest',
    summary: 'Up to 78 weeks of income replacement, strong severe-disability dismissal protection (GdB 50+), mandatory BEM reintegration, and phased return via the Hamburger Modell.',
    highlights: [
      {
        label: 'Continued Pay & Krankengeld',
        detail: 'Employers pay 100% of salary for the first 6 weeks (Entgeltfortzahlung). Statutory health insurance then pays Krankengeld at 70% of gross pay (up to 90% of net pay, capped at the statutory ceiling) for up to 78 weeks within a 3-year period for the same illness.',
      },
      {
        label: 'Severe Disability Status (Schwerbehinderung, GdB 50+)',
        detail: 'Most cancer diagnoses qualify for temporary or permanent GdB 50+ status (often for a 5-year healing probation period), bringing 5 extra days of paid annual leave, stronger protection against dismissal (requiring Integrationsamt approval), exemption from overtime on request, and tax relief.',
      },
      {
        label: 'General Equal Treatment Act (AGG)',
        detail: 'Prohibits workplace discrimination based on disability or chronic illness across hiring, pay, promotion, and dismissal, and requires reasonable workplace adjustments.',
      },
      {
        label: 'Phased Return (Hamburger Modell)',
        detail: 'Lets you gradually rebuild working hours (for example, starting at 2–4 hours/day) on a doctor-approved plan while continuing to receive Krankengeld or transitional benefit until you return to full duties.',
      },
      {
        label: 'Mandatory Reintegration (BEM)',
        detail: 'Employers must offer a formal Operational Integration Management (Betriebliches Eingliederungsmanagement) process whenever an employee is off sick for more than 6 weeks (42 days) within 12 months, to plan adjustments and prevent dismissal.',
      },
      {
        label: 'Rehabilitation & Reduced Earning Pension',
        detail: 'German Pension Insurance (Deutsche Rentenversicherung) funds medical and vocational oncology rehabilitation (Onkologische Reha) and provides an Erwerbsminderungsrente if work capacity remains permanently reduced.',
      },
    ],
    keyPoints: '6 weeks at 100% salary followed by up to 78 weeks of Krankengeld, GdB 50+ dismissal protection and 5 extra vacation days, doctor-led Hamburger Modell phased return, and mandatory BEM reintegration after 42 days off.',
    resources: [
      { name: 'Bundesagentur für Arbeit', url: 'https://www.arbeitsagentur.de' },
      { name: 'REHADAT (Workplace Adjustments)', url: 'https://www.rehadat.de' },
      { name: 'Deutsche Krebshilfe', url: 'https://www.krebshilfe.de' },
      { name: 'Deutsche Rentenversicherung', url: 'https://www.deutsche-rentenversicherung.de' },
    ],
  },
  {
    country: 'France',
    abbr: 'FR',
    flag: '🇫🇷',
    rating: 'strong',
    summary: '100% medical cover under ALD status, up to 3 years of sickness allowances, therapeutic part-time return, RQTH workplace support, and mandatory occupational health review.',
    highlights: [
      {
        label: 'ALD (Affection de Longue Durée) Status',
        detail: 'Cancer qualifies for ALD status, providing 100% reimbursement of covered medical treatments, extended sickness benefits, and protected time off for treatment-related appointments.',
      },
      {
        label: 'Daily Sickness Allowances (IJSS) & Employer Top-Up',
        detail: 'Assurance Maladie pays daily allowances (around 50% of basic daily earnings, capped) for up to 3 years for ALD conditions; many employers and collective agreements top this up to 90–100% of salary during the initial months.',
      },
      {
        label: 'Therapeutic Part-Time Return (Mi-Temps Thérapeutique)',
        detail: 'Prescribed by your doctor so you can return on reduced hours while Assurance Maladie tops up lost wages with partial daily allowances to ease your transition back to full work.',
      },
      {
        label: 'Occupational Health Visits (Visite de Reprise & Pré-Reprise)',
        detail: 'An occupational doctor (médecin du travail) must assess your fitness within 8 days of returning after 60+ days of non-occupational illness and can prescribe binding workstation, hour, or duty adjustments. You can also request a pre-return visit after 30+ days off.',
      },
      {
        label: 'RQTH (Disabled Worker Recognition) & Labour Code',
        detail: 'The French Labour Code bans health and disability discrimination. Applying for RQTH status unlocks workplace adaptation funding through AGEFIPH (private sector) or FIPHFP (public sector), career support, and specialized retraining.',
      },
      {
        label: 'Protection Against Health-Based Dismissal',
        detail: 'Dismissal because of cancer or illness is void. An employer may only terminate for prolonged absence if it causes genuine, serious operational disruption requiring permanent replacement, or after an occupational doctor declares unfitness (inaptitude) and no redeployment role exists.',
      },
    ],
    keyPoints: '100% ALD medical cover, up to 3 years of sick pay, doctor-prescribed therapeutic part-time return, mandatory occupational medicine review, and RQTH funding for adjustments.',
    resources: [
      { name: 'Ameli (Assurance Maladie)', url: 'https://www.ameli.fr' },
      { name: 'Défenseur des droits', url: 'https://www.defenseurdesdroits.fr' },
      { name: 'Institut National du Cancer (INCa)', url: 'https://www.e-cancer.fr' },
      { name: 'AGEFIPH (Workplace Adjustments)', url: 'https://www.agefiph.fr' },
    ],
  },
  {
    country: 'Netherlands',
    abbr: 'NL',
    flag: '🇳🇱',
    rating: 'strongest',
    summary: 'Two full years of employer-paid sick leave (at least 70% of wages), a strict 2-year ban on dismissal during illness, and joint statutory reintegration under the Gatekeeper Improvement Act.',
    highlights: [
      {
        label: '2-Year Employer Sick Pay (104 Weeks)',
        detail: 'Employers must pay at least 70% of your salary for up to 104 weeks (2 years) of illness — in year one this cannot fall below the statutory minimum wage, and many collective agreements (CAOs) pay 100% in the first year.',
      },
      {
        label: '2-Year Dismissal Prohibition (Opzegverbod)',
        detail: 'Employers are strictly barred from dismissing you during the first 104 weeks of illness. After 2 years, dismissal still requires UWV permission proving recovery is unlikely within 26 weeks and no suitable adjusted role exists, plus a statutory transition payment (transitievergoeding).',
      },
      {
        label: 'Gatekeeper Improvement Act (Wet verbetering poortwachter)',
        detail: 'Mandates a structured, joint return-to-work timeline led by an independent company doctor (bedrijfsarts): a problem analysis by week 6, an Action Plan (Plan van Aanpak) by week 8, regular 6-week reviews, and a first-year evaluation at week 52.',
      },
      {
        label: 'Suitable Work & Second-Track Reintegration',
        detail: 'Employers must explore adapted duties, reduced hours, or another role inside the company (first track) and, if needed, with another employer (second track). Insufficient reintegration effort can lead UWV to extend the employer’s wage obligation by up to another year.',
      },
      {
        label: 'WIA Disability Benefit (After 2 Years)',
        detail: 'If you remain at least 35% occupationally disabled after 104 weeks, UWV assesses you for WIA benefits — either WGA (partial or temporary incapacity) or IVA (full and permanent incapacity at 75% of capped former wage).',
      },
      {
        label: 'Equal Treatment Act (WGBH/CZ) & Medical Privacy',
        detail: 'Prohibits disability and chronic-illness discrimination and requires effective adjustments. Your employer is legally barred from asking about your diagnosis or treatment — medical details stay strictly between you and the bedrijfsarts.',
      },
    ],
    keyPoints: '104 weeks of employer-paid sick leave (70–100%), a strict 2-year dismissal ban, strict medical privacy, structured Gatekeeper reintegration, and WIA benefits after 2 years.',
    resources: [
      { name: 'UWV (Social Security)', url: 'https://www.uwv.nl' },
      { name: 'College voor de Rechten van de Mens', url: 'https://www.mensenrechten.nl' },
      { name: 'Kanker.nl (Work & Cancer)', url: 'https://www.kanker.nl' },
      { name: 'Government of the Netherlands', url: 'https://www.government.nl' },
    ],
  },
  {
    country: 'Sweden',
    abbr: 'SE',
    flag: '🇸🇪',
    rating: 'strongest',
    summary: 'Around 80% income replacement, a legal employer duty to create a return-to-work rehabilitation plan, partial sick leave options, and strict disability discrimination protections.',
    highlights: [
      {
        label: 'Sick Pay & Sickness Benefit (Sjukpenning)',
        detail: 'Employers pay 80% of salary for days 2–14 (after a qualifying deduction, karensavdrag). From day 15, Försäkringskassan pays sickness benefit at roughly 80% of sickness-benefit qualifying income (capped) for up to 364 days, often topped up by collective agreements.',
      },
      {
        label: 'Extended & Preventive Sickness Benefits',
        detail: 'For serious illnesses such as cancer, sickness benefit can be extended beyond 364 days at around 75% (or continued at ~80% for severe illness). Preventive sickness benefit (förebyggande sjukpenning) also covers time off for medical treatment or rehabilitation.',
      },
      {
        label: 'Flexible Partial Sick Leave',
        detail: 'Sickness benefit can be taken at 25%, 50%, 75%, or 100%, allowing you to combine part-time work with partial benefits as you gradually rebuild stamina.',
      },
      {
        label: 'Mandatory Employer Rehabilitation Plan',
        detail: 'Under the Work Environment Act and Social Insurance Code, employers must create a written return-to-work rehabilitation plan by day 30 if absence is expected to last 60+ days, and actively investigate adaptations, reduced workload, or redeployment.',
      },
      {
        label: 'Discrimination Act (Diskrimineringslagen)',
        detail: 'Prohibits direct and indirect discrimination and inadequate accessibility for people with disabilities, including cancer, requiring employers to take reasonable accessibility and accommodation measures.',
      },
      {
        label: 'Strong Dismissal Protection & Sickness Compensation',
        detail: 'Illness is generally not objective grounds for dismissal under the Employment Protection Act (LAS) while rehabilitation is ongoing or any reasonable adjustment or redeployment remains possible. Long-term reduced work capacity may qualify for Sickness Compensation (sjukersättning).',
      },
    ],
    keyPoints: 'Roughly 80% sick pay with flexible 25/50/75/100% partial leave, preventive treatment benefits, a mandatory employer rehabilitation plan by day 30, and strong dismissal protection under LAS.',
    resources: [
      { name: 'Försäkringskassan (Social Insurance)', url: 'https://www.forsakringskassan.se/english' },
      { name: 'Diskrimineringsombudsmannen (DO)', url: 'https://www.do.se' },
      { name: 'Cancerfonden (Swedish Cancer Society)', url: 'https://www.cancerfonden.se' },
      { name: 'Arbetsmiljöverket (Work Environment)', url: 'https://www.av.se' },
    ],
  },
  {
    country: 'India',
    abbr: 'IN',
    flag: '🇮🇳',
    rating: 'moderate',
    summary: 'Cancer is a recognized disability; leave and benefits vary widely by sector.',
    highlights: [
      { label: 'RPWD Act 2016', detail: 'Employers with 20+ staff need an equal opportunity policy and no discrimination.' },
      { label: 'ESI Benefits', detail: '70% of wages for up to 91 days a year, extendable to 2 years for cancer.' },
      { label: 'Gratuity & Leave', detail: 'Sick leave follows state and sector rules, so entitlements vary.' },
      { label: 'Public Sector', detail: 'Government roles often include full-pay medical leave and special leave.' },
    ],
    keyPoints: 'Recognized disability, 70% ESI wage replacement, and patchy coverage elsewhere.',
    resources: [{ name: 'ESIC (ESI Corporation)', url: 'https://www.esic.in' }, { name: 'Dept. of Empowerment of Persons with Disabilities', url: 'https://disabilityaffairs.gov.in' }]
  },
  {
    country: 'Brazil',
    abbr: 'BR',
    flag: '🇧🇷',
    rating: 'strong',
    summary: 'Courts generally bar dismissal during treatment; INSS pays 91% of benefit salary.',
    highlights: [
      { label: 'Dismissal Protection', detail: 'Removing an employee during treatment is usually prohibited and reversible.' },
      { label: 'INSS Sickness Benefit', detail: 'Paid after 15 employer-paid days, replacing 91% of benefit salary.' },
      { label: 'Disability Quota', detail: 'Companies with 100+ staff must fill 2–5% of roles with disabled people.' },
      { label: 'CLT Protections', detail: '15 days of employer-paid sick leave, then social security takes over.' },
    ],
    keyPoints: 'Job stability during treatment and 91% income replacement from INSS.',
    resources: [{ name: 'INSS (Previdência Social)', url: 'https://www.gov.br/inss/pt-br' }, { name: 'MPT (Labor Ministry)', url: 'https://www.gov.br/trabalho-e-emprego' }]
  },
  {
    country: 'Japan',
    abbr: 'JP',
    flag: '🇯🇵',
    rating: 'moderate',
    summary: 'Health insurance pays about two-thirds of pay for up to 18 months.',
    highlights: [
      { label: 'Sickness Allowance', detail: 'About 2/3 of standard pay for up to 18 months off work.' },
      { label: 'Discrimination Act', detail: 'Unreasonable discrimination banned since 2016; reasonable consideration required.' },
      { label: 'Work Style Reform', detail: 'Encourages flexible arrangements; some firms run treatment support programs.' },
      { label: 'Employment Promotion', detail: 'Employers with 100+ staff must meet a disability employment quota.' },
    ],
    keyPoints: '18 months at about 67% pay; cancer cover is improving but less explicit than Europe.',
    resources: [{ name: 'Japan Pension Service', url: 'https://www.nenkin.go.jp' }, { name: 'Ministry of Health, Labour and Welfare', url: 'https://www.mhlw.go.jp/www1/english/index.html' }]
  },
  {
    country: 'South Africa',
    abbr: 'ZA',
    flag: '🇿🇦',
    rating: 'moderate',
    summary: 'Cancer counts as a disability, with 30 days sick leave per cycle and UIF support.',
    highlights: [
      { label: 'Employment Equity Act', detail: 'Recognizes cancer as a disability; accommodation and no unfair discrimination.' },
      { label: 'Basic Conditions Act', detail: '30 days of paid sick leave in a 3-year cycle.' },
      { label: 'UIF Illness Benefit', detail: 'Up to 238 days of income replacement at 38–58% of earnings.' },
      { label: 'Labour Relations Act', detail: 'Dismissal for illness needs a fair process and alternatives considered.' },
    ],
    keyPoints: 'Recognized disability, 30 days of sick leave per cycle, and UIF income support.',
    resources: [{ name: 'CCMA', url: 'https://www.ccma.org.za' }, { name: 'UIF', url: 'https://ufiling.labour.gov.za/' }]
  },
  {
    country: 'New Zealand',
    abbr: 'NZ',
    flag: '🇳🇿',
    rating: 'strong',
    summary: 'Cancer is a protected disability, with 10 days sick leave and fair-process protection.',
    highlights: [
      { label: 'Human Rights Act 1993', detail: 'No discrimination in hiring, conditions or dismissal.' },
      { label: 'Sick Leave', detail: 'At least 10 days paid a year, carrying over up to 20 days.' },
      { label: 'Employment Relations Act', detail: 'A health-related dismissal needs a fair process and genuine accommodation.' },
      { label: 'ACC Coverage', detail: 'Work-related cancer or treatment injury can bring 80% of lost earnings.' },
    ],
    keyPoints: '10 paid sick days a year and a fair process before any health dismissal.',
    resources: [{ name: 'Human Rights Commission NZ', url: 'https://www.hrc.co.nz' }, { name: 'Employment NZ', url: 'https://www.employment.govt.nz' }]
  },
];

const ratingConfig = {
  strongest: { label: 'Strongest Protections', color: 'bg-brand-secondary text-brand-text', border: 'border-brand-secondary', icon: Star },
  strong: { label: 'Strong Protections', color: 'bg-primary text-white', border: 'border-primary', icon: CheckCircle2 },
  moderate: { label: 'Moderate Protections', color: 'bg-brand-accent text-foreground', border: 'border-brand-accent', icon: Info },
  basic: { label: 'Basic Protections', color: 'bg-muted text-muted-foreground', border: 'border-border', icon: AlertTriangle },
};

function CountryCard({ data }) {
  const [expanded, setExpanded] = useState(false);
  const cfg = ratingConfig[data.rating];
  const RatingIcon = cfg.icon;

  return (
    <Card>
      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        aria-expanded={expanded}
        className="w-full text-left"
      >
        <div className="p-4 sm:p-5">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-brand border border-border bg-muted text-2xl sm:h-12 sm:w-12">
              <span aria-hidden="true">{data.flag}</span>
            </div>
            <div className="min-w-0 flex-1 space-y-2">
              <div className="flex items-start justify-between gap-2">
                <h3 className="min-w-0 font-heading text-lg font-bold text-foreground">
                  {data.country}
                  <span className="sr-only"> ({data.abbr})</span>
                </h3>
                {expanded
                  ? <ChevronUp className="mt-1 h-4 w-4 flex-shrink-0 text-muted-foreground" aria-hidden="true" />
                  : <ChevronDown className="mt-1 h-4 w-4 flex-shrink-0 text-muted-foreground" aria-hidden="true" />}
              </div>
              <p className="text-sm leading-snug text-muted-foreground">{data.summary}</p>
              <span className={`inline-flex items-center gap-1 rounded-pill px-2 py-1 text-xs font-medium ${cfg.color}`}>
                <RatingIcon className="h-3 w-3 flex-shrink-0" aria-hidden="true" />
                {cfg.label}
              </span>
            </div>
          </div>
        </div>
      </button>

      {expanded && (
        <div className="space-y-4 border-t border-border px-4 pb-5 pt-4 sm:px-5">
          <div className={`rounded-brand border bg-muted p-3 ${cfg.border}`}>
            <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Bottom line</p>
            <p className="text-sm text-foreground">{data.keyPoints}</p>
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

          {data.resources?.length > 0 && (
            <div className="flex flex-wrap gap-x-4 gap-y-2">
              {data.resources.map(r => (
                <a key={r.name} href={r.url} target="_blank" rel="noopener noreferrer"
                  className="text-sm font-semibold text-primary underline underline-offset-2 hover:text-foreground">
                  → {r.name}
                </a>
              ))}
            </div>
          )}
        </div>
      )}
    </Card>
  );
}

export default function InternationalLaws({ embedded = false }) {
  useSEO({
    title: 'International Cancer Employment Rights & Sick Pay Guide',
    description:
      'Compare employment protections, statutory sick pay, and reasonable workplace adjustment laws for cancer survivors across the UK, Canada, EU, Australia, and beyond.',
    path: '/InternationalLaws',
    enabled: !embedded,
  });
  const [search, setSearch] = useState('');
  const [ratingFilter, setRatingFilter] = useState('All');

  const filters = ['All', 'Strongest', 'Strong', 'Moderate'];

  const filtered = countries.filter(c => {
    const matchesSearch = search === '' ||
      c.country.toLowerCase().includes(search.toLowerCase()) ||
      c.summary.toLowerCase().includes(search.toLowerCase()) ||
      c.highlights.some(h => h.label.toLowerCase().includes(search.toLowerCase()) || h.detail.toLowerCase().includes(search.toLowerCase()));
    const matchesRating = ratingFilter === 'All' || c.rating === ratingFilter.toLowerCase();
    return matchesSearch && matchesRating;
  });

  const counts = {
    strongest: countries.filter(c => c.rating === 'strongest').length,
    strong: countries.filter(c => c.rating === 'strong').length,
    moderate: countries.filter(c => c.rating === 'moderate').length,
    basic: countries.filter(c => c.rating === 'basic').length,
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6 sm:space-y-8">
      <div className="space-y-2 text-center">
        {embedded ? (
          <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">
            International Employment Laws for Cancer Survivors
          </h2>
        ) : (
          <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
            International Employment Laws for Cancer Survivors
          </h1>
        )}
        <p className="mx-auto max-w-2xl text-base text-muted-foreground sm:text-lg">
          Employment rights, sick pay and workplace adjustments across {countries.length} countries.
        </p>
      </div>

      {/* Shared principles */}
      <Card className="nv-card--muted">
        <CardContent className="px-4 pb-5 pt-5 sm:px-6">
          <div className="flex items-start gap-3">
            <Globe className="mt-0.5 h-6 w-6 flex-shrink-0 text-primary" aria-hidden="true" />
            <div className="min-w-0 space-y-2">
              <h3 className="font-heading text-lg font-bold text-foreground">What's common worldwide</h3>
              <ul className="space-y-1.5 text-sm text-foreground">
                <li><strong>Anti-discrimination:</strong> most countries ban cancer discrimination through disability or health law.</li>
                <li><strong>Reasonable adjustments:</strong> employers are increasingly required to adapt work after treatment.</li>
                <li><strong>Income replacement:</strong> most developed nations pay 50–100% of wages during illness.</li>
                <li><strong>Dismissal protection:</strong> many countries restrict dismissal during treatment.</li>
              </ul>
              <p className="text-xs text-muted-foreground">Rules differ by country and change often — check with local counsel or government resources.</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Rating summary */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {['strongest', 'strong', 'moderate', 'basic'].map(key => {
          const cfg = ratingConfig[key];
          const Icon = cfg.icon;
          return (
            <div key={key} className="rounded-brand border border-border bg-surface p-3 text-center">
              <span className={`flex w-full items-center justify-center gap-1 rounded-pill px-2 py-1 text-center text-xs font-medium leading-tight ${cfg.color}`}>
                <Icon className="h-3 w-3 flex-shrink-0" aria-hidden="true" />
                {cfg.label}
              </span>
              <p className="mt-2 text-lg font-bold text-foreground">{counts[key] || 0}</p>
              <p className="text-xs text-muted-foreground">countries</p>
            </div>
          );
        })}
      </div>

      {/* Search & filter */}
      <div className="space-y-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <Input
            placeholder="Search by country, law name, or topic..."
            aria-label="Search international laws"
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

      {filtered.length === 0 ? (
        <Card>
          <div className="py-8 text-center">
            <Search className="mx-auto mb-3 h-10 w-10 text-muted-foreground" aria-hidden="true" />
            <p className="text-muted-foreground">No countries found for "{search}". Try a broader search.</p>
          </div>
        </Card>
      ) : (
        <div className="space-y-3">
          {filtered.map(c => <CountryCard key={c.country} data={c} />)}
        </div>
      )}

      <Card className="nv-card--muted">
        <CardContent className="px-4 pb-5 pt-5 sm:px-6">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 flex-shrink-0 text-destructive" aria-hidden="true" />
            <div className="min-w-0">
              <p className="mb-1 text-sm font-semibold text-foreground">Important disclaimer</p>
              <p className="text-sm text-foreground">
                General summaries for education only. Laws change and vary by employer and country. <strong>Please consult a qualified local employment attorney or HR professional</strong> about your own situation.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}