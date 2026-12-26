// Turns a saved meeting prep into a calendar event spec for
// AddToCalendarButtons. Meetings are date-only, so they save as all-day events.
export function buildMeetingEvent(meeting, typeLabel) {
  if (!meeting?.meeting_date) return null;

  const details = [
    meeting.attendees ? `With: ${meeting.attendees}` : '',
    meeting.goals ? `Goal: ${meeting.goals}` : '',
    meeting.talking_points?.length ? `Talking points:\n- ${meeting.talking_points.join('\n- ')}` : '',
    meeting.documents_to_bring?.length ? `Bring:\n- ${meeting.documents_to_bring.join('\n- ')}` : '',
    'Planned with Back to Life, Back to Work Navigator.',
  ].filter(Boolean).join('\n\n');

  return {
    title: `${typeLabel || 'Workplace meeting'} — ${meeting.title}`,
    date: meeting.meeting_date,
    details,
    uid: `meeting-prep-${meeting.id || meeting.meeting_date}`,
    fileName: `meeting-prep-${meeting.meeting_date}.ics`,
  };
}