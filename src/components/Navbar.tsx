import { WEDDING_DETAILS } from '../data/weddingDetails';

export function Navbar() {
  return (
    <header className="md:sticky md:top-0 z-40 border-b border-[#E5DDD0] bg-[#FAF8F4]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-[1200px] items-center justify-between gap-8 px-5 sm:px-8">
        <a
          href="#sampul"
          className="font-serif text-xl font-semibold tracking-tight text-[#1D1B18] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8B5E34]"
        >
          {WEDDING_DETAILS.shortTitle}
        </a>

        <nav
          aria-label="Navigasi Undangan"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#575148]"
        >
          <a
            href="#mempelai"
            className="hover:text-[#1D1B18] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Mempelai
          </a>
          <a
            href="#acara"
            className="hover:text-[#1D1B18] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Rangkaian Acara
          </a>
          <a
            href="#galeri"
            className="hover:text-[#1D1B18] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Galeri
          </a>
          <a
            href="#tanda-kasih"
            className="hover:text-[#1D1B18] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Tanda Kasih
          </a>
          <a
            href="#ucapan"
            className="hover:text-[#1D1B18] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Ucapan &amp; RSVP
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <a
            href="#ucapan"
            className="inline-flex items-center justify-center rounded-md bg-[#1B2430] px-4 py-2 text-xs sm:text-sm font-medium text-[#FAF8F4] hover:bg-[#2A3748] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B5E34]"
          >
            Konfirmasi Hadir
          </a>
        </div>
      </div>
    </header>
  );
}
