import { useState } from 'react';
import { MapPin, ExternalLink, Copy, Check } from 'lucide-react';
import { WEDDING_DETAILS } from '../data/weddingDetails';

export function EventsSection() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyAddress = async (eventId: string, venue: string, address: string) => {
    const fullText = `${venue}, ${address}`;
    try {
      await navigator.clipboard.writeText(fullText);
      setCopiedId(eventId);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === eventId ? null : prev));
      }, 2200);
    } catch {
      // Clipboard API unavailable in restricted context
    }
  };

  return (
    <section
      id="acara"
      className="border-b border-[#E5DDD0] bg-[#FAF8F4] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between border-b border-[#E5DDD0] pb-8">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#7A5029]">
              Jadwal &amp; Lokasi
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-[#1D1B18]">
              Rangkaian Acara Pernikahan
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#575148]">
            Merupakan kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan
            hadir pada rangkaian acara berikut.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {WEDDING_DETAILS.events.map((item) => {
            const isCopied = copiedId === item.id;
            return (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-lg border border-[#DFD7CA] bg-[#F5F1E9]/50 p-7 sm:p-9"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4 border-b border-[#E4DDD1] pb-4">
                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1D1B18]">
                      <span className="mr-2 font-normal italic text-[#8B5E34]">
                        {item.indexLabel}
                      </span>
                      {item.title}
                    </h3>
                    <span className="text-xs font-medium text-[#6B655C] whitespace-nowrap shrink-0">
                      Kab. Kediri
                    </span>
                  </div>

                  <dl className="mt-6 space-y-4 text-sm">
                    <div className="flex flex-col gap-1 sm:flex-row sm:gap-6">
                      <dt className="w-28 shrink-0 text-xs font-medium uppercase tracking-wider text-[#787166]">
                        Hari &amp; Tanggal
                      </dt>
                      <dd className="font-medium text-[#1D1B18]">{item.dayDate}</dd>
                    </div>

                    <div className="flex flex-col gap-1 sm:flex-row sm:gap-6">
                      <dt className="w-28 shrink-0 text-xs font-medium uppercase tracking-wider text-[#787166]">
                        Tempat
                      </dt>
                      <dd className="font-serif text-xl font-semibold text-[#1D1B18]">
                        {item.venueName}
                      </dd>
                    </div>

                    <div className="flex flex-col gap-1 sm:flex-row sm:gap-6">
                      <dt className="w-28 shrink-0 text-xs font-medium uppercase tracking-wider text-[#787166]">
                        Alamat
                      </dt>
                      <dd className="leading-relaxed text-[#4F4A42]">{item.address}</dd>
                    </div>
                  </dl>

                  <p className="mt-5 text-sm italic text-[#6B655C]">{item.notes}</p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#E4DDD1] pt-6">
                  <a
                    href={item.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md bg-[#1B2430] px-5 py-2.5 text-sm font-medium text-[#FAF8F4] hover:bg-[#2A3748] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B5E34]"
                  >
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    <span>Buka Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCopyAddress(item.id, item.venueName, item.address)}
                    className="inline-flex items-center gap-2 rounded-md border border-[#D4CBBF] bg-[#FAF8F4] px-4 py-2.5 text-sm font-medium text-[#1D1B18] hover:bg-[#ECE5D9] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B5E34]"
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-4 w-4 text-[#14532D]" aria-hidden="true" />
                        <span>Alamat Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 text-[#8B5E34]" aria-hidden="true" />
                        <span>Salin Alamat</span>
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
