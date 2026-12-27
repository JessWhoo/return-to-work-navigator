// Employment and leave rules for all 50 states, ordered alphabetically.
//
// detail: 'full'     — the 12 states we researched rule-by-rule (thresholds,
//                      state leave, disability pay, filing deadlines).
// detail: 'standard' — federal baseline plus the state's anti-discrimination
//                      agency, its coverage threshold and any state leave or
//                      disability program.
export const stateLaws = [
  {
    state: 'Alabama',
    abbr: 'AL',
    rating: 'basic',
    detail: 'standard',
    summary: 'No state anti-discrimination law for private employers — federal ADA and FMLA only.',
    highlights: [
      { label: 'No State FEP Law', detail: 'Alabama has no fair-employment statute covering private employers, so disability and cancer cases go through the EEOC under the ADA.' },
      { label: 'No State Leave', detail: 'No state family or medical leave program, so federal FMLA at 50+ employees is the only job protection.' },
      { label: 'No Disability Pay', detail: 'No state temporary disability insurance, so longer absences are usually unpaid unless your employer offers coverage.' },
    ],
    keyDifferences: 'Nothing beyond federal law at the state level; file with the EEOC.',
    resources: [{ name: 'EEOC', url: 'https://www.eeoc.gov' }]
  },
  {
    state: 'Alaska',
    abbr: 'AK',
    rating: 'moderate',
    detail: 'standard',
    summary: 'State human rights law covers employers of every size, with 300 days to file.',
    highlights: [
      { label: 'AS 18.80', detail: 'Alaska Human Rights Law covers employers with 1 or more employees — far smaller employers than the federal ADA reaches.' },
      { label: '300 Days', detail: 'File with the Alaska State Commission for Human Rights within 300 days of the discriminatory act.' },
      { label: 'No State Leave', detail: 'No state paid leave or disability insurance; federal FMLA applies at 50+ employees.' },
    ],
    keyDifferences: 'Every employer covered for discrimination, but no state leave or disability pay.',
    resources: [{ name: 'Alaska Commission for Human Rights', url: 'https://humanrights.alaska.gov' }]
  },
  {
    state: 'Arizona',
    abbr: 'AZ',
    rating: 'basic',
    detail: 'standard',
    summary: 'State civil rights law mirrors the ADA at 15+ employees, plus paid sick time for all employers.',
    highlights: [
      { label: 'ACRA', detail: 'The Arizona Civil Rights Act covers employers with 15+ employees — the same threshold as the federal ADA.' },
      { label: 'Paid Sick Time', detail: 'Every employer must provide paid sick time that can be used for your own illness, treatment or recovery.' },
      { label: 'No State Leave', detail: 'No state family or medical leave program; federal FMLA applies at 50+ employees.' },
    ],
    keyDifferences: 'Same threshold as federal law, but paid sick time applies at every employer.',
    resources: [{ name: 'AZ Civil Rights Division', url: 'https://azag.gov/civil-rights' }]
  },
  {
    state: 'Arkansas',
    abbr: 'AR',
    rating: 'moderate',
    detail: 'standard',
    summary: 'State civil rights law covers employers with 9+ employees, with no state agency to file with.',
    highlights: [
      { label: 'ACRA', detail: 'The Arkansas Civil Rights Act covers employers with 9+ employees and bans disability discrimination.' },
      { label: 'Court Only', detail: 'There is no state enforcement agency — cases go straight to court, generally within one year of the discrimination.' },
      { label: 'No State Leave', detail: 'No state paid leave or disability insurance program.' },
    ],
    keyDifferences: 'Lower threshold than the ADA, but you must sue rather than file with an agency.',
    resources: [{ name: 'EEOC', url: 'https://www.eeoc.gov' }]
  },
  {
    state: 'California',
    abbr: 'CA',
    rating: 'strongest',
    detail: 'full',
    summary: 'Broadest protections: 5-employee threshold, extra leave, and paid disability.',
    highlights: [
      { label: 'FEHA', detail: 'Covers employers with 5+ employees (the federal ADA starts at 15+).' },
      { label: 'CFRA', detail: '12 weeks of job-protected leave, separate from FMLA — up to 24 weeks total.' },
      { label: 'PDL', detail: 'Up to 4 months off for pregnancy-related conditions; stacks with CFRA.' },
      { label: 'SDI', detail: 'State Disability Insurance replaces 60–70% of wages during medical leave.' },
      { label: 'Cancer as Disability', detail: 'Explicitly covered; employers must run a good-faith interactive process.' },
    ],
    keyDifferences: 'Lower employer threshold, separate CFRA leave, and state-paid disability.',
    resources: [{ name: 'DFEH', url: 'https://www.dfeh.ca.gov' }]
  },
  {
    state: 'Colorado',
    abbr: 'CO',
    rating: 'strong',
    detail: 'full',
    summary: 'New paid family and medical leave, plus discrimination law covering every employer.',
    highlights: [
      { label: 'FAMLI', detail: 'Up to 12 weeks paid leave since 2024, replacing up to 90% of low wages.' },
      { label: 'CADA', detail: 'Covers employers with 1+ employees; cancer counts as a disability.' },
      { label: 'Accrued Leave', detail: 'Employers must provide paid sick leave usable for treatment and recovery.' },
    ],
    keyDifferences: 'Paid leave since 2024, and discrimination rules for every employer.',
    resources: [{ name: 'CO FAMLI', url: 'https://famli.colorado.gov' }]
  },
  {
    state: 'Connecticut',
    abbr: 'CT',
    rating: 'strong',
    detail: 'standard',
    summary: 'Discrimination law starts at 3 employees, and the state pays up to 12 weeks of medical leave.',
    highlights: [
      { label: 'CFEPA', detail: 'Covers employers with 3+ employees; cancer counts as a disability that needs accommodation.' },
      { label: 'CT Paid Leave', detail: 'Up to 12 weeks of wage replacement a year for your own serious health condition.' },
      { label: 'State FMLA', detail: 'Connecticut has its own family and medical leave law that runs alongside the federal FMLA.' },
    ],
    keyDifferences: 'Coverage from 3 employees plus paid medical leave — well beyond federal law.',
    resources: [{ name: 'CT Commission on Human Rights', url: 'https://portal.ct.gov/chro' }]
  },
  {
    state: 'Delaware',
    abbr: 'DE',
    rating: 'strong',
    detail: 'standard',
    summary: 'Discrimination law starts at 4 employees, with paid family and medical leave rolling out from 2026.',
    highlights: [
      { label: 'DDEA', detail: 'The Delaware Discrimination in Employment Act covers employers with 4+ employees.' },
      { label: 'DE Paid Leave', detail: 'Benefits began in 2026: employers with 10–24 staff must cover parental leave, and 25+ must cover every leave type.' },
      { label: '300 Days', detail: 'File with the Division of Human and Civil Rights within 300 days of the discrimination.' },
    ],
    keyDifferences: 'Low threshold plus a brand-new paid leave program.',
    resources: [{ name: 'DE Human & Civil Rights', url: 'https://labor.delaware.gov/divisions/human-civil-rights/' }]
  },
  {
    state: 'Florida',
    abbr: 'FL',
    rating: 'basic',
    detail: 'full',
    summary: 'Federal law only: no state FMLA equivalent, paid leave, or disability insurance.',
    highlights: [
      { label: 'FCRA', detail: 'Covers employers with 15+ employees and mirrors the ADA.' },
      { label: 'No State FMLA', detail: 'No state family or medical leave law, so federal FMLA is the only option.' },
      { label: 'No SDI', detail: 'No state disability insurance, so longer leave is usually unpaid.' },
    ],
    keyDifferences: 'No state FMLA, paid leave, or disability insurance.',
    resources: [{ name: 'FCHR', url: 'https://fchr.state.fl.us' }]
  },
  {
    state: 'Georgia',
    abbr: 'GA',
    rating: 'basic',
    detail: 'standard',
    summary: 'No state law protects private-sector workers — federal ADA and FMLA only.',
    highlights: [
      { label: 'No Private-Sector Law', detail: 'The Georgia Fair Employment Practices Act covers state government only, so private employers answer to federal law.' },
      { label: 'No State Leave', detail: 'No state family, medical or paid leave program.' },
      { label: 'EEOC', detail: 'File a federal charge with the EEOC, generally within 180 days.' },
    ],
    keyDifferences: 'No state-level rights for private employees.',
    resources: [{ name: 'EEOC', url: 'https://www.eeoc.gov' }]
  },
  {
    state: 'Hawaii',
    abbr: 'HI',
    rating: 'strong',
    detail: 'standard',
    summary: 'Every employer is covered, and the state pays up to 26 weeks of temporary disability.',
    highlights: [
      { label: 'HRS 378', detail: 'Covers employers with 1+ employees and bans disability discrimination.' },
      { label: 'TDI', detail: 'Temporary Disability Insurance replaces about 58% of wages for up to 26 weeks for your own illness.' },
      { label: 'State FML', detail: 'Hawaii Family Leave adds 4 weeks of unpaid leave at employers with 100+ employees.' },
    ],
    keyDifferences: 'Universal coverage and 26 weeks of state-paid disability.',
    resources: [{ name: 'Hawaii Civil Rights Commission', url: 'https://labor.hawaii.gov/hcrc' }]
  },
  {
    state: 'Idaho',
    abbr: 'ID',
    rating: 'moderate',
    detail: 'standard',
    summary: 'State human rights law covers employers with 5+ employees, with one year to file.',
    highlights: [
      { label: 'Idaho Human Rights Act', detail: 'Covers employers with 5+ employees; disability is a protected class.' },
      { label: '1 Year', detail: 'File with the Idaho Human Rights Commission within one year of the act.' },
      { label: 'No State Leave', detail: 'No state paid leave or disability program.' },
    ],
    keyDifferences: 'Lower threshold than the ADA and a one-year filing window.',
    resources: [{ name: 'Idaho Human Rights Commission', url: 'https://humanrights.idaho.gov' }]
  },
  {
    state: 'Illinois',
    abbr: 'IL',
    rating: 'moderate',
    detail: 'full',
    summary: 'Moderate: covers employers with even one employee and 40 hours of paid leave, but no disability pay.',
    highlights: [
      { label: 'IHRA', detail: 'Covers employers with 1+ employees and bans disability discrimination.' },
      { label: '2 Years', detail: 'File with the Illinois Department of Human Rights within two years of the violation.' },
      { label: 'Paid Leave 2024', detail: '40 hours of paid leave a year, usable for treatment and recovery.' },
      { label: 'No SDI', detail: 'No state disability insurance for longer absences.' },
    ],
    keyDifferences: 'Paid leave is only 40 hours a year; no state disability insurance.',
    resources: [{ name: 'IDHR', url: 'https://dhr.illinois.gov/' }]
  },
  {
    state: 'Indiana',
    abbr: 'IN',
    rating: 'moderate',
    detail: 'standard',
    summary: 'State civil rights law covers employers with 6+ employees.',
    highlights: [
      { label: 'Indiana Civil Rights Law', detail: 'Covers employers with 6+ employees and bans disability discrimination.' },
      { label: '180 Days', detail: 'File with the Indiana Civil Rights Commission within 180 days.' },
      { label: 'No State Leave', detail: 'No state paid family or medical leave; federal FMLA applies at 50+ employees.' },
    ],
    keyDifferences: 'Coverage from 6 employees, but no state leave or disability pay.',
    resources: [{ name: 'Indiana Civil Rights Commission', url: 'https://www.in.gov/icrc' }]
  },
  {
    state: 'Iowa',
    abbr: 'IA',
    rating: 'moderate',
    detail: 'standard',
    summary: 'State civil rights law covers employers with 4+ employees, with 300 days to file.',
    highlights: [
      { label: 'Iowa Civil Rights Act', detail: 'Covers employers with 4+ employees; cancer counts as a disability.' },
      { label: '300 Days', detail: 'File with the Iowa Civil Rights Commission within 300 days.' },
      { label: 'No State Leave', detail: 'No state paid leave program; federal FMLA applies at 50+ employees.' },
    ],
    keyDifferences: 'Lower threshold, but no state leave or disability benefits.',
    resources: [{ name: 'Iowa Civil Rights Commission', url: 'https://civilrights.iowa.gov' }]
  },
  {
    state: 'Kansas',
    abbr: 'KS',
    rating: 'moderate',
    detail: 'standard',
    summary: 'State act covers employers with 4+ employees; complaints go to the Kansas Human Rights Commission.',
    highlights: [
      { label: 'KSA 44-1001', detail: 'The Kansas Act Against Discrimination covers employers with 4+ employees.' },
      { label: '6 Months', detail: 'Complaints must be filed within six months of the discrimination.' },
      { label: 'No State Leave', detail: 'No state paid leave or disability insurance program.' },
    ],
    keyDifferences: 'Coverage from 4 employees, but no state leave or pay.',
    resources: [{ name: 'Kansas Human Rights Commission', url: 'https://www.khrc.net' }]
  },
  {
    state: 'Kentucky',
    abbr: 'KY',
    rating: 'moderate',
    detail: 'standard',
    summary: 'State civil rights act covers employers with 8+ employees, and paid leave can be bought privately.',
    highlights: [
      { label: 'KCRA', detail: 'The Kentucky Civil Rights Act covers employers with 8+ employees and bans disability discrimination.' },
      { label: '180 Days', detail: 'File with the Kentucky Commission on Human Rights within 180 days.' },
      { label: 'Voluntary Paid Leave', detail: 'Insurers may sell paid family and medical leave in Kentucky, but employers are not required to offer it.' },
    ],
    keyDifferences: 'Lower threshold than the ADA; paid leave is optional for employers.',
    resources: [{ name: 'KY Commission on Human Rights', url: 'https://kchr.ky.gov' }]
  },
  {
    state: 'Louisiana',
    abbr: 'LA',
    rating: 'basic',
    detail: 'standard',
    summary: 'State law only covers employers with 20+ employees — less protection than the ADA.',
    highlights: [
      { label: 'LED', detail: 'The Louisiana Employment Discrimination Law covers employers with 20+ employees, so the federal ADA (15+) often reaches further.' },
      { label: '180 Days', detail: 'File with the Louisiana Commission on Human Rights, generally within 180 days.' },
      { label: 'No State Leave', detail: 'No state paid leave or disability program.' },
    ],
    keyDifferences: 'Higher threshold than federal law, and no state leave.',
    resources: [{ name: 'Louisiana Commission on Human Rights', url: 'https://gov.louisiana.gov' }]
  },
  {
    state: 'Maine',
    abbr: 'ME',
    rating: 'strong',
    detail: 'standard',
    summary: 'Every employer is covered, and paid family and medical leave began paying benefits in 2026.',
    highlights: [
      { label: 'MHRA', detail: 'The Maine Human Rights Act covers employers with 1+ employees.' },
      { label: 'ME PFML', detail: 'Benefits began in May 2026: up to 12 weeks a year for your own serious health condition, with job protection after 120 days.' },
      { label: 'Earned Paid Leave', detail: 'Every employer must let you accrue paid leave you can use for illness or caregiving.' },
    ],
    keyDifferences: 'Universal coverage, new paid medical leave, and paid sick time.',
    resources: [{ name: 'Maine Human Rights Commission', url: 'https://mainehumanrights.gov' }]
  },
  {
    state: 'Maryland',
    abbr: 'MD',
    rating: 'strong',
    detail: 'standard',
    summary: 'State sick leave now; paid family and medical leave does not start until January 2028.',
    highlights: [
      { label: 'FAMLI', detail: "Not available yet. From January 2028, Maryland FAMLI will pay for up to 12 weeks a year for your own or a family member's serious health condition." },
      { label: 'MCCR', detail: 'The Maryland Fair Employment Practices Act covers employers with 15+ employees and is enforced by the Commission on Civil Rights.' },
      { label: 'Paid Sick Time', detail: 'The Healthy Working Families Act requires paid sick leave at every employer, usable for your own illness.' },
    ],
    keyDifferences: 'State sick leave rules now, with paid medical leave coming in January 2028.',
    resources: [{ name: 'MD Commission on Civil Rights', url: 'https://mccr.maryland.gov' }]
  },
  {
    state: 'Massachusetts',
    abbr: 'MA',
    rating: 'strong',
    detail: 'full',
    summary: 'One of the most generous paid leave programs, with a 6-employee threshold.',
    highlights: [
      { label: 'PFML', detail: 'Up to 20 weeks paid medical leave plus 12 weeks family leave, at 80% of wages.' },
      { label: 'Chapter 151B', detail: 'Covers employers with 6+ employees; cancer is explicitly protected.' },
      { label: 'MFLA', detail: '24 weeks of leave over 24 months — double the federal FMLA allowance.' },
    ],
    keyDifferences: '20 weeks of paid medical leave, 24 weeks of job protection, 6-employee threshold.',
    resources: [{ name: 'MA PFML', url: 'https://www.mass.gov/pfml' }]
  },
  {
    state: 'Michigan',
    abbr: 'MI',
    rating: 'moderate',
    detail: 'full',
    summary: 'Moderate: 72 hours of paid sick time from 2025, but no family leave insurance.',
    highlights: [
      { label: 'ELCRA', detail: 'Bans disability discrimination, though cancer must limit a major life activity.' },
      { label: 'ESTA 2025', detail: 'Up to 72 hours of paid sick time a year at employers with 10+ staff.' },
      { label: 'No PFML', detail: 'No state paid family or medical leave for longer absences.' },
    ],
    keyDifferences: 'Paid sick time from 2025; no state family or medical leave insurance.',
    resources: [{ name: 'MDCR', url: 'https://www.michigan.gov/mdcr' }]
  },
  {
    state: 'Minnesota',
    abbr: 'MN',
    rating: 'strong',
    detail: 'standard',
    summary: 'Every employer is covered, with paid family and medical leave and earned sick time from 2026.',
    highlights: [
      { label: 'MHRA', detail: 'The Minnesota Human Rights Act covers employers with 1+ employees.' },
      { label: 'MN PFML', detail: 'From January 2026: up to 12 weeks of medical leave plus 12 weeks of family leave a year, capped at 20 combined.' },
      { label: 'Earned Sick and Safe Time', detail: 'Every employer must provide paid sick time that can be used for your own illness.' },
    ],
    keyDifferences: 'Universal coverage plus the most generous paid leave package in the country.',
    resources: [{ name: 'MN Department of Human Rights', url: 'https://mn.gov/mdhr' }]
  },
  {
    state: 'Mississippi',
    abbr: 'MS',
    rating: 'basic',
    detail: 'standard',
    summary: 'No state anti-discrimination law for private employers — federal law only.',
    highlights: [
      { label: 'No State FEP Law', detail: 'Mississippi has no fair-employment statute covering private employers.' },
      { label: 'EEOC', detail: 'File a federal charge with the EEOC, generally within 180 days.' },
      { label: 'No State Leave', detail: 'No state family, medical or paid leave program.' },
    ],
    keyDifferences: 'Nothing beyond federal law at the state level.',
    resources: [{ name: 'EEOC', url: 'https://www.eeoc.gov' }]
  },
  {
    state: 'Missouri',
    abbr: 'MO',
    rating: 'moderate',
    detail: 'standard',
    summary: 'State human rights act covers employers with 6+ employees; the paid sick leave law was repealed.',
    highlights: [
      { label: 'MHRA', detail: 'The Missouri Human Rights Act covers employers with 6+ employees.' },
      { label: '180 Days', detail: 'File with the Missouri Commission on Human Rights within 180 days.' },
      { label: 'No Paid Sick Leave', detail: 'The voter-approved paid sick leave law was repealed on August 28, 2025, so employers no longer have to provide it.' },
    ],
    keyDifferences: 'Lower threshold than the ADA, but no state-required paid sick leave.',
    resources: [{ name: 'MO Commission on Human Rights', url: 'https://labor.mo.gov/mchr' }]
  },
  {
    state: 'Montana',
    abbr: 'MT',
    rating: 'moderate',
    detail: 'standard',
    summary: 'Every employer is covered by the state Human Rights Act.',
    highlights: [
      { label: 'MHRA', detail: 'Covers employers with 1+ employees and bans disability discrimination.' },
      { label: '180 Days', detail: 'File with the Montana Human Rights Bureau within 180 days.' },
      { label: 'No State Leave', detail: 'No state paid leave or disability program; federal FMLA applies at 50+ employees.' },
    ],
    keyDifferences: 'Every employer covered for discrimination, but no leave benefits.',
    resources: [{ name: 'Montana Human Rights Bureau', url: 'https://erd.dli.mt.gov/human-rights' }]
  },
  {
    state: 'Nebraska',
    abbr: 'NE',
    rating: 'basic',
    detail: 'standard',
    summary: 'State law uses the same 15-employee threshold as the ADA.',
    highlights: [
      { label: 'FEPA', detail: 'The Nebraska Fair Employment Practice Act covers employers with 15+ employees.' },
      { label: 'NEOC', detail: 'File with the Nebraska Equal Opportunity Commission within 300 days.' },
      { label: 'No State Leave', detail: 'No state family or medical leave program.' },
    ],
    keyDifferences: 'Same threshold as federal law, and no state leave.',
    resources: [{ name: 'Nebraska Equal Opportunity Commission', url: 'https://neoc.nebraska.gov' }]
  },
  {
    state: 'Nevada',
    abbr: 'NV',
    rating: 'moderate',
    detail: 'standard',
    summary: 'State law matches the ADA threshold, with paid leave at employers of 50 or more.',
    highlights: [
      { label: 'NRS 613', detail: 'Covers employers with 15+ employees, the same as the ADA.' },
      { label: 'Leave Law', detail: "Employers with 50+ staff must give up to 160 hours of paid leave a year for your own or a family member's serious health condition." },
      { label: '300 Days', detail: 'File with the Nevada Equal Rights Commission within 300 days.' },
    ],
    keyDifferences: 'No lower threshold, but a state paid leave law at larger employers.',
    resources: [{ name: 'Nevada Equal Rights Commission', url: 'https://detr.nv.gov/NERC' }]
  },
  {
    state: 'New Hampshire',
    abbr: 'NH',
    rating: 'moderate',
    detail: 'standard',
    summary: 'State law covers employers with 6+ employees, and a voluntary paid leave plan exists.',
    highlights: [
      { label: 'NH Law Against Discrimination', detail: 'Covers employers with 6+ employees.' },
      { label: '180 Days', detail: 'File with the New Hampshire Commission for Human Rights within 180 days.' },
      { label: 'Voluntary Paid Leave', detail: 'New Hampshire runs a voluntary paid family and medical leave insurance program that employers and individuals can buy into.' },
    ],
    keyDifferences: 'Lower threshold than the ADA; paid leave is opt-in, not required.',
    resources: [{ name: 'NH Commission for Human Rights', url: 'https://www.nh.gov/hrc' }]
  },
  {
    state: 'New Jersey',
    abbr: 'NJ',
    rating: 'strong',
    detail: 'full',
    summary: 'Paid temporary disability for up to 26 weeks, and discrimination law covering every employer.',
    highlights: [
      { label: 'TDI', detail: 'Up to 26 weeks of wage replacement (up to 85%) for your own illness.' },
      { label: 'NJFLA', detail: 'Covers employers with 30+ employees; 12 weeks, separate from FMLA.' },
      { label: 'LAD', detail: 'Applies to employers with 1+ employees — near-universal coverage.' },
    ],
    keyDifferences: 'Paid disability leave, and every employer covered for discrimination.',
    resources: [{ name: 'NJ DOL', url: 'https://www.nj.gov/labor' }]
  },
  {
    state: 'New Mexico',
    abbr: 'NM',
    rating: 'moderate',
    detail: 'standard',
    summary: 'State human rights act covers employers with 4+ employees, plus paid sick leave for everyone.',
    highlights: [
      { label: 'NMHRA', detail: 'The New Mexico Human Rights Act covers employers with 4+ employees.' },
      { label: 'Healthy Workplaces Act', detail: 'Every employer must provide paid sick leave usable for your own illness or recovery.' },
      { label: '300 Days', detail: 'File with the Human Rights Bureau within 300 days.' },
    ],
    keyDifferences: 'Coverage from 4 employees plus universal paid sick time.',
    resources: [{ name: 'NM Human Rights Bureau', url: 'https://www.dws.state.nm.us/Human-Rights' }]
  },
  {
    state: 'New York',
    abbr: 'NY',
    rating: 'strong',
    detail: 'full',
    summary: 'No minimum headcount: statewide disability and paid family leave, strongest in NYC.',
    highlights: [
      { label: 'NYSHRL', detail: 'Covers every employer in the state, regardless of size; cancer is a disability needing accommodation.' },
      { label: 'NYCHRL', detail: 'NYC workers: a broader definition of disability and stronger remedies than the state law.' },
      { label: 'NY PFL', detail: '12 weeks at 67% of average weekly wage for caregiving or bonding — not your own illness.' },
      { label: 'DBL', detail: 'Disability Benefits Law pays short-term benefits up to 26 weeks for the off-the-job illness.' },
    ],
    keyDifferences: 'No minimum headcount, state disability benefits, and the broadest cover in NYC.',
    resources: [{ name: 'NYSDHR', url: 'https://dhr.ny.gov' }]
  },
  {
    state: 'North Carolina',
    abbr: 'NC',
    rating: 'basic',
    detail: 'standard',
    summary: 'No state enforcement agency for private employers — federal ADA and FMLA only.',
    highlights: [
      { label: 'EEPA', detail: 'The state Equal Employment Practices Act states a policy against discrimination but creates no enforcement agency for private employers.' },
      { label: 'EEOC', detail: 'File with the EEOC, generally within 180 days; state employees use the Office of Administrative Hearings.' },
      { label: 'No State Leave', detail: 'No state paid family or medical leave program.' },
    ],
    keyDifferences: 'No practical state route for private-sector claims.',
    resources: [{ name: 'EEOC', url: 'https://www.eeoc.gov' }]
  },
  {
    state: 'North Dakota',
    abbr: 'ND',
    rating: 'basic',
    detail: 'standard',
    summary: 'State human rights act uses the same 15-employee threshold as the ADA.',
    highlights: [
      { label: 'ND Human Rights Act', detail: 'Covers employers with 15+ employees.' },
      { label: 'Where to File', detail: 'File with the Department of Labor and Human Rights, and ask them to confirm your deadline.' },
      { label: 'No State Leave', detail: 'No state paid leave or disability program.' },
    ],
    keyDifferences: 'Same threshold as federal law, and no state leave.',
    resources: [{ name: 'ND Labor and Human Rights', url: 'https://www.nd.gov/labor' }]
  },
  {
    state: 'Ohio',
    abbr: 'OH',
    rating: 'moderate',
    detail: 'standard',
    summary: 'State civil rights act covers employers with 4+ employees.',
    highlights: [
      { label: 'ORC 4112', detail: 'The Ohio Civil Rights Act covers employers with 4+ employees.' },
      { label: '2 Years', detail: 'File an employment charge with the Ohio Civil Rights Commission within two years.' },
      { label: 'No State Leave', detail: 'No state paid leave or disability program.' },
    ],
    keyDifferences: 'Coverage from 4 employees, but no state leave benefits.',
    resources: [{ name: 'Ohio Civil Rights Commission', url: 'https://civ.ohio.gov' }]
  },
  {
    state: 'Oklahoma',
    abbr: 'OK',
    rating: 'basic',
    detail: 'standard',
    summary: 'State anti-discrimination act uses the 15-employee ADA threshold.',
    highlights: [
      { label: 'OADA', detail: 'The Oklahoma Anti-Discrimination Act covers employers with 15+ employees.' },
      { label: 'AG Enforcement', detail: "Complaints go to the Attorney General's Office of Civil Rights Enforcement, generally within 180 days." },
      { label: 'No State Leave', detail: 'No state paid family or medical leave program.' },
    ],
    keyDifferences: 'Same threshold as federal law, and no state leave.',
    resources: [{ name: 'OK Civil Rights Enforcement', url: 'https://oklahoma.gov/oag' }]
  },
  {
    state: 'Oregon',
    abbr: 'OR',
    rating: 'strong',
    detail: 'full',
    summary: 'Paid Leave Oregon, plus anti-discrimination law covering every employer.',
    highlights: [
      { label: 'Paid Leave Oregon', detail: 'Up to 12 weeks paid (14 for pregnancy), replacing 60–100% of wages.' },
      { label: 'ORS 659A', detail: 'Covers employers with 1+ employees; cancer is a protected disability.' },
      { label: 'OFLA', detail: 'Covers employers with 10+ employees and stacks on top of FMLA.' },
    ],
    keyDifferences: 'Paid leave since 2023, and every employer covered for discrimination.',
    resources: [{ name: 'OR Paid Leave', url: 'https://paidleave.oregon.gov' }]
  },
  {
    state: 'Pennsylvania',
    abbr: 'PA',
    rating: 'basic',
    detail: 'full',
    summary: 'Federal law statewide, though Philadelphia and Pittsburgh require paid sick leave.',
    highlights: [
      { label: 'PHRA', detail: 'Covers employers with 4+ employees and bans disability discrimination.' },
      { label: 'No State Paid Leave', detail: 'No state paid family or medical leave; federal FMLA only.' },
      { label: 'Local Ordinances', detail: 'Philadelphia and Pittsburgh require paid sick leave at larger employers.' },
    ],
    keyDifferences: 'A 4-employee threshold, but no state paid leave outside two cities.',
    resources: [{ name: 'PHRC', url: 'https://www.phrc.pa.gov' }]
  },
  {
    state: 'Rhode Island',
    abbr: 'RI',
    rating: 'strong',
    detail: 'standard',
    summary: 'Discrimination law starts at 4 employees, with state disability and paid family leave.',
    highlights: [
      { label: 'FEPA', detail: 'The Rhode Island Fair Employment Practices Act covers employers with 4+ employees.' },
      { label: 'TDI', detail: 'Temporary Disability Insurance pays up to 26 weeks for your own illness.' },
      { label: 'RI PFML', detail: 'Paid family leave adds weeks for bonding and family care, on top of temporary disability.' },
    ],
    keyDifferences: 'Low threshold, 26 weeks of disability pay, and paid family leave.',
    resources: [{ name: 'RI Commission for Human Rights', url: 'https://richr.ri.gov' }]
  },
  {
    state: 'South Carolina',
    abbr: 'SC',
    rating: 'basic',
    detail: 'standard',
    summary: 'State human affairs law uses the 15-employee threshold, with no state leave program.',
    highlights: [
      { label: 'SCHAL', detail: 'The South Carolina Human Affairs Law covers employers with 15+ employees.' },
      { label: '180 Days', detail: 'File with the South Carolina Human Affairs Commission within 180 days. Between 180 and 300 days, the complaint is transferred to the EEOC.' },
      { label: 'No State Leave', detail: 'No state paid leave or disability program.' },
    ],
    keyDifferences: 'Same threshold as federal law, and no state leave.',
    resources: [{ name: 'SC Human Affairs Commission', url: 'https://schac.sc.gov' }]
  },
  {
    state: 'South Dakota',
    abbr: 'SD',
    rating: 'basic',
    detail: 'standard',
    summary: 'State human relations act uses the 15-employee threshold.',
    highlights: [
      { label: 'SD Human Relations Act', detail: 'Covers employers with 15+ employees.' },
      { label: '180 Days', detail: 'File with the Division of Human Rights within 180 days.' },
      { label: 'No State Leave', detail: 'No state paid leave or disability program.' },
    ],
    keyDifferences: 'Same threshold as federal law, and no state leave.',
    resources: [{ name: 'SD Division of Human Rights', url: 'https://dlr.sd.gov/human_rights' }]
  },
  {
    state: 'Tennessee',
    abbr: 'TN',
    rating: 'moderate',
    detail: 'standard',
    summary: 'State human rights act covers employers with 8+ employees.',
    highlights: [
      { label: 'THRA', detail: 'The Tennessee Human Rights Act covers employers with 8+ employees.' },
      { label: '180 Days', detail: 'File with the Civil Rights Enforcement Division of the Attorney General, which replaced the Human Rights Commission in July 2025. Aim to file within 180 days and confirm the deadline with them.' },
      { label: 'No State Leave', detail: 'No state paid leave or disability program; paid leave exists only for state employees.' },
    ],
    keyDifferences: 'Lower threshold than the ADA, but no state leave benefits.',
    resources: [{ name: 'TN Civil Rights Enforcement Division', url: 'https://www.tn.gov/attorneygeneral/cred.html' }]
  },
  {
    state: 'Texas',
    abbr: 'TX',
    rating: 'basic',
    detail: 'full',
    summary: 'Federal law only: no state leave or disability program.',
    highlights: [
      { label: 'TCHRA', detail: 'Mirrors the ADA and starts at 15+ employees.' },
      { label: 'No State Leave', detail: 'No state paid leave; federal FMLA gives 12 unpaid weeks.' },
      { label: 'TWC', detail: 'The Workforce Commission handles discrimination complaints as an EEOC alternative.' },
    ],
    keyDifferences: 'No state leave or disability pay; employers under 15 have no state cover.',
    resources: [{ name: 'TWC Civil Rights', url: 'https://www.twc.texas.gov/civilrights' }]
  },
  {
    state: 'Utah',
    abbr: 'UT',
    rating: 'basic',
    detail: 'standard',
    summary: 'State law mirrors the ADA at 15+ employees.',
    highlights: [
      { label: 'Utah Antidiscrimination Act', detail: 'Covers employers with 15+ employees.' },
      { label: '180 Days', detail: 'File with the Labor Commission within 180 days.' },
      { label: 'No State Leave', detail: 'No state paid family or medical leave program.' },
    ],
    keyDifferences: 'Same threshold as federal law, and no state leave.',
    resources: [{ name: 'Utah Antidiscrimination & Labor', url: 'https://laborcommission.utah.gov' }]
  },
  {
    state: 'Vermont',
    abbr: 'VT',
    rating: 'strong',
    detail: 'standard',
    summary: 'Every employer is covered by the state Fair Employment Practices Act.',
    highlights: [
      { label: 'FEPA', detail: 'Covers employers with 1+ employees and bans disability discrimination.' },
      { label: 'Parental & Family Leave', detail: 'Unpaid parental and family leave applies at employers with 15+ staff.' },
      { label: 'No State Leave Pay', detail: 'No paid family or medical leave program yet, so longer absences are usually unpaid.' },
    ],
    keyDifferences: 'Universal coverage for discrimination, but no paid leave.',
    resources: [{ name: 'Vermont Human Rights Commission', url: 'https://hrc.vermont.gov' }]
  },
  {
    state: 'Virginia',
    abbr: 'VA',
    rating: 'moderate',
    detail: 'standard',
    summary: 'Coverage widens to employers with 5+ employees from July 2026, with a two-year filing window.',
    highlights: [
      { label: 'VHRA', detail: 'From July 1, 2026, the Virginia Human Rights Act covers employers with 5+ employees, down from 15.' },
      { label: '2-Year Window', detail: 'You can file with the Office of Civil Rights at the Virginia Attorney General up to two years after the discrimination.' },
      { label: 'No Paid Leave', detail: 'Virginia has no paid family or medical leave program; federal FMLA applies at 50+ employees.' },
    ],
    keyDifferences: 'New 5-employee threshold and a long filing window, but no paid leave.',
    resources: [{ name: 'Virginia Office of Civil Rights', url: 'https://www.oag.state.va.us/citizen-resources/civil-rights' }]
  },
  {
    state: 'Washington',
    abbr: 'WA',
    rating: 'strong',
    detail: 'full',
    summary: '8-employee threshold and a state paid leave program for your own illness.',
    highlights: [
      { label: 'WLAD', detail: 'Covers employers with 8+ employees; cancer counts as a disability.' },
      { label: 'PFML', detail: 'Up to 12 weeks paid (18 for pregnancy), replacing up to 90% of low wages.' },
      { label: 'WFLA', detail: 'Mirrors FMLA but applies from 8 employees instead of 50.' },
    ],
    keyDifferences: 'Paid medical leave, and coverage from 8 employees rather than 50.',
    resources: [{ name: 'WA PFML', url: 'https://paidleave.wa.gov' }]
  },
  {
    state: 'West Virginia',
    abbr: 'WV',
    rating: 'moderate',
    detail: 'standard',
    summary: 'State human rights act covers employers with 12+ employees.',
    highlights: [
      { label: 'WVHRA', detail: 'The West Virginia Human Rights Act covers employers with 12+ employees.' },
      { label: '365 Days', detail: 'File with the West Virginia Human Rights Commission within 365 days.' },
      { label: 'No State Leave', detail: 'No state paid leave or disability program.' },
    ],
    keyDifferences: 'Slightly lower threshold than the ADA, and no state leave.',
    resources: [{ name: 'WV Human Rights Commission', url: 'https://oig.wv.gov/HRC' }]
  },
  {
    state: 'Wisconsin',
    abbr: 'WI',
    rating: 'strong',
    detail: 'standard',
    summary: 'Every employer is covered by the state Fair Employment Act.',
    highlights: [
      { label: 'WFEA', detail: 'The Wisconsin Fair Employment Act covers employers with 1+ employees.' },
      { label: 'State FMLA', detail: 'Wisconsin FMLA gives 6 weeks for your own serious health condition at employers with 50+ staff.' },
      { label: '300 Days', detail: 'File with the Equal Rights Division within 300 days.' },
    ],
    keyDifferences: 'Universal discrimination coverage and a state medical leave law.',
    resources: [{ name: 'Wisconsin Equal Rights Division', url: 'https://dwd.wisconsin.gov/er' }]
  },
  {
    state: 'Wyoming',
    abbr: 'WY',
    rating: 'moderate',
    detail: 'standard',
    summary: 'State fair employment act covers employers with 2+ employees, with a six-month deadline.',
    highlights: [
      { label: 'WFEPA', detail: 'The Wyoming Fair Employment Practices Act covers employers with 2+ employees.' },
      { label: '6 Months', detail: 'File with Labor Standards within six months of the violation.' },
      { label: 'No State Leave', detail: 'No state paid leave or disability program.' },
    ],
    keyDifferences: 'Near-universal coverage, with a six-month filing deadline.',
    resources: [{ name: 'Wyoming Labor Standards', url: 'https://wyomingworkforce.org' }]
  },
  {
    state: 'Washington, DC',
    abbr: 'DC',
    rating: 'strongest',
    detail: 'full',
    summary: '1-employee threshold, 32 weeks of job-protected leave, and a city-funded paid leave program.',
    highlights: [
      { label: 'DCHRA', detail: 'The DC Human Rights Act covers employers with 1+ employees — nearly every workplace in the city — and treats cancer as a disability needing accommodation.' },
      { label: 'DCFMLA', detail: '16 weeks of family leave plus 16 weeks of medical leave in a 24-month period, at employers with 20+ employees.' },
      { label: 'DC Paid Leave', detail: 'Universal Paid Leave pays up to 12 weeks of medical leave a year, funded by a payroll tax on private employers regardless of size.' },
      { label: '1 Year', detail: 'File with the DC Office of Human Rights within one year of the discrimination or discovering it.' },
    ],
    keyDifferences: 'Almost universal coverage, the longest job-protected leave in the country, and paid medical leave at every employer.',
    resources: [
      { name: 'DC Office of Human Rights', url: 'https://ohr.dc.gov' },
      { name: 'DC Paid Family Leave', url: 'https://dcpaidfamilyleave.dc.gov' },
    ]
  },
];

export const DETAILED_STATE_COUNT = stateLaws.filter((s) => s.detail === 'full').length;
export const BASELINE_STATE_COUNT = stateLaws.length - DETAILED_STATE_COUNT;