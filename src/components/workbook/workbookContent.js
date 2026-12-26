// Wording for the printable Return-to-Work Workbook.
// Kept apart from the PDF drawing code so the copy can be edited on its own.

export const COVER_INTRO = [
  'Going back to work after cancer treatment is not one decision. It is a series of small ones: what to say, when to say it, what you need, and what can wait.',
  'This workbook puts the Navigator checklist and the return-to-work guide on paper, so you can fill it in by hand, keep it, and bring it with you.',
];

export const HOW_TO_USE = [
  'Start with one item that feels possible today. You do not need to do everything at once.',
  'Skip anything that does not apply to you, and come back to it if it does later.',
  'Bring a page with you to appointments, HR meetings, or conversations with your manager.',
  'This is your private record. Keep it somewhere you feel safe keeping it.',
];

export const PRIVACY_NOTE =
  'This workbook is yours. Navigator does not see what you write on it, and nothing you write here is stored in the app.';

// The guide half of the workbook: the four return-to-work phases and the
// prompts that go with each.
export const GUIDE_PHASES = [
  {
    title: 'Planning, before you return',
    description:
      'Gather the paperwork, decide what you need, and work out who at work needs to know.',
    prompts: [
      'Ask your healthcare team what you can and cannot do at work, and get it in writing.',
      'Write down the accommodations you think you need before you talk to anyone.',
      'Review your rights under the ADA, FMLA, and your state law.',
      'Decide who at work needs to know, and what you will actually say.',
      'Set a realistic return date, and tell the people who need it.',
    ],
  },
  {
    title: 'Your first week back',
    description:
      'Ease in. The first week is for finding your footing, not for proving anything.',
    prompts: [
      'Agree with your supervisor on what the first two weeks look like.',
      'Set up your workspace before the work starts piling up.',
      'Take breaks before you feel you need them, not after.',
      'Note how each day went, so you can adjust from evidence instead of guesswork.',
      'Ask for one change if something is not working.',
    ],
  },
  {
    title: 'Ongoing adjustment',
    description:
      'Settle into a routine that holds, and keep asking for what you need as your needs change.',
    prompts: [
      'Keep a short, regular check-in with your supervisor about what is working.',
      'Ask for changes to your accommodations when your needs change.',
      'Watch for the signs of pushing past your limits, and say so early.',
      'Protect the rest, movement, and food routines that got you here.',
      'Review your workload and responsibilities, not just your hours.',
    ],
  },
  {
    title: 'Thriving again',
    description:
      'Notice what is working, and decide what you want next from your work.',
    prompts: [
      'Keep the routines that helped, even once things feel normal.',
      'Revisit your goals, and change them if they no longer fit.',
      'Consider skill development or training you set aside.',
      'Share what you learned with someone else who is returning.',
    ],
  },
];