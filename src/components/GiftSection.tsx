import { useState } from 'react';
import { Copy, Check, Landmark } from 'lucide-react';
import { WEDDING_DETAILS } from '../data/weddingDetails';

export function GiftSection() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyAccount = async (id: string, accountNumber: string) => {
    const cleanNumber = accountNumber.replace(/\s+/g, '');
    try {
      await navigator.clipboard.writeText(cleanNumber);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 2200);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <section
      id="tanda-kasih"
      className="border-b border-[#E5DDD0] bg-[#F5F1E9]/65 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between border-b border-[#E5DDD0] pb-8">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#7A5029]">
              Tanda Kasih
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-[#1D1B18]">
              Hadiah &amp; Doa Restu
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#575148]">
            Doa restu Bapak/Ibu/Saudara/i merupakan karunia terindah bagi kami. Namun jika memberi
            adalah ungkapan tanda kasih, berikut rekening yang dapat digunakan.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {WEDDING_DETAILS.giftAccounts.map((account) => {
            const isCopied = copiedId === account.id;
            return (
              <article
                key={account.id}
                className="flex flex-col justify-between rounded-lg border border-[#DFD7CA] bg-[#FAF8F4] p-7 sm:p-9"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 border-b border-[#E8E1D5] pb-4">
                    <span className="text-xs font-medium uppercase tracking-[0.14em] text-[#7A5029]">
                      {account.bankName}
                    </span>
                    <Landmark className="h-4 w-4 text-[#8B5E34]" aria-hidden="true" />
                  </div>

                  <div className="mt-6">
                    <p className="text-xs uppercase tracking-wider text-[#787166]">
                      Nomor Rekening
                    </p>
                    <p className="mt-1.5 font-serif text-3xl sm:text-4xl font-semibold tracking-tight tabular-nums text-[#1D1B18]">
                      {account.accountNumber}
                    </p>
                  </div>

                  <div className="mt-4">
                    <p className="text-xs uppercase tracking-wider text-[#787166]">
                      Atas Nama
                    </p>
                    <p className="mt-1 text-sm font-semibold tracking-wide text-[#2C2823]">
                      {account.accountHolder}
                    </p>
                  </div>
                </div>

                <div className="mt-7 border-t border-[#E8E1D5] pt-5">
                  <button
                    type="button"
                    onClick={() =>
                      handleCopyAccount(account.id, account.accountNumber)
                    }
                    className="inline-flex items-center gap-2 rounded-md border border-[#D4CBBF] bg-[#F5F1E9] px-4 py-2.5 text-sm font-medium text-[#1D1B18] hover:bg-[#ECE5D9] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B5E34]"
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-4 w-4 text-[#14532D]" aria-hidden="true" />
                        <span>Nomor Rekening Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 text-[#8B5E34]" aria-hidden="true" />
                        <span>Salin Nomor Rekening</span>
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
