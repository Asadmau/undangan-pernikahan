import { WEDDING_DETAILS } from '../data/weddingDetails';
import { BotanicalDivider } from './OrnamentMotif';

export function CoupleSection() {
  const { groom, bride } = WEDDING_DETAILS;

  return (
    <section
      id="mempelai"
      className="border-b border-[#E5DDD0] bg-[#F5F1E9]/65 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Quranic Verse Editorial Pull Quote */}
        <div className="mx-auto max-w-3xl border-y border-[#DFD7CA] py-8 text-center">
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#7A5029]">
            Bismillahirrahmanirrahim
          </p>
          <blockquote className="mt-4 font-serif text-xl sm:text-2xl italic leading-relaxed text-[#1D1B18]">
            &ldquo;Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu
            pasangan-pasangan dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram
            kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang.&rdquo;
          </blockquote>
          <p className="mt-3 text-xs tracking-wider uppercase text-[#6B655C]">
            QS. Ar-Rum · Ayat 21
          </p>
        </div>

        <div className="mt-14 text-center">
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#7A5029]">
            Profil Mempelai
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-[#1D1B18]">
            Dua Keluarga yang Dipersatukan
          </h2>
        </div>

        {/* Groom & Bride 2-Column Editorial Grid */}
        <div className="mt-12 grid grid-cols-1 items-center gap-10 md:grid-cols-11 md:gap-6">
          {/* Groom */}
          <article className="md:col-span-5 border border-[#DFD7CA] bg-[#FAF8F4] rounded-lg p-7 sm:p-9 text-center md:text-right">
            <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#7A5029]">
              {groom.role}
            </p>
            <h3 className="mt-3 font-serif text-2xl sm:text-3xl font-semibold text-[#1D1B18]">
              {groom.fullName}
            </h3>
            <div className="mt-5 border-t border-[#E8E1D5] pt-4 text-sm leading-relaxed text-[#575148]">
              <p className="text-xs uppercase tracking-wider text-[#787166]">
                {groom.lineagePrefix}
              </p>
              <p className="mt-1 font-medium text-[#2C2823]">{groom.parents}</p>
            </div>
          </article>

          {/* Center Ampersand Monogram */}
          <div className="md:col-span-1 flex items-center justify-center py-2">
            <div className="flex flex-col items-center gap-2">
              <span className="font-serif text-4xl sm:text-5xl italic text-[#8B5E34]">&amp;</span>
            </div>
          </div>

          {/* Bride */}
          <article className="md:col-span-5 border border-[#DFD7CA] bg-[#FAF8F4] rounded-lg p-7 sm:p-9 text-center md:text-left">
            <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#7A5029]">
              {bride.role}
            </p>
            <h3 className="mt-3 font-serif text-2xl sm:text-3xl font-semibold text-[#1D1B18]">
              {bride.fullName}
            </h3>
            <div className="mt-5 border-t border-[#E8E1D5] pt-4 text-sm leading-relaxed text-[#575148]">
              <p className="text-xs uppercase tracking-wider text-[#787166]">
                {bride.lineagePrefix}
              </p>
              <p className="mt-1 font-medium text-[#2C2823]">{bride.parents}</p>
            </div>
          </article>
        </div>

        <BotanicalDivider className="mt-14" />
      </div>
    </section>
  );
}
