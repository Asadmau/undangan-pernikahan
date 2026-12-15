import { useEffect, useMemo, useState } from 'react';
import { Send, CheckCircle2, AlertCircle, MessageCircle } from 'lucide-react';
import { WEDDING_DETAILS } from '../data/weddingDetails';
import type { AttendanceStatus, RsvpEntry, RsvpStats } from '../types/wedding';

const LOCAL_STORAGE_KEY = 'maulana_tri_rsvp_static_v1';

const ATTENDANCE_LABELS: Record<AttendanceStatus, string> = {
  hadir: 'Hadir',
  tidak_hadir: 'Berhalangan',
  ragu: 'Masih Ragu',
};

function computeStats(items: RsvpEntry[]): RsvpStats {
  let attendingCount = 0;
  let attendingGuests = 0;
  let unableCount = 0;
  let maybeCount = 0;

  for (const item of items) {
    if (item.attendance === 'hadir') {
      attendingCount += 1;
      attendingGuests += Math.max(1, Math.min(5, Number(item.guestCount) || 1));
    } else if (item.attendance === 'tidak_hadir') {
      unableCount += 1;
    } else {
      maybeCount += 1;
    }
  }

  return {
    totalWishes: items.length,
    attendingCount,
    attendingGuests,
    unableCount,
    maybeCount,
  };
}

function loadInitialEntries(): RsvpEntry[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as RsvpEntry[]) : [];
  } catch {
    return [];
  }
}

function formatWishDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(new Date(iso));
  } catch {
    return '';
  }
}

interface RsvpSectionProps {
  initialGuestName: string | null;
}

