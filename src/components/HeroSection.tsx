import { useEffect, useState } from 'react';
import { CalendarPlus, ArrowDown } from 'lucide-react';
import { WEDDING_DETAILS } from '../data/weddingDetails';
import { downloadWeddingCalendarIcs } from '../utils/calendar';

interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function getCountdownParts(targetIso: string): CountdownParts {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds, isPast: false };
}

interface HeroSectionProps {
  guestName: string | null;
  onOpenInvitation: () => void;
}

export function HeroSection({ guestName, onOpenInvitation }: HeroSectionProps) {
  const [countdown, setCountdown] = useState<CountdownParts>(() =>
    getCountdownParts(WEDDING_DETAILS.eventDateIso),
  );
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(getCountdownParts(WEDDING_DETAILS.eventDateIso));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <section
      id="sampul"
      className="border-b border-[#E5DDD0] bg-[#FAF8F4] pt-8 pb-14 sm:pt-12 sm:pb-20"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left editorial column */}
          <div className="flex flex-col justify-between lg:col-span-7 lg:py-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-[0.12em] uppercase text-[#7A5029]">
                <span>Undangan Pernikahan</span>
                <span aria-hidden="true">·</span>
                <span>{WEDDING_DETAILS.eventDateLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{WEDDING_DETAILS.regionLabel}</span>
              </div>

              <h1 className="mt-5 font-serif text-[clamp(2.6rem,4.5vw,4.25rem)] font-medium leading-[1.05] tracking-tight text-[#1D1B18]">
                {WEDDING_DETAILS.groom.nickname}{' '}
                <span className="italic font-normal text-[#8B5E34]">&amp;</span>{' '}
                {WEDDING_DETAILS.bride.nickname}
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4F4A42]">
                Dengan memohon rahmat dan ridho Allah SWT, kami mengundang Bapak/Ibu/Saudara/i
                untuk menghadiri dan memberikan doa restu pada hari pernikahan kami.
              </p>

              {guestName ? (
                <div className="mt-6 border-y border-[#E5DDD0] py-4 max-w-md">
                  <p className="text-xs font-medium tracking-wider uppercase text-[#756E63]">
                    Kepada Yth. Bapak / Ibu / Saudara/i
                  </p>
                  <p className="mt-1 font-serif text-2xl font-semibold text-[#1D1B18]">
                    {guestName}
                  </p>
                </div>
              ) : null}
            </div>

            <div className="mt-8 space-y-7">
              {/* Live Countdown Strip */}
              <div className="border-t border-[#E5DDD0] pt-6">
                <p className="text-xs font-medium tracking-wider uppercase text-[#756E63]">
                  {countdown.isPast ? 'Hari Bahagia Telah Tiba' : 'Menuju Akad Nikah'}
                </p>
                <div className="mt-3 grid grid-cols-4 gap-4 max-w-md">
                  <div className="border-r border-[#E5DDD0] pr-3">
                    <div className="font-serif text-3xl sm:text-4xl font-semibold tabular-nums text-[#1D1B18]">
                      {pad(countdown.days)}
                    </div>
                    <div className="mt-0.5 text-xs text-[#6B655C]">Hari</div>
                  </div>
                  <div className="border-r border-[#E5DDD0] pr-3">
                    <div className="font-serif text-3xl sm:text-4xl font-semibold tabular-nums text-[#1D1B18]">
                      {pad(countdown.hours)}
                    </div>
                    <div className="mt-0.5 text-xs text-[#6B655C]">Jam</div>
                  </div>
                  <div className="border-r border-[#E5DDD0] pr-3">
                    <div className="font-serif text-3xl sm:text-4xl font-semibold tabular-nums text-[#1D1B18]">
                      {pad(countdown.minutes)}
                    </div>
                    <div className="mt-0.5 text-xs text-[#6B655C]">Menit</div>
                  </div>
                  <div>
                    <div className="font-serif text-3xl sm:text-4xl font-semibold tabular-nums text-[#8B5E34]">
                      {pad(countdown.seconds)}
                    </div>
                    <div className="mt-0.5 text-xs text-[#6B655C]">Detik</div>
                  </div>
                </div>
              </div>

              {/* Primary CTA + Calendar Action */}
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#mempelai"
                  onClick={onOpenInvitation}
                  className="inline-flex items-center gap-2 rounded-md bg-[#1B2430] px-6 py-3 text-sm font-medium text-[#FAF8F4] hover:bg-[#2A3748] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B5E34]"
                >
                  <span>Buka Undangan</span>
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={downloadWeddingCalendarIcs}
                  className="inline-flex items-center gap-2 rounded-md border border-[#D4CBBF] bg-[#F5F1E9] px-5 py-3 text-sm font-medium text-[#1D1B18] hover:bg-[#ECE5D9] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B5E34]"
                >
                  <CalendarPlus className="h-4 w-4 text-[#8B5E34]" aria-hidden="true" />
                  <span>Simpan ke Kalender</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right portrait column */}
          <div className="lg:col-span-5 flex flex-col">
            <figure className="flex-1 flex flex-col">
              <div className="relative flex-1 min-h-[380px] sm:min-h-[460px] lg:min-h-[520px] overflow-hidden rounded-t-[160px] rounded-b-lg border border-[#DDD4C6] bg-[#EFE9DE]">
                {!imgError ? (
                  <img
                    src={WEDDING_DETAILS.photos.hero.src}
                    alt={WEDDING_DETAILS.photos.hero.alt}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-[50%_20%]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center bg-gradient-to-b from-[#F2EDE3] to-[#E6DEC8]">
                    <span className="font-serif text-4xl italic text-[#8B5E34]">M &amp; T</span>
                    <span className="mt-2 text-sm text-[#5E574E]">
                      {WEDDING_DETAILS.coupleDisplayTitle}
                    </span>
                  </div>
                )}
              </div>
              <figcaption className="mt-3 flex items-center justify-between text-xs text-[#6B655C]">
                <span className="font-serif italic text-sm">
                  {WEDDING_DETAILS.photos.hero.caption}
                </span>
                <span className="tabular-nums">29 · 12 · 2026</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
