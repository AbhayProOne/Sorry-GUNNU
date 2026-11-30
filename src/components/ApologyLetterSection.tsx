import { Heart, MailOpen } from 'lucide-react';

interface ApologyLetterSectionProps {
  postscriptRevealed: boolean;
  onTogglePostscript: () => void;
  onOpenRegretModal: () => void;
}

export function ApologyLetterSection({
  postscriptRevealed,
  onTogglePostscript,
  onOpenRegretModal,
}: ApologyLetterSectionProps) {
  return (
    <section
      id="letter"
      className="relative z-20 border-t border-[#E8D5CF] bg-[#FBF4F0] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-3xl px-6">
        <div className="text-center">
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8A5A64]">
            01
            <span aria-hidden="true" className="mx-2">·</span>
            Dil Se Sorry
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-[#2A181B] text-balance sm:text-4xl">
            Meri galti thi, aur main dil se maafi maangta hoon.
          </h2>
        </div>

        <article className="mt-12 rounded-2xl border border-[#E8D5CF] bg-[#FDF9F7] p-8 sm:p-12">
          <div className="flex items-center justify-between border-b border-[#EFE0DB] pb-5 text-xs text-[#6E4E55]">
            <span className="font-serif text-base italic text-[#2A181B]">
              Meri Pyaari Jaan,
            </span>
            <span>Aaram se padhna</span>
          </div>

          <div className="mt-8 space-y-6 font-serif text-lg leading-[1.85] text-[#352024] sm:text-[1.2rem]">
            <p className="first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:leading-none first-letter:text-[#9E2A4B]">
              Jab se tum gussa hui ho, mujhe sach mein bahut bura lag raha hai. Maine
              teasing mein tumhe lesbian bol diya, par ab mujhe samajh aaya ki koi bhi
              joke tab tak hi funny hota hai jab tak saamne wale ko hurt na kare.
            </p>

            <p>
              Tumhara gussa hona bilkul jayaz hai. Tum mere liye bahut special ho
              jaan—I love you so much aur main kabhi nahi chahta ki meri kisi bhi baat
              se tumhara mood kharab ho. Sorry yaar, maaf kar do please.
            </p>
          </div>

          <div className="mt-10 border-t border-[#EFE0DB] pt-7">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-serif text-xl italic text-[#2A181B]">
                  Sirf tumhara,
                </p>
                <p className="mt-0.5 text-xs text-[#6E4E55]">
                  Tumhara thoda sa bewakoof boyfriend jo tumhari smile miss kar raha hai
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onTogglePostscript}
                  aria-expanded={postscriptRevealed}
                  className="inline-flex items-center gap-2 rounded-full border border-[#D9B6BE] bg-[#FDF8F5] px-4 py-2 text-xs font-medium text-[#6E4E55] transition-colors duration-200 hover:border-[#9E2A4B] hover:text-[#2A181B] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E2A4B]"
                >
                  <MailOpen className="h-3.5 w-3.5 text-[#9E2A4B]" aria-hidden="true" />
                  <span>{postscriptRevealed ? 'Secret P.S. Chhupao' : 'Secret P.S. Kholo'}</span>
                </button>

                <button
                  type="button"
                  onClick={onOpenRegretModal}
                  className="inline-flex items-center gap-2 rounded-full bg-[#9E2A4B] px-4 py-2 text-xs font-medium text-white transition-colors duration-200 hover:bg-[#82203C] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E2A4B]"
                >
                  <Heart className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  <span>Dekho Tum Mere Liye Kya Ho</span>
                </button>
              </div>
            </div>

            {postscriptRevealed && (
              <div className="animate-fade-up mt-6 rounded-xl border border-[#E8D5CF] bg-[#F6EBE6] p-5">
                <p className="text-xs font-medium tracking-[0.1em] uppercase text-[#8A5A64]">
                  P.S. · Sirf hamare beech
                </p>
                <p className="mt-2 font-serif text-base italic leading-relaxed text-[#2A181B]">
                  “Sach bataun, meri fav awaaz tumhari hasi hai. Jab bhi ready ho, bas
                  ek pyaari si smile de dena—main open arms ke saath wait kar raha hoon.”
                </p>
              </div>
            )}
          </div>
        </article>
      </div>
    </section>
  );
}
