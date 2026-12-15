import { Share2 } from 'lucide-react';
import { WEDDING_DETAILS } from '../data/weddingDetails';
import { BotanicalDivider } from './OrnamentMotif';

interface FooterProps {
  onOpenGuestLinkModal: () => void;
}

export function Footer({ onOpenGuestLinkModal }: FooterProps) {
  return (
    <footer className="bg-[#F5F1E9] py-14 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 text-center">
        <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#7A5029]">
          Wassalamu&apos;alaikum Warahmatullahi Wabarakatuh
        </p>

        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#4F4A42]">
          Atas kehadiran dan doa restu Bapak/Ibu/Saudara/i, kami mengucapkan terima kasih yang
          sebesar-besarnya.
        </p>

        <h2 className="mt-7 font-serif text-3xl sm:text-4xl font-medium text-[#1D1B18]">
          {WEDDING_DETAILS.coupleDisplayTitle}
        </h2>

        <div className="mt-6 flex flex-col items-center justify-center gap-1.5 text-xs text-[#6B655C] sm:flex-row sm:gap-3">
          <span>Keluarga {WEDDING_DETAILS.groom.parents}</span>
          <span className="hidden sm:inline" aria-hidden="true">
            ·
          </span>
          <span>Keluarga {WEDDING_DETAILS.bride.parents}</span>
        </div>

        <BotanicalDivider className="mt-10" />

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-[#DFD7CA] pt-7 text-xs text-[#6B655C] sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a href="#sampul" className="hover:text-[#1D1B18] transition-colors">
              Sampul
            </a>
            <a href="#mempelai" className="hover:text-[#1D1B18] transition-colors">
              Mempelai
            </a>
            <a href="#acara" className="hover:text-[#1D1B18] transition-colors">
              Rangkaian Acara
            </a>
            <a href="#galeri" className="hover:text-[#1D1B18] transition-colors">
              Galeri
            </a>
            <a href="#tanda-kasih" className="hover:text-[#1D1B18] transition-colors">
              Tanda Kasih
            </a>
            <a href="#ucapan" className="hover:text-[#1D1B18] transition-colors">
              Ucapan &amp; RSVP
            </a>
          </div>

          <button
            type="button"
            onClick={onOpenGuestLinkModal}
            className="inline-flex items-center gap-2 rounded-md border border-[#D4CBBF] bg-[#FAF8F4] px-4 py-2 text-xs font-medium text-[#1D1B18] hover:bg-[#ECE5D9] transition-colors whitespace-nowrap shrink-0"
          >
            <Share2 className="h-3.5 w-3.5 text-[#8B5E34]" aria-hidden="true" />
            <span>Buat Link Tamu</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
