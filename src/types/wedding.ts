export type AttendanceStatus = 'hadir' | 'tidak_hadir' | 'ragu';

export interface RsvpEntry {
  id: string;
  name: string;
  attendance: AttendanceStatus;
  guestCount: number;
  message: string;
  createdAt: string;
}

export interface RsvpStats {
  totalWishes: number;
  attendingCount: number;
  attendingGuests: number;
  unableCount: number;
  maybeCount: number;
}

export interface WeddingEventInfo {
  id: string;
  indexLabel: string;
  title: string;
  dayDate: string;
  venueName: string;
  address: string;
  mapsUrl: string;
  notes: string;
}
