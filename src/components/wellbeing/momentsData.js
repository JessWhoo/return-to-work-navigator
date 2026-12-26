// The wellness library is browsed by return-to-work moment rather than by
// clinical topic. Each moment names what it feels like, the topics whose
// resources answer it, and the in-app tools that act on it.
//
// Topics must match the WellnessResource entity's topic values.
export const MOMENTS = [
  {
    id: 'before-day-one',
    label: 'Before your first day back',
    description:
      'Planning a phased return, deciding what to tell your manager, and lining up the paperwork before you walk in.',
    topics: ['workplace_accommodations', 'legal_rights'],
    actions: [
      { label: 'Build your return plan', to: '/CareerHub?tab=planning' },
      { label: 'Generate an accommodation letter', to: '/AccommodationLetterGenerator' },
    ],
  },
  {
    id: 'first-week',
    label: 'Your first week back',
    description:
      'Short days, unfamiliar routines, and a body still recovering. Pace the week before it paces you.',
    topics: ['fatigue_management', 'sleep_rest'],
    actions: [
      { label: 'Track your workday energy', to: '/WellbeingHub?tab=energy' },
      { label: 'Work the checklist', to: '/Checklist' },
    ],
  },
  {
    id: 'energy',
    label: 'When the day runs out of energy',
    description:
      'Fatigue that sleep does not fix, and afternoons that collapse. Build the day around your real capacity.',
    topics: ['fatigue_management', 'nutrition_movement'],
    actions: [
      { label: 'Log today\u2019s energy', to: '/WellbeingHub?tab=energy' },
      { label: 'Chemo brain & focus guide', to: '/ChemoBrainGuide' },
    ],
  },
  {
    id: 'focus',
    label: 'When focus slips',
    description:
      'Meetings you cannot follow, words that will not come. These are changes you can work around and ask for help with.',
    topics: ['fatigue_management', 'workplace_accommodations'],
    actions: [
      { label: 'Chemo brain & focus guide', to: '/ChemoBrainGuide' },
      { label: 'Browse accommodations', to: '/Accommodations' },
    ],
  },
  {
    id: 'asking',
    label: 'Asking for what you need',
    description:
      'Saying it once, in writing, without oversharing. A clear request is easier to grant than a difficult conversation.',
    topics: ['workplace_accommodations', 'legal_rights'],
    actions: [
      { label: 'Write the request', to: '/AccommodationLetterGenerator' },
      { label: 'Prep the conversation', to: '/CommunicationToolkit?tab=meeting' },
    ],
  },
  {
    id: 'emotional',
    label: 'When it feels like too much',
    description:
      'Anxiety before a supervisor meeting, grief that arrives at your desk, or the exhaustion of holding it together.',
    topics: ['emotional_wellbeing', 'sleep_rest'],
    actions: [
      { label: 'Emotional support tools', to: '/WellbeingHub?tab=emotional' },
      { label: 'Talk it through with the Coach', to: '/Coach' },
    ],
  },
];