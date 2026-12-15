import { useEffect, useState } from 'react';
import { X, Copy, Check, Share2 } from 'lucide-react';
import { WEDDING_DETAILS } from '../data/weddingDetails';

interface GuestLinkModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function GuestLinkModal({ isOpen, onClose }: GuestLinkModalProps) {
  const [guestInput, setGuestInput] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedMsg, setCopiedMsg] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const trimmed = guestInput.trim();
  const baseUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}`
      : '';
  const personalizedUrl = trimmed
    ? `${baseUrl}?to=${encodeURIComponent(trimmed)}`
    : baseUrl;

  const greetingRecipient = trimmed || 'Bapak/Ibu/Saudara/i';
  const whatsappMessage = [
    `Assalamu'alaikum Wr. Wb.`,
    `Kepada Yth. ${greetingRecipient},`,
    ``,
    `Tanpa mengurangi rasa hormat, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara pernikahan kami:`,
    ``,
    `*${WEDDING_DETAILS.groom.fullName}*`,
    `&`,
    `*${WEDDING_DETAILS.bride.fullName}*`,
    ``,
    `Hari/Tanggal: ${WEDDING_DETAILS.eventDateLabel}`,
    `Akad Nikah: Musholla Baiturrohman (Kepung, Kab. Kediri)`,
    `Resepsi: Lesehan Sribu Asri (Pare, Kab. Kediri)`,
    `Lokasi Resepsi (Maps): https://maps.app.goo.gl/ymmEvSMXaUmhVT8S7?g_st=aw`,
    ``,
    `Tautan undangan digital:`,
    `${personalizedUrl}`,
    ``,
    `Merupakan kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.`,
    `Wassalamu'alaikum Wr. Wb.`,
  ].join('\n');

  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(whatsappMessage)}`;

  const copyText = async (text: string, type: 'link' | 'msg') => {
    try {
      await navigator.clipboard.writeText(text);
      if (type === 'link') {
        setCopiedLink(true);
        window.setTimeout(() => setCopiedLink(false), 2000);
      } else {
        setCopiedMsg(true);
        window.setTimeout(() => setCopiedMsg(false), 2000);
      }
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="guest-link-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141210]/70 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-lg border border-[#DFD7CA] bg-[#FAF8F4] p-6 sm:p-8 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E5DDD0] pb-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-[#7A5029]">
              Bagikan Undangan
            </p>
            <h3
              id="guest-link-title"
              className="mt-1 font-serif text-2xl font-semibold text-[#1D1B18]"
            >
              Buat Link Khusus Tamu
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup dialog"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#DFD7CA] text-[#4F4A42] hover:bg-[#ECE5D9]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="guest-name-input"
              className="block text-xs font-medium uppercase tracking-wider text-[#575148]"
            >
              Nama Tamu Undangan
            </label>
            <input
              id="guest-name-input"
              type="text"
              value={guestInput}
              onChange={(e) => setGuestInput(e.target.value)}
              placeholder="Contoh: Bpk. Hendra & Keluarga"
              className="mt-2 w-full rounded-md border border-[#D4CBBF] bg-white px-3.5 py-2.5 text-sm text-[#1D1B18] placeholder:text-[#9A9286] focus:border-[#8B5E34] focus:outline-none"
            />
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-[#575148]">
              Tautan Undangan
            </p>
            <div className="mt-2 flex items-center gap-2">
              <input
                type="text"
                readOnly
                value={personalizedUrl}
                aria-label="Tautan undangan personal"
                className="w-full rounded-md border border-[#DFD7CA] bg-[#F2EDE3] px-3 py-2 text-xs text-[#3F3A33]"
              />
              <button
                type="button"
                onClick={() => copyText(personalizedUrl, 'link')}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#D4CBBF] bg-[#FAF8F4] px-3 py-2 text-xs font-medium text-[#1D1B18] hover:bg-[#ECE5D9] whitespace-nowrap shrink-0"
              >
                {copiedLink ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#14532D]" aria-hidden="true" />
                    <span>Tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[#8B5E34]" aria-hidden="true" />
                    <span>Salin Link</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-[#1B2430] px-4 py-2.5 text-sm font-medium text-[#FAF8F4] hover:bg-[#2A3748] whitespace-nowrap"
            >
              <Share2 className="h-4 w-4" aria-hidden="true" />
              <span>Kirim via WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => copyText(whatsappMessage, 'msg')}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-[#D4CBBF] bg-[#F5F1E9] px-4 py-2.5 text-sm font-medium text-[#1D1B18] hover:bg-[#ECE5D9] whitespace-nowrap"
            >
              {copiedMsg ? (
                <>
                  <Check className="h-4 w-4 text-[#14532D]" aria-hidden="true" />
                  <span>Teks Tersalin</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-[#8B5E34]" aria-hidden="true" />
                  <span>Salin Teks Undangan</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
