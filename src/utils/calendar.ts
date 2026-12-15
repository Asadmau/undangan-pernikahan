export function downloadWeddingCalendarIcs(): void {
  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Undangan Maulana & Tri Wahyuni//ID',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:maulana-tri-akad-20261229@kediri',
    'DTSTAMP:20261215T000000Z',
    'DTSTART;VALUE=DATE:20261229',
    'DTEND;VALUE=DATE:20261230',
    'SUMMARY:Pernikahan Maulana Nabhan Arrafi, S.Kom. & Tri Wahyuni',
    'DESCRIPTION:Akad Nikah di Musholla Baiturrohman (Dsn. Pleringan, Ds. Krenceng, Kec. Kepung, Kab. Kediri) & Resepsi di Lesehan Sribu Asri (Jalan Brantas No. 1, Buluampal, Bendo, Kec. Pare, Kab. Kediri).',
    'LOCATION:Kabupaten Kediri, Jawa Timur',
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  const blob = new Blob([icsLines.join('\r\n')], {
    type: 'text/calendar;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Pernikahan-Maulana-dan-Tri-Wahyuni-29Des2026.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