export function RsvpSection({ initialGuestName }: RsvpSectionProps) {
  const [entries, setEntries] = useState<RsvpEntry[]>(() => loadInitialEntries());
  const [filter, setFilter] = useState<'all' | AttendanceStatus>('all');

  const [name, setName] = useState(initialGuestName ?? '');
  const [attendance, setAttendance] = useState<AttendanceStatus>('hadir');
  const [guestCount, setGuestCount] = useState<number>(1);
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    if (initialGuestName && !name) {
      setName(initialGuestName);
    }
  }, [initialGuestName, name]);

  const stats = useMemo(() => computeStats(entries), [entries]);

  const filteredEntries = useMemo(() => {
    if (filter === 'all') return entries;
    return entries.filter((item) => item.attendance === filter);
  }, [entries, filter]);

  const whatsappRsvpHref = useMemo(() => {
    const sender = name.trim() || 'Tamu Undangan';
    const statusText = ATTENDANCE_LABELS[attendance];
    const guestText = attendance === 'hadir' ? ` (${guestCount} orang)` : '';
    const wishText = message.trim()
      ? `\n\nUcapan & Doa:\n"${message.trim()}"`
      : '';
    const text = `Assalamu'alaikum Maulana & Tri Wahyuni,\n\nSaya *${sender}* mengonfirmasi kehadiran pernikahan pada Selasa, 29 Desember 2026:\nStatus: *${statusText}${guestText}*${wishText}`;
    return `https://wa.me/${WEDDING_DETAILS.whatsappNumber}?text=${encodeURIComponent(text)}`;
  }, [name, attendance, guestCount, message]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    const trimmedName = name.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setErrorMsg('Mohon tuliskan nama lengkap Anda (minimal 2 karakter).');
      return;
    }

    if (trimmedMessage.length < 3) {
      setErrorMsg('Mohon tuliskan ucapan atau doa restu untuk kedua mempelai.');
      return;
    }

    const newEntry: RsvpEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: trimmedName,
      attendance,
      guestCount: attendance === 'hadir' ? guestCount : 0,
      message: trimmedMessage,
      createdAt: new Date().toISOString(),
    };

    const nextEntries = [newEntry, ...entries];
    setEntries(nextEntries);
    try {
      window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(nextEntries));
    } catch {
      // Ignore storage limit errors
    }

    setMessage('');
    setSuccessMsg('Terima kasih! Ucapan dan konfirmasi Anda telah ditambahkan di halaman ini.');
  };

  return (
    <section
      id="ucapan"
      className="border-b border-[#E5DDD0] bg-[#FAF8F4] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between border-b border-[#E5DDD0] pb-8">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#7A5029]">
              Konfirmasi Kehadiran &amp; Doa
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-[#1D1B18]">
              Ucapan &amp; Doa Restu
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm">
            <div>
              <span className="font-serif text-2xl font-semibold tabular-nums text-[#1D1B18]">
                {stats.totalWishes}
              </span>
              <span className="ml-2 text-xs text-[#6B655C]">Ucapan</span>
            </div>
            <span className="h-4 w-px bg-[#DFD7CA]" aria-hidden="true" />
            <div>
              <span className="font-serif text-2xl font-semibold tabular-nums text-[#1D1B18]">
                {stats.attendingCount}
              </span>
              <span className="ml-2 text-xs text-[#6B655C]">Konfirmasi Hadir</span>
            </div>
            <span className="h-4 w-px bg-[#DFD7CA]" aria-hidden="true" />
            <div>
              <span className="font-serif text-2xl font-semibold tabular-nums text-[#8B5E34]">
                {stats.attendingGuests}
              </span>
              <span className="ml-2 text-xs text-[#6B655C]">Perkiraan Tamu</span>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Static RSVP Form + WhatsApp Confirmation */}
          <div className="lg:col-span-5">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-lg border border-[#DFD7CA] bg-[#F5F1E9]/55 p-6 sm:p-8 space-y-5"
            >
              <div>
                <h3 className="font-serif text-2xl font-medium text-[#1D1B18]">
                  Tulis Ucapan &amp; Konfirmasi
                </h3>
                <p className="mt-1 text-xs text-[#6B655C]">
                  Tuliskan doa restu Anda atau kirim konfirmasi kehadiran langsung melalui WhatsApp.
                </p>
              </div>

              <div>
                <label
                  htmlFor="rsvp-name"
                  className="block text-xs font-medium uppercase tracking-wider text-[#575148]"
                >
                  Nama Lengkap
                </label>
                <input
                  id="rsvp-name"
                  type="text"
                  maxLength={80}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contoh: Bpk. Ahmad Fauzi & Keluarga"
                  className="mt-2 w-full rounded-md border border-[#D4CBBF] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#1D1B18] placeholder:text-[#9A9286] focus:border-[#8B5E34] focus:outline-none"
                />
              </div>

              <div>
                <span className="block text-xs font-medium uppercase tracking-wider text-[#575148]">
                  Status Kehadiran
                </span>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {(['hadir', 'tidak_hadir', 'ragu'] as AttendanceStatus[]).map((status) => {
                    const active = attendance === status;
                    return (
                      <button
                        key={status}
                        type="button"
                        onClick={() => setAttendance(status)}
                        className={`rounded-md border px-3 py-2.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B5E34] ${
                          active
                            ? 'border-[#1B2430] bg-[#1B2430] text-[#FAF8F4]'
                            : 'border-[#D4CBBF] bg-[#FAF8F4] text-[#4F4A42] hover:bg-[#ECE5D9]'
                        }`}
                      >
                        {ATTENDANCE_LABELS[status]}
                      </button>
                    );
                  })}
                </div>
              </div>

              {attendance === 'hadir' ? (
                <div>
                  <label
                    htmlFor="rsvp-guests"
                    className="block text-xs font-medium uppercase tracking-wider text-[#575148]"
                  >
                    Jumlah Tamu Hadir
                  </label>
                  <select
                    id="rsvp-guests"
                    value={guestCount}
                    onChange={(e) => setGuestCount(Number(e.target.value))}
                    className="mt-2 w-full rounded-md border border-[#D4CBBF] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#1D1B18] focus:border-[#8B5E34] focus:outline-none"
                  >
                    {[1, 2, 3, 4, 5].map((num) => (
                      <option key={num} value={num}>
                        {num} Orang
                      </option>
                    ))}
                  </select>
                </div>
              ) : null}

              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="rsvp-message"
                    className="block text-xs font-medium uppercase tracking-wider text-[#575148]"
                  >
                    Ucapan &amp; Doa Restu
                  </label>
                  <span className="text-xs tabular-nums text-[#787166]">
                    {message.length}/500
                  </span>
                </div>
                <textarea
                  id="rsvp-message"
                  rows={4}
                  maxLength={500}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tuliskan ucapan selamat dan doa restu untuk Maulana & Tri Wahyuni..."
                  className="mt-2 w-full rounded-md border border-[#D4CBBF] bg-[#FAF8F4] px-3.5 py-2.5 text-sm leading-relaxed text-[#1D1B18] placeholder:text-[#9A9286] focus:border-[#8B5E34] focus:outline-none"
                />
              </div>

              {errorMsg ? (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-md border border-[#9A3412]/30 bg-[#9A3412]/8 px-3.5 py-2.5 text-xs text-[#7C2D12]"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{errorMsg}</span>
                </div>
              ) : null}

              {successMsg ? (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-md border border-[#14532D]/30 bg-[#14532D]/8 px-3.5 py-2.5 text-xs text-[#14532D]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{successMsg}</span>
                </div>
              ) : null}

              <div className="space-y-2.5 pt-1">
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#1B2430] px-5 py-3 text-sm font-medium text-[#FAF8F4] hover:bg-[#2A3748] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B5E34]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Tampilkan Ucapan</span>
                </button>

                <a
                  href={whatsappRsvpHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-[#D4CBBF] bg-[#FAF8F4] px-5 py-2.5 text-sm font-medium text-[#1D1B18] hover:bg-[#ECE5D9] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B5E34]"
                >
                  <MessageCircle className="h-4 w-4 text-[#8B5E34]" aria-hidden="true" />
                  <span>Kirim Konfirmasi via WhatsApp</span>
                </a>
              </div>
            </form>
          </div>

          {/* Right: Wishes List */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5DDD0] pb-4">
              <h3 className="font-serif text-2xl font-medium text-[#1D1B18]">
                Doa dari Kerabat &amp; Sahabat
              </h3>

              <div className="flex items-center gap-1 rounded-md border border-[#DFD7CA] bg-[#F5F1E9] p-1">
                {(
                  [
                    { key: 'all', label: 'Semua' },
                    { key: 'hadir', label: 'Hadir' },
                    { key: 'tidak_hadir', label: 'Berhalangan' },
                  ] as const
                ).map((tab) => {
                  const active = filter === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setFilter(tab.key)}
                      className={`rounded px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#FAF8F4] text-[#1D1B18] shadow-xs'
                          : 'text-[#6B655C] hover:text-[#1D1B18]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {filteredEntries.length === 0 ? (
              <div className="border-b border-[#E5DDD0] py-12 text-center">
                <p className="font-serif text-xl italic text-[#4F4A42]">
                  Belum ada ucapan yang ditampilkan.
                </p>
                <p className="mt-1 text-sm text-[#6B655C]">
                  Tuliskan ucapan dan doa restu untuk Maulana &amp; Tri Wahyuni, atau kirim langsung
                  melalui WhatsApp.
                </p>
              </div>
            ) : (
              <ul className="divide-y divide-[#E5DDD0] max-h-[520px] overflow-y-auto pr-1">
                {filteredEntries.map((entry) => (
                  <li key={entry.id} className="py-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-serif text-xl font-semibold text-[#1D1B18]">
                        {entry.name}
                      </p>
                      <div className="flex items-center gap-2 text-xs text-[#6B655C]">
                        <span className="font-medium text-[#7A5029]">
                          {ATTENDANCE_LABELS[entry.attendance]}
                        </span>
                        {entry.attendance === 'hadir' && entry.guestCount > 0 ? (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{entry.guestCount} tamu</span>
                          </>
                        ) : null}
                        {entry.createdAt ? (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">
                              {formatWishDate(entry.createdAt)}
                            </span>
                          </>
                        ) : null}
                      </div>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#3F3A33]">
                      {entry.message}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
