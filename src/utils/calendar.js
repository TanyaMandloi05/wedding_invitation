/**
 * Calendar helpers for RFC-5545 .ics download (Apple Calendar, Outlook,
 * Android) and direct Google Calendar add-event link.
 */

function escapeIcsText(value = '') {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');
}

function formatUtcStamp(date = new Date()) {
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

export function getGoogleCalendarUrl({ title, description, startDate, endDate, location = '' }) {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${startDate}/${endDate}`,
    details: description,
  });
  if (location) {
    params.set('location', location);
  }
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function getTimedEventCalendarUrl(event, venueAddress = '') {
  const dateMap = {
    haldi: ['20270301T063000Z', '20270301T093000Z'], // 12:00 PM - 3:00 PM IST
    'dj-night': ['20270301T143000Z', '20270301T180000Z'], // 8:00 PM - 11:30 PM IST
    shadi: ['20270302T053000Z', '20270302T093000Z'], // 11:00 AM - 3:00 PM IST
    reception: ['20270302T143000Z', '20270302T180000Z'], // 8:00 PM - 11:30 PM IST
  };
  const [start, end] = dateMap[event.id] || ['20270302', '20270303'];
  return getGoogleCalendarUrl({
    title: `${event.title} — Aalind & Roshni`,
    description: event.description,
    startDate: start,
    endDate: end,
    location: venueAddress,
  });
}

export function buildWeddingIcsContent({
  title,
  description,
  startDate,
  endDate,
  location = '',
}) {
  const uid = `aalind-roshni-wedding-${startDate}@wedding-invitation`;
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Aalind & Roshni//Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${formatUtcStamp()}`,
    `DTSTART;VALUE=DATE:${startDate}`,
    `DTEND;VALUE=DATE:${endDate}`,
    `SUMMARY:${escapeIcsText(title)}`,
    `DESCRIPTION:${escapeIcsText(description)}`,
    ...(location ? [`LOCATION:${escapeIcsText(location)}`] : []),
    'STATUS:CONFIRMED',
    // Reminder 1 week before
    'BEGIN:VALARM',
    'ACTION:DISPLAY',
    `DESCRIPTION:Reminder: ${escapeIcsText(title)} is in 1 week!`,
    'TRIGGER:-P7D',
    'END:VALARM',
    // Reminder 1 day before
    'BEGIN:VALARM',
    'ACTION:DISPLAY',
    `DESCRIPTION:Reminder: ${escapeIcsText(title)} is tomorrow!`,
    'TRIGGER:-P1D',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  return lines.join('\r\n');
}

export function downloadWeddingIcs(eventData) {
  const content = buildWeddingIcsContent(eventData);
  const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = eventData.filename || 'wedding-save-the-date.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
