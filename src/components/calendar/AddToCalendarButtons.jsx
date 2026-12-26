import React from 'react';
import { Button } from '@/components/ui/button';
import { CalendarPlus, Download } from 'lucide-react';
import { buildCalendarUrl, downloadIcsFile } from '@/lib/calendarLinks';

/**
 * Saves any dated item to the user's own calendar.
 * Google Calendar opens a pre-filled event; the .ics file covers Outlook,
 * Apple Calendar, and anything else. Nothing is written to a shared calendar,
 * so no sign-in or account connection is needed.
 */
export default function AddToCalendarButtons({ event, size = 'sm', compact = false, className = '' }) {
  const url = buildCalendarUrl(event);
  if (!url) return null;

  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      <Button variant="outline" size={compact ? 'icon' : size} asChild className={compact ? '' : 'font-bold'}>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={compact ? 'Save to Google Calendar' : undefined}
          title="Save to Google Calendar"
        >
          <CalendarPlus className="h-4 w-4" aria-hidden="true" />
          {!compact && <span>Google Calendar</span>}
        </a>
      </Button>
      <Button
        variant="outline"
        size={compact ? 'icon' : size}
        onClick={() => downloadIcsFile(event)}
        aria-label={compact ? 'Download calendar file (.ics)' : undefined}
        title="Download calendar file (.ics)"
        className={compact ? '' : 'font-bold'}
      >
        <Download className="h-4 w-4" aria-hidden="true" />
        {!compact && <span>.ics file</span>}
      </Button>
    </div>
  );
}