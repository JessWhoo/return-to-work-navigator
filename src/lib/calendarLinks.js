// Shared calendar links for any dated item in the app.
// Google Calendar uses /calendar/r/eventedit so pre-filled parameters survive
// sign-in instead of landing on the generic Workspace marketing page. The .ics
// file works for Outlook, Apple Calendar, and anything else.
//
// An event is:
//   { title, date: 'YYYY-MM-DD', time?: '11:00 AM' | '09:30', durationMinutes?,
//     details?, location?, timezone?, uid?, fileName? }
// Without a time the event is saved as an all-day entry.

const pad = (n) => String(n).padStart(2, '0');

function parseTime(value) {
  const m = String(value || '').match(/^(\d{1,2}):(\d{2})\s*(AM|PM)?$/i);
  if (!m) return null;
  let hours = parseInt(m[1], 10);
  const minutes = parseInt(m[2], 10);
  const period = (m[3] || '').toUpperCase();
  if (period === 'PM' && hours !== 12) hours += 12;
  if (period === 'AM' && hours === 12) hours = 0;
  return { hours, minutes };
}

function browserTimezone() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
  } catch {
    return 'UTC';
  }
}

// All-day events need an exclusive end date, so it is the day after.
function nextDateStamp(datePart) {
  const next = new Date(Date.UTC(
    Number(datePart.slice(0, 4)),
    Number(datePart.slice(4, 6)) - 1,
    Number(datePart.slice(6, 8)) + 1
  ));
  return `${next.getUTCFullYear()}${pad(next.getUTCMonth() + 1)}${pad(next.getUTCDate())}`;
}

export function buildStamps(event) {
  if (!event?.date) return null;
  const datePart = String(event.date).replace(/-/g, '');
  const time = parseTime(event.time);
  if (!time) return { allDay: true, start: datePart, end: nextDateStamp(datePart) };

  const duration = Number(event.durationMinutes) || 60;
  const endTotal = time.hours * 60 + time.minutes + duration;
  return {
    allDay: false,
    start: `${datePart}T${pad(time.hours)}${pad(time.minutes)}00`,
    end: `${datePart}T${pad(Math.floor(endTotal / 60) % 24)}${pad(endTotal % 60)}00`,
  };
}

export function buildCalendarUrl(event) {
  const stamps = buildStamps(event);
  if (!stamps) return null;

  const params = new URLSearchParams({
    text: event.title || 'Event',
    dates: `${stamps.start}/${stamps.end}`,
  });
  if (event.details) params.set('details', event.details);
  if (event.location) params.set('location', event.location);
  if (!stamps.allDay) params.set('ctz', event.timezone || browserTimezone());

  return `https://calendar.google.com/calendar/r/eventedit?${params.toString()}`;
}

const escapeIcs = (text) =>
  String(text).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');

export function buildIcsFile(event) {
  const stamps = buildStamps(event);
  if (!stamps) return null;

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Navigator//Calendar event//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${event.uid || stamps.start}@navigator`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z`,
    // Floating local time: the time the user picked, in their own calendar.
    stamps.allDay ? `DTSTART;VALUE=DATE:${stamps.start}` : `DTSTART:${stamps.start}`,
    stamps.allDay ? `DTEND;VALUE=DATE:${stamps.end}` : `DTEND:${stamps.end}`,
    `SUMMARY:${escapeIcs(event.title || 'Event')}`,
  ];
  if (event.details) lines.push(`DESCRIPTION:${escapeIcs(event.details)}`);
  if (event.location) lines.push(`LOCATION:${escapeIcs(event.location)}`);
  lines.push('END:VEVENT', 'END:VCALENDAR');

  return {
    fileName: event.fileName || `event-${String(event.date).replace(/-/g, '')}.ics`,
    content: lines.join('\r\n'),
  };
}

export function downloadIcsFile(event) {
  const file = buildIcsFile(event);
  if (!file) return false;
  const url = URL.createObjectURL(new Blob([file.content], { type: 'text/calendar;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = file.fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return true;
}