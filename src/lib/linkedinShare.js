export const APP_SHARE_URL = 'https://return-to-work-navigator.org';

const STAGE_PHRASES = {
  planning: 'planning my return to work',
  first_week: 'navigating my first week back at work',
  ongoing: 'building a sustainable rhythm back at work',
  completed: 'celebrating my return to work',
};

/**
 * Validates and normalizes an optional LinkedIn profile URL.
 * Returns empty string for blank input, null if invalid.
 */
export function normalizeLinkedInUrl(raw) {
  const trimmed = (raw || '').trim();
  if (!trimmed) return '';
  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(withProtocol);
    const host = parsed.hostname.toLowerCase();
    const isLinkedIn = host === 'linkedin.com' || host.endsWith('.linkedin.com');
    const isSafeProtocol = parsed.protocol === 'https:' || parsed.protocol === 'http:';
    if (!isLinkedIn || !isSafeProtocol) return null;
    if (!parsed.pathname || parsed.pathname === '/') return null;
    return `https://${host}${parsed.pathname.replace(/\/+$/, '')}`;
  } catch {
    return null;
  }
}

export function buildLinkedInComposerUrl(text) {
  return `https://www.linkedin.com/feed/?shareActive=true&text=${encodeURIComponent(text || '')}`;
}

export function getLinkedInTemplates(progress) {
  const stagePhrase = STAGE_PHRASES[progress?.journey_stage] || 'navigating my return to work';
  const doneCount = progress?.completed_checklist_items?.length || 0;
  const stepNote = doneCount > 0
    ? ` I've checked off ${doneCount} preparation step${doneCount === 1 ? '' : 's'} so far.`
    : '';

  return [
    {
      id: 'milestone',
      label: 'Share a milestone',
      text: `Taking things one step at a time as I focus on ${stagePhrase}.${stepNote} Grateful for practical tools, flexible workplaces, and everyone supporting thoughtful returns to work.\n\n#ReturnToWork #WorkplaceWellness #CareerJourney`,
    },
    {
      id: 'connect',
      label: 'Connect with peers',
      text: `I'm currently ${stagePhrase} after a health leave and would love to connect with peers, mentors, or HR leaders who care about supportive, sustainable workplace transitions. Feel free to reach out or connect!\n\n#ReturnToWork #PeerSupport #InclusiveWorkplaces`,
    },
    {
      id: 'resource',
      label: 'Recommend Navigator',
      text: `Returning to work after cancer treatment comes with a lot of questions about pacing, conversations, and accommodations. I've been using Return to Work Navigator—a free, private toolkit built for survivors and managers—and wanted to share it for anyone who might find it helpful.\n\n#ReturnToWork #CancerSurvivorship #WorkplaceSupport`,
    },
    {
      id: 'custom',
      label: 'Write my own',
      text: '',
    },
  ];
}