// Employment and leave rules for all 50 states and DC. Reviewed December 2026
// against state statutes, state agencies and the EEOC.
//
// detail: 'full'     - 12 states and DC with fuller rule-by-rule guidance.
// detail: 'standard' - coverage threshold, filing deadline, agency and any
//                      state leave program.
// The EEOC link is added to every card by the page, so it is not listed here.
const law = (state, abbr, rating, detail, summary, highlights, keyDifferences, resources = []) => ({
  state,
  abbr,
  rating,
  detail,
  summary,
  highlights: highlights.map(([label, text]) => ({ label, detail: text })),
  keyDifferences,
  resources: resources.map(([name, url]) => ({ name, url })),
});

const NO_STATE_LEAVE = ['No State Paid Leave', 'No state paid medical leave or disability insurance program. Federal FMLA gives unpaid leave at employers with 50+ employees.'];
const EEOC_180 = ['EEOC: 180 Days', 'File a federal ADA charge with the EEOC within 180 days. The ADA covers employers with 15+ employees.'];
const EEOC_300 = ['EEOC: 300 Days', 'The local EEOC office lists 300 days to file a federal ADA charge. File within 180 days if you can, and confirm your deadline with the EEOC. The ADA covers employers with 15+ employees.'];

export const stateLaws = [
  law('Alabama', 'AL', 'basic', 'standard',
    'No general state disability discrimination law for private employers, so federal ADA and FMLA rules apply.',
    [
      ['No State Agency', 'Alabama has no state agency handling private-sector disability discrimination claims.'],
      EEOC_180,
      NO_STATE_LEAVE,
    ],
    'Nothing beyond federal law for most private employees.'),

  law('Alaska', 'AK', 'moderate', 'standard',
    'State law covers employers of every size, with 300 days to file and paid sick leave.',
    [
      ['AS 18.80', 'The Alaska Human Rights Law covers employers with 1 or more employees.'],
      ['300 Days', 'File with the Alaska State Commission for Human Rights within 300 days.'],
      ['Paid Sick Leave', 'Since July 1, 2025, employers must provide paid sick leave: up to 56 hours a year at employers with 15+ employees, and less at smaller ones. Some workers are exempt.'],
      ['No Longer Paid Leave', 'No state paid medical leave or disability insurance for longer absences.'],
    ],
    'Covers small employers the ADA does not reach, and adds paid sick leave.',
    [['Alaska Commission for Human Rights', 'https://humanrights.alaska.gov']]),

  law('Arizona', 'AZ', 'moderate', 'standard',
    'State civil rights law starts at 15 employees like the ADA, plus paid sick time.',
    [
      ['ACRA', 'The Arizona Civil Rights Act covers employers with 15+ employees.'],
      ['180 Days', "File with the Attorney General's Civil Rights Division within 180 days."],
      ['Paid Sick Time', 'Employees earn paid sick time they can use for their own illness, treatment or recovery.'],
      ['No Longer Paid Leave', 'No state paid medical leave or disability insurance for longer absences.'],
    ],
    'Same threshold as federal law, plus paid sick time.',
    [['AZ Civil Rights Division', 'https://www.azag.gov/civil-rights']]),

  law('Arkansas', 'AR', 'moderate', 'standard',
    'State law covers employers with 9+ employees, but there is no state agency to file with.',
    [
      ['Arkansas Civil Rights Act', 'Covers employers with 9+ employees and bans disability discrimination.'],
      ['Court Only: 1 Year', 'State claims go to court within one year of the discrimination, or within 90 days of an EEOC right-to-sue letter, whichever is later.'],
      EEOC_180,
      NO_STATE_LEAVE,
    ],
    'Lower threshold than the ADA, but state claims go to court rather than an agency.'),

  law('California', 'CA', 'strongest', 'full',
    'Coverage from 5 employees, job-protected medical leave, and paid disability benefits.',
    [
      ['FEHA', 'Covers employers with 5+ employees, requires reasonable accommodation, and requires a good-faith interactive process.'],
      ['3 Years', 'Submit an employment intake form to the Civil Rights Department within three years of the last harm.'],
      ['CFRA', 'Up to 12 weeks of job-protected leave at employers with 5+ employees, including for your own serious health condition. It usually runs at the same time as FMLA when both apply.'],
      ['SDI', 'State Disability Insurance pays about 70 to 90% of wages, up to a cap, for as long as 52 weeks. It pays benefits but does not protect your job by itself.'],
    ],
    'Lower employer threshold, longer filing window, and state-paid disability benefits.',
    [
      ['CA Civil Rights Department', 'https://calcivilrights.ca.gov/complaintprocess/'],
      ['CA Disability Insurance', 'https://edd.ca.gov/en/disability/disability_insurance/'],
    ]),

  law('Colorado', 'CO', 'strong', 'full',
    'Discrimination law with no minimum employer size, plus paid family and medical leave.',
    [
      ['CADA', 'The Colorado Anti-Discrimination Act has no minimum employee count and bans disability discrimination.'],
      ['300 Days', 'File with the Colorado Civil Rights Division within 300 days of learning of the discrimination.'],
      ['FAMLI', 'Up to 12 weeks of paid leave, with 4 more for pregnancy or childbirth complications. Your job is protected once you have worked there more than 180 days.'],
      ['Paid Sick Leave', 'The Healthy Families and Workplaces Act also gives paid sick leave you can use for treatment and recovery.'],
    ],
    'Covers small employers and pays for medical leave.',
    [
      ['Colorado Civil Rights Division', 'https://ccrd.colorado.gov'],
      ['CO FAMLI', 'https://famli.colorado.gov'],
    ]),

  law('Connecticut', 'CT', 'strong', 'standard',
    'Covers employers with even one employee, with paid medical leave and state job protection.',
    [
      ['CFEPA', 'Since October 2022, covers employers with 1 or more employees. The limit used to be 3.'],
      ['300 Days', 'File a formal complaint with the CHRO within 300 days. Sending an inquiry form does not count as filing.'],
      ['CT Paid Leave', 'Up to 12 weeks of income replacement in 12 months, including for your own serious health condition.'],
      ['CT FMLA', 'State job-protected leave applies at employers with 1 or more employees.'],
      ['Paid Sick Leave', 'Applies at employers with 11+ employees in 2026, and at employers with 1 or more from January 1, 2027.'],
    ],
    'Coverage from the first employee, plus paid and job-protected medical leave.',
    [
      ['CT Commission on Human Rights', 'https://portal.ct.gov/chro'],
      ['CT Paid Leave', 'https://www.ctpaidleave.org'],
    ]),

  law('Delaware', 'DE', 'strong', 'standard',
    'Discrimination law starts at 4 employees, and paid medical leave began in 2026 at larger employers.',
    [
      ['State Discrimination Law', 'Covers employers with 4+ employees.'],
      ['300 Days', 'File with the Department of Labor Office of Anti-Discrimination within 300 days of the discrimination or discovering it.'],
      ['Delaware Paid Leave', 'Up to 6 weeks in 24 months for your own serious health condition, at 80% of wages up to a cap. Medical leave applies at employers with 25+ employees; those with 10 to 24 cover parental leave only.'],
    ],
    'Lower threshold than the ADA, plus paid medical leave at larger employers.',
    [
      ['DE Office of Anti-Discrimination', 'https://industrialaffairs.delaware.gov/anti-discrimination'],
      ['Delaware Paid Leave', 'https://labor.delaware.gov/delaware-paid-leave/'],
    ]),

  law('Florida', 'FL', 'basic', 'full',
    'State law starts at 15 employees like the ADA, with a longer 365-day filing window.',
    [
      ['FCRA', 'The Florida Civil Rights Act covers employers with 15+ employees.'],
      ['365 Days', 'File with the Florida Commission on Human Relations within 365 days. The federal EEOC deadline is shorter.'],
      NO_STATE_LEAVE,
    ],
    'Longer time to file, but no added leave or disability pay.',
    [['Florida Commission on Human Relations', 'https://fchr.myflorida.com']]),

  law('Georgia', 'GA', 'basic', 'standard',
    'A limited state disability law covers private employers with 15+ employees, with no agency to file with.',
    [
      ['Disability Employment Law', 'The Georgia Equal Employment for Persons with Disabilities Code covers employers with 15+ employees. Claims go to court, so ask a lawyer about the deadline right away.'],
      ['State Employees', 'The separate Fair Employment Practices Act protects public employees only.'],
      EEOC_300,
      NO_STATE_LEAVE,
    ],
    'Little beyond federal law. Most private employees file with the EEOC.'),

  law('Hawaii', 'HI', 'strong', 'standard',
    'Covers employers of every size and requires up to 26 weeks of partial disability pay.',
    [
      ['HRS 378', 'Covers employers with 1 or more employees and bans disability discrimination.'],
      ['180 Days', 'File with the Hawaii Civil Rights Commission within 180 days.'],
      ['TDI', 'Temporary Disability Insurance pays 58% of average weekly wages, up to a cap, from the eighth day of disability for up to 26 weeks.'],
      ['Family Leave', 'Hawaii Family Leave covers caring for family at employers with 100+ employees. It does not cover your own illness.'],
    ],
    'Covers small employers and requires disability pay.',
    [
      ['Hawaii Civil Rights Commission', 'https://labor.hawaii.gov/hcrc'],
      ['Hawaii TDI', 'https://labor.hawaii.gov/dcd/home/about-tdi/'],
    ]),

  law('Idaho', 'ID', 'moderate', 'standard',
    'State human rights law covers employers with 5+ employees, with one year to file.',
    [
      ['Idaho Human Rights Act', 'Covers employers with 5+ employees; disability is a protected class.'],
      ['1 Year', 'File with the Idaho Human Rights Commission within one year. The federal EEOC deadline is shorter.'],
      NO_STATE_LEAVE,
    ],
    'Lower threshold than the ADA and a one-year filing window.',
    [['Idaho Human Rights Commission', 'https://humanrights.idaho.gov']]),

  law('Illinois', 'IL', 'moderate', 'full',
    'Covers employers with even one employee, with two years to file and up to 40 hours of paid leave a year.',
    [
      ['IHRA', 'The Illinois Human Rights Act covers employers with 1 or more employees.'],
      ['2 Years', 'File with the Illinois Department of Human Rights within two years. The federal EEOC deadline is shorter.'],
      ['Paid Leave for All Workers', 'You earn 1 hour of paid leave for every 40 hours worked, up to 40 hours a year, for any reason. Some workers, and places with their own local law, are treated differently.'],
      ['No Disability Pay', 'No state disability insurance or paid medical leave for longer absences.'],
    ],
    'Covers small employers and gives more time to file, but has no long-term paid leave.',
    [['IL Department of Human Rights', 'https://dhr.illinois.gov/']]),

  law('Indiana', 'IN', 'moderate', 'standard',
    'The general civil rights law starts at 6 employees; the disability employment chapter starts at 15.',
    [
      ['Two Thresholds', 'The general Civil Rights Law covers employers with 6+ employees. The separate disability employment chapter, which includes accommodation rules, covers 15+. Ask the commission which applies to you.'],
      ['180 Days', 'File with the Indiana Civil Rights Commission within 180 days.'],
      NO_STATE_LEAVE,
    ],
    'Some protection at smaller employers, but no state leave or disability pay.',
    [['Indiana Civil Rights Commission', 'https://www.in.gov/icrc/file-a-discrimination-complaint/']]),

  law('Iowa', 'IA', 'moderate', 'standard',
    'State civil rights law covers employers with 4+ employees, with 300 days to file.',
    [
      ['Iowa Civil Rights Act', "Covers employers with 4+ employees, not counting members of the employer's family."],
      ['300 Days', 'File with the Iowa Office of Civil Rights within 300 days.'],
      NO_STATE_LEAVE,
    ],
    'Lower threshold than the ADA, but no state leave or disability benefits.',
    [['Iowa Office of Civil Rights', 'https://icrc.iowa.gov']]),

  law('Kansas', 'KS', 'moderate', 'standard',
    'State law covers employers with 4+ employees, with six months to file.',
    [
      ['KAAD', 'The Kansas Act Against Discrimination covers employers with 4+ employees.'],
      ['6 Months', 'File with the Kansas Human Rights Commission within six months of the last discriminatory act.'],
      NO_STATE_LEAVE,
    ],
    'Lower threshold than the ADA, but a short filing window and no state leave.',
    [['Kansas Human Rights Commission', 'http://www.khrc.net/complaint.html']]),

  law('Kentucky', 'KY', 'basic', 'standard',
    'For disability claims, state law starts at 15 employees, the same as the ADA.',
    [
      ['KCRA', 'The Kentucky Civil Rights Act covers most claims at employers with 8+ employees, but disability claims need 15+.'],
      ['180 Days', 'File with the Kentucky Commission on Human Rights within 180 days.'],
      ['Optional Paid Leave Insurance', 'Insurers may sell paid family leave insurance in Kentucky, but employers do not have to offer it.'],
    ],
    'Same threshold as the ADA for disability, and no required paid leave.',
    [['KY Commission on Human Rights', 'https://kchr.ky.gov/Pages/File-a-Complaint.aspx']]),

  law('Louisiana', 'LA', 'basic', 'standard',
    'State law covers employers with 20+ employees, so the federal ADA often reaches further.',
    [
      ['State Employment Law', 'The Louisiana Employment Discrimination Law covers employers with 20+ employees. At 15 to 19 employees, rely on the ADA.'],
      ['1 Year for Court', 'State court claims have a one-year limit, which can pause for up to six months during an agency investigation. Agency deadlines are shorter, so contact the commission or EEOC within 180 days.'],
      NO_STATE_LEAVE,
    ],
    'Higher employer threshold than federal law, and no state leave.',
    [['Louisiana Commission on Human Rights', 'https://gov.louisiana.gov/page/lchr']]),

  law('Maine', 'ME', 'strong', 'standard',
    'Covers employers of every size, and paid family and medical leave began in May 2026.',
    [
      ['MHRA', 'The Maine Human Rights Act covers employers with any number of employees.'],
      ['300 Days', 'File with the Maine Human Rights Commission within 300 days.'],
      ['Maine Paid Leave', 'Up to 12 weeks of paid leave a year, including medical leave. Your job is protected after 120 consecutive days with your employer.'],
      ['Earned Paid Leave', 'Employers with more than 10 employees must let you earn up to 40 hours of paid leave a year for any reason.'],
    ],
    'Covers small employers and pays for medical leave.',
    [
      ['Maine Human Rights Commission', 'https://www.maine.gov/mhrc/file'],
      ['Maine Paid Leave', 'https://www.maine.gov/paidleave/'],
    ]),

  law('Maryland', 'MD', 'moderate', 'standard',
    'State law starts at 15 employees, with sick leave now and paid medical leave from January 2028.',
    [
      ['State Discrimination Law', 'Covers employers with 15+ employees for most claims. Harassment claims can reach smaller employers.'],
      ['300 Days', 'File with the Maryland Commission on Civil Rights within 300 days, or within two years for harassment.'],
      ['Sick and Safe Leave', 'Earned sick leave is paid at employers with 15+ employees and can be unpaid at smaller ones.'],
      ['FAMLI: Not Yet Available', 'From January 2028, eligible workers can take up to 12 weeks of paid, job-protected leave a year.'],
    ],
    'State sick leave now, with paid medical leave coming in January 2028.',
    [
      ['MD Commission on Civil Rights', 'https://mccr.maryland.gov'],
      ['Maryland FAMLI', 'https://paidleave.maryland.gov'],
    ]),

  law('Massachusetts', 'MA', 'strong', 'full',
    'Coverage from 6 employees and up to 20 weeks of paid, job-protected medical leave.',
    [
      ['Chapter 151B', 'Covers employers with 6+ employees and bans disability discrimination.'],
      ['300 Days', 'File with the Massachusetts Commission Against Discrimination within 300 days of the last discriminatory act.'],
      ['PFML', 'Up to 20 weeks of paid medical leave for your own serious health condition, and up to 26 weeks of medical and family leave combined in a year.'],
      ['Earned Sick Time', 'Earned sick time is paid at employers with 11+ employees and can be unpaid at smaller ones.'],
    ],
    'Lower threshold than the ADA and one of the longer paid medical leave programs.',
    [
      ['MA Commission Against Discrimination', 'https://www.mass.gov/orgs/massachusetts-commission-against-discrimination'],
      ['MA PFML', 'https://www.mass.gov/pfml'],
    ]),

  law('Michigan', 'MI', 'moderate', 'full',
    'Covers employers with even one employee, but you must ask for accommodation in writing within 182 days.',
    [
      ['PWDCRA', 'The Persons with Disabilities Civil Rights Act covers employers with 1 or more employees.'],
      ['182-Day Written Notice', 'To protect a state accommodation claim, tell your employer in writing within 182 days of when you knew, or should have known, you needed the accommodation.'],
      ['180 Days', 'File with the Michigan Department of Civil Rights within 180 days of the discrimination.'],
      ['Earned Sick Time', 'Up to 72 hours of paid sick time a year, or 40 hours at small businesses with 10 or fewer employees.'],
      ['No Longer Paid Leave', 'No state paid medical leave or disability insurance for longer absences.'],
    ],
    'Covers small employers, with a written-notice rule that federal law does not have.',
    [['MI Department of Civil Rights', 'https://www.michigan.gov/mdcr']]),

  law('Minnesota', 'MN', 'strong', 'standard',
    'Discrimination law covers every employer, and paid family and medical leave began in January 2026.',
    [
      ['MHRA', 'Covers employers with 1 or more employees. The duty to provide reasonable accommodation starts at 15.'],
      ['1 Year', 'File with the Department of Human Rights within one year.'],
      ['File Separately With EEOC', 'Since October 1, 2025, a state filing does not protect your federal rights. File your own charge with the EEOC by its earlier deadline.'],
      ['Minnesota Paid Leave', 'Up to 12 weeks of medical leave and 12 weeks of family leave, with a 20-week combined limit a year. It pays up to 90% of wages.'],
      ['Earned Sick and Safe Time', 'Employees also earn paid sick time for their own illness.'],
    ],
    'Broader discrimination coverage and paid medical leave, but separate state and federal filings.',
    [
      ['MN Department of Human Rights', 'https://mn.gov/mdhr'],
      ['Minnesota Paid Leave', 'https://pl.mn.gov'],
    ]),

  law('Mississippi', 'MS', 'basic', 'standard',
    'No general state disability discrimination law for private employers, so federal rules apply.',
    [
      ['No State Agency', 'Mississippi has no state agency handling private-sector disability discrimination claims.'],
      EEOC_180,
      NO_STATE_LEAVE,
    ],
    'Nothing beyond federal law for most private employees.'),

  law('Missouri', 'MO', 'moderate', 'standard',
    'State human rights law covers employers with 6+ employees; the paid sick leave law was repealed.',
    [
      ['MHRA', 'The Missouri Human Rights Act covers employers with 6+ employees.'],
      ['180 Days', 'File with the Missouri Commission on Human Rights within 180 days.'],
      ['No Required Sick Leave', 'The voter-approved paid sick leave law was repealed on August 28, 2025, so employers no longer have to provide it.'],
    ],
    'Lower threshold than the ADA, but no required paid sick or medical leave.',
    [['MO Commission on Human Rights', 'https://labor.mo.gov/mohumanrights']]),

  law('Montana', 'MT', 'moderate', 'standard',
    'Covers employers of every size, with 180 days to file.',
    [
      ['Montana Human Rights Act', 'Covers employers with 1 or more employees and bans disability discrimination.'],
      ['180 Days', 'File with the Montana Human Rights Bureau within 180 days.'],
      NO_STATE_LEAVE,
    ],
    'Covers small employers, but adds no leave benefits.',
    [['Montana Human Rights Bureau', 'https://erd.dli.mt.gov/human-rights/filing-a-complaint/']]),

  law('Nebraska', 'NE', 'moderate', 'standard',
    'State law starts at 15 employees like the ADA, plus paid sick time at employers with 11+.',
    [
      ['FEPA', 'The Nebraska Fair Employment Practice Act covers employers with 15+ employees.'],
      ['300 Days', 'File with the Nebraska Equal Opportunity Commission within 300 days.'],
      ['Paid Sick Time', 'Since October 1, 2025, eligible employees at employers with 11+ employees earn paid sick time for their own or family health needs.'],
      ['No Longer Paid Leave', 'No state paid medical leave or disability insurance for longer absences.'],
    ],
    'Same threshold as federal law, plus paid sick time.',
    [['Nebraska Equal Opportunity Commission', 'https://neoc.nebraska.gov/complaint-process']]),

  law('Nevada', 'NV', 'moderate', 'standard',
    'State law starts at 15 employees like the ADA, with about 40 hours of paid leave a year at larger employers.',
    [
      ['NRS 613', 'Covers employers with 15+ employees.'],
      ['300 Days', 'File with the Nevada Equal Rights Commission within 300 days.'],
      ['Paid Leave', 'Private employers with 50+ employees must let you earn paid leave: about 40 hours a year for a full-time worker.'],
      ['No Longer Paid Leave', 'A bill to require paid family leave at private employers was vetoed in June 2025.'],
    ],
    'Same threshold as federal law, plus some paid leave at larger employers.',
    [['Nevada Equal Rights Commission', 'https://detr.nv.gov/Page/Nevada_Equal_Rights_Commission_(NERC)']]),

  law('New Hampshire', 'NH', 'moderate', 'standard',
    'State law covers employers with 6+ employees, and paid leave insurance is voluntary.',
    [
      ['Law Against Discrimination', 'Covers employers with 6+ employees.'],
      ['180 Days', 'File with the New Hampshire Commission for Human Rights within 180 days.'],
      ['Voluntary Paid Leave', 'A voluntary insurance plan replaces 60% of wages, up to a cap. You are covered only if your employer or you signed up.'],
    ],
    'Lower threshold than the ADA; paid leave is optional.',
    [
      ['NH Commission for Human Rights', 'https://www.humanrights.nh.gov'],
      ['NH Paid Leave', 'https://www.paidfamilymedicalleave.nh.gov/'],
    ]),

  law('New Jersey', 'NJ', 'strong', 'full',
    'Discrimination law covers employers of every size, with up to 26 weeks of temporary disability pay.',
    [
      ['LAD', 'The Law Against Discrimination has no minimum employer size.'],
      ['180 Days or 2 Years', 'File with the Division on Civil Rights within 180 days, or sue in Superior Court within two years.'],
      ['TDI', 'Temporary Disability Insurance pays part of your wages for up to 26 weeks for your own illness.'],
      ['Family Leave Act', 'Since July 17, 2026, covers employers with 15+ employees, down from 30. It protects leave to care for family, not leave for your own illness.'],
    ],
    'Covers small employers and pays disability benefits.',
    [
      ['NJ Division on Civil Rights', 'https://www.njoag.gov/about/divisions-and-offices/division-on-civil-rights-home/'],
      ['NJ Leave Benefits and Job Protection', 'https://www.nj.gov/labor/myleavebenefits/worker/job-protection-information/more-protections.shtml'],
    ]),

  law('New Mexico', 'NM', 'moderate', 'standard',
    'State law covers employers with 4+ employees, plus paid sick leave at all private employers.',
    [
      ['NMHRA', 'The New Mexico Human Rights Act covers employers with 4+ employees.'],
      ['300 Days', 'File with the Human Rights Bureau within 300 days.'],
      ['Healthy Workplaces Act', 'Private employers of every size must provide earned sick leave, up to 64 hours a year.'],
      ['No Longer Paid Leave', 'No state paid medical leave or disability insurance for longer absences.'],
    ],
    'Lower threshold than the ADA, plus paid sick leave.',
    [['NM Human Rights Bureau', 'https://www.dws.nm.gov/Filing-a-Charge-of-Discrimination']]),

  law('New York', 'NY', 'strong', 'full',
    'Covers employers of every size, with three years to file and modest disability pay.',
    [
      ['NYSHRL', 'The State Human Rights Law covers every employer, regardless of size.'],
      ['3 Years', 'File with the State Division of Human Rights within three years, for discrimination on or after February 15, 2024. The federal EEOC deadline is much shorter.'],
      ['Disability Benefits', 'Pays 50% of average weekly wages, up to only $170 a week, for up to 26 weeks for your own off-the-job illness.'],
      ['Paid Family Leave', 'Covers caring for family or bonding with a child, not your own illness.'],
      ['New York City', 'Workers in the city may have added rights under the separate NYC Human Rights Law.'],
    ],
    'Covers small employers and gives more time to file, but disability pay is low.',
    [
      ['NY Division of Human Rights', 'https://dhr.ny.gov'],
      ['NY Disability Benefits', 'https://www.wcb.ny.gov/content/main/DisabilityBenefits/employee-disability-benefits.jsp'],
    ]),

  law('North Carolina', 'NC', 'basic', 'standard',
    'No state agency for private-sector disability claims, so most people file with the EEOC.',
    [
      ['State Policy Only', 'State law declares a policy against employment discrimination but sets up no agency to handle private-sector claims.'],
      EEOC_300,
      NO_STATE_LEAVE,
    ],
    'Little practical protection beyond federal law for private employees.'),

  law('North Dakota', 'ND', 'moderate', 'standard',
    'State human rights law covers employers with even one employee, with 300 days to file.',
    [
      ['ND Human Rights Act', 'Covers employers with 1 or more employees for more than one quarter of the year.'],
      ['300 Days', 'File with the Department of Labor and Human Rights within 300 days of the last date of harm.'],
      NO_STATE_LEAVE,
    ],
    'Covers small employers the ADA does not reach, but adds no leave.',
    [['ND Labor and Human Rights', 'https://www.nd.gov/labor/human-rights/employment-discrimination']]),

  law('Ohio', 'OH', 'moderate', 'standard',
    'State civil rights law covers employers with 4+ employees, with two years to file.',
    [
      ['ORC 4112', 'Covers employers with 4+ employees.'],
      ['2 Years', 'File an employment charge with the Ohio Civil Rights Commission within two years. The federal EEOC deadline is shorter.'],
      NO_STATE_LEAVE,
    ],
    'Lower threshold and more time to file, but no state leave benefits.',
    [['Ohio Civil Rights Commission', 'https://civ.ohio.gov']]),

  law('Oklahoma', 'OK', 'moderate', 'standard',
    'State law can cover employers smaller than the ADA does, with 180 days to file.',
    [
      ['OADA', 'The Oklahoma Anti-Discrimination Act reaches employers with 1 or more employees. Confirm coverage with the state office.'],
      ['180 Days', "File with the Attorney General's Office of Civil Rights Enforcement or the EEOC within 180 days."],
      NO_STATE_LEAVE,
    ],
    'Covers small employers, but adds no leave benefits.',
    [['OK Civil Rights Enforcement', 'https://oklahoma.gov/oag/about/divisions/civil-rights-enforcement/faqs.html']]),

  law('Oregon', 'OR', 'strong', 'full',
    'Disability law starts at 6 employees, with five years to file and paid medical leave.',
    [
      ['ORS 659A', 'Disability discrimination and accommodation rules cover employers with 6+ employees.'],
      ['5 Years', 'File a disability employment complaint with BOLI within five years. The federal EEOC deadline is much shorter.'],
      ['Paid Leave Oregon', 'Up to 12 weeks of paid leave a year, including for your own serious health condition, with up to 2 more for pregnancy-related needs.'],
      ['OFLA', 'Covers employers with 25+ employees for sick child, bereavement and pregnancy disability leave. It no longer covers most leave for your own illness.'],
    ],
    'Lower threshold than the ADA, a long filing window, and paid medical leave.',
    [
      ['OR Bureau of Labor and Industries', 'https://www.oregon.gov/boli/civil-rights'],
      ['Paid Leave Oregon', 'https://paidleave.oregon.gov'],
    ]),

  law('Pennsylvania', 'PA', 'moderate', 'full',
    'State law covers employers with 4+ employees, but there is no statewide paid leave.',
    [
      ['PHRA', 'The Pennsylvania Human Relations Act covers employers with 4+ employees and bans disability discrimination.'],
      ['180 Days', 'File with the Pennsylvania Human Relations Commission within 180 days.'],
      ['Local Sick Leave', 'Philadelphia, Pittsburgh and Allegheny County have their own paid sick leave laws, with rules that depend on employer size.'],
      NO_STATE_LEAVE,
    ],
    'Lower threshold than the ADA, but paid sick leave only in some places.',
    [['PA Human Relations Commission', 'https://www.pa.gov/services/phrc/file-an-employment-discrimination-complaint']]),

  law('Rhode Island', 'RI', 'strong', 'standard',
    'Discrimination law starts at 4 employees, with state disability pay and caregiver leave.',
    [
      ['FEPA', 'The Fair Employment Practices Act covers employers with 4+ employees.'],
      ['1 Year', 'File with the Commission for Human Rights within one year. The federal EEOC deadline is shorter.'],
      ['TDI', 'Temporary Disability Insurance pays part of your wages, usually for up to 30 weeks, for your own illness. The rate is about 60% of wages for claims starting in 2026 and about 70% from January 1, 2027, up to a cap.'],
      ['Caregiver Insurance', 'Pays up to 8 weeks to care for a seriously ill loved one or bond with a child. Those weeks reduce your TDI weeks.'],
    ],
    'Lower threshold than the ADA, and disability pay that rises in 2027.',
    [
      ['RI Commission for Human Rights', 'https://richr.ri.gov'],
      ['RI TDI and Caregiver Insurance', 'https://dlt.ri.gov/individuals/temporary-disability-caregiver-insurance'],
    ]),

  law('South Carolina', 'SC', 'basic', 'standard',
    'State law starts at 15 employees like the ADA, with 180 days to file.',
    [
      ['Human Affairs Law', 'Covers employers with 15+ employees.'],
      ['180 Days', 'File with the South Carolina Human Affairs Commission within 180 days. Between 180 and 300 days, the complaint is transferred to the EEOC.'],
      NO_STATE_LEAVE,
    ],
    'Same threshold as federal law, and no state leave.',
    [['SC Human Affairs Commission', 'https://schac.sc.gov/employment-discrimination/how-file-employment-complaints']]),

  law('South Dakota', 'SD', 'moderate', 'standard',
    'State law covers employers of every size, with 180 days to file.',
    [
      ['Human Relations Act', 'Covers anyone in the state who employs any employee.'],
      ['180 Days', 'File with the Division of Human Rights within 180 days. Between 180 and 300 days, the charge is transferred to the EEOC.'],
      NO_STATE_LEAVE,
    ],
    'Covers small employers the ADA does not reach, but adds no leave.',
    [['SD Division of Human Rights', 'https://dlr.sd.gov/human_rights']]),

  law('Tennessee', 'TN', 'moderate', 'standard',
    'State disability law covers employers with 8+ employees, with 180 days to file.',
    [
      ['Tennessee Disability Act', 'Covers employers with 8+ employees and bans disability discrimination in hiring, firing and other terms of employment.'],
      ['180 Days', "File with the Attorney General's Civil Rights Enforcement Division within 180 days. It replaced the Human Rights Commission in July 2025."],
      NO_STATE_LEAVE,
    ],
    'Lower threshold than the ADA, but no state leave benefits.',
    [['TN Civil Rights Enforcement Division', 'https://www.tn.gov/attorneygeneral/cred.html']]),

  law('Texas', 'TX', 'basic', 'full',
    'State law starts at 15 employees like the ADA, with a strict 180-day deadline.',
    [
      ['Chapter 21', 'The Texas Labor Code covers employers with 15+ employees for disability discrimination.'],
      ['180 Days', 'File with the Texas Workforce Commission Civil Rights Division within 180 days.'],
      NO_STATE_LEAVE,
    ],
    'Same threshold as federal law, a short state deadline, and no added leave.',
    [['TWC Civil Rights', 'https://www.twc.texas.gov/programs/civil-rights/employment-discrimination']]),

  law('Utah', 'UT', 'basic', 'standard',
    'State law starts at 15 employees like the ADA, with 180 days to file.',
    [
      ['Utah Antidiscrimination Act', 'Covers employers with 15+ employees.'],
      ['180 Days', 'File with the Antidiscrimination and Labor Division within 180 days.'],
      NO_STATE_LEAVE,
    ],
    'Same threshold as federal law, and no state leave.',
    [['Utah Antidiscrimination and Labor', 'https://laborcommission.utah.gov/divisions/utah-antidiscrimination-and-labor-uald/employment-discrimination/']]),

  law('Vermont', 'VT', 'strong', 'standard',
    'Covers employers of every size, with unpaid job-protected leave at employers with 15+ employees.',
    [
      ['FEPA', 'The Fair Employment Practices Act covers employers with 1 or more employees.'],
      ['300 Days', "Private employees file with the Attorney General's Civil Rights Unit, generally within 300 days. State employees file with the Human Rights Commission."],
      ['Family and Medical Leave', 'Up to 12 weeks of unpaid leave a year for your own serious health condition, at employers with 15+ employees who average 30 or more hours a week.'],
      ['Earned Sick Time', 'Employees earn 1 hour of paid sick time for every 52 hours worked, with some exceptions.'],
    ],
    'Covers small employers for both discrimination and medical leave.',
    [['VT Attorney General Civil Rights Unit', 'https://ago.vermont.gov/attorney-generals-office-divisions-and-units/civil-rights']]),

  law('Virginia', 'VA', 'moderate', 'standard',
    'Since July 2026, covers smaller employers with two years to file. Paid medical leave starts in December 2028.',
    [
      ['VHRA', 'Since July 1, 2026, covers employers with 5+ employees, down from 15. The disability accommodation section applies at more than 5.'],
      ['2 Years', "File with the Attorney General's Office of Civil Rights within two years. This was 300 days before July 1, 2026, and the federal EEOC deadline is shorter."],
      ['Paid Leave: Not Yet Available', 'From December 1, 2028, a new state program will pay up to 12 weeks a year at 80% of average weekly wages, up to a cap.'],
    ],
    'Lower threshold and more time to file, with paid medical leave on the way.',
    [['Virginia Office of Civil Rights', 'https://www.oag.state.va.us/citizen-resources/civil-rights']]),

  law('Washington', 'WA', 'strong', 'full',
    'Discrimination law starts at 8 employees, with paid medical leave but only six months to file.',
    [
      ['WLAD', 'The Washington Law Against Discrimination covers employers with 8+ employees.'],
      ['6 Months', 'File with the State Human Rights Commission within six months.'],
      ['Paid Leave', 'Up to 12 weeks for your own serious health condition, 16 weeks when combined with family leave, or 18 with pregnancy or birth complications.'],
      ['Job Protection', 'State paid leave protects your job after 180 days at employers with 25+ employees in 2026, 15+ in 2027, and 8+ from 2028.'],
    ],
    'Lower threshold and paid medical leave, but a short state filing window.',
    [
      ['WA Human Rights Commission', 'https://www.hum.wa.gov/employment'],
      ['WA Paid Leave', 'https://paidleave.wa.gov'],
    ]),

  law('West Virginia', 'WV', 'moderate', 'standard',
    'State human rights law covers employers with 12+ employees, with 365 days to file.',
    [
      ['WVHRA', 'The West Virginia Human Rights Act covers employers with 12+ employees.'],
      ['365 Days', 'File with the West Virginia Human Rights Commission within 365 days. The federal EEOC deadline is shorter.'],
      NO_STATE_LEAVE,
    ],
    'Slightly lower threshold than the ADA and more time to file.',
    [['WV Human Rights Commission', 'https://oig.wv.gov/HRC']]),

  law('Wisconsin', 'WI', 'strong', 'standard',
    'Covers employers with even one employee, with 300 days to file.',
    [
      ['WFEA', 'The Wisconsin Fair Employment Act covers employers with 1 or more employees and requires accommodation.'],
      ['300 Days', 'File with the Equal Rights Division within 300 days of the action or learning about it.'],
      ['Wisconsin FMLA', 'Up to 2 weeks of leave a year for your own serious health condition at employers with 50+ employees. Federal FMLA gives up to 12.'],
    ],
    'Covers small employers, with a short state medical leave.',
    [['Wisconsin Equal Rights Division', 'https://dwd.wisconsin.gov/er/civil-rights/discrimination-employment']]),

  law('Wyoming', 'WY', 'moderate', 'standard',
    'State fair employment law covers employers with 2+ employees, with six months to file.',
    [
      ['Fair Employment Practices Act', 'Covers employers with 2+ employees.'],
      ['6 Months', 'File with the Wyoming Fair Employment Program within six months.'],
      NO_STATE_LEAVE,
    ],
    'Covers most small employers, but with a short filing window.',
    [['Wyoming Fair Employment Program', 'https://dws.wyo.gov/dws-division/labor-standards/workers-and-job-seekers/']]),

  law('Washington, DC', 'DC', 'strongest', 'full',
    'Covers small employers, with up to 16 weeks of job-protected medical leave and 12 weeks of paid medical leave.',
    [
      ['DCHRA', 'The DC Human Rights Act covers employers with 1 or more employees and bans disability discrimination.'],
      ['1 Year', 'File with the DC Office of Human Rights within one year of the discrimination or discovering it. DC government employees must first see an EEO counselor.'],
      ['DC FMLA', 'Up to 16 weeks of unpaid medical leave plus 16 weeks of unpaid family leave in 24 months, at employers with 20+ employees.'],
      ['DC Paid Family Leave', 'Up to 12 weeks of paid medical leave a year. It replaces 90% of lower wages and 50% of wages above that level, up to a cap.'],
    ],
    'Covers small employers, with longer job-protected leave than FMLA and paid medical leave.',
    [
      ['DC Office of Human Rights', 'https://ohr.dc.gov/service/file-discrimination-complaint'],
      ['DC Paid Family Leave', 'https://dcpaidfamilyleave.dc.gov'],
    ]),
];

export const DETAILED_STATE_COUNT = stateLaws.filter((s) => s.detail === 'full').length;
export const BASELINE_STATE_COUNT = stateLaws.length - DETAILED_STATE_COUNT;