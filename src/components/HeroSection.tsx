import { useState } from 'react';
import { Heart } from 'lucide-react';

interface HeroSectionProps {
  onOpenRegretModal: () => void;
  hugCount: number;
  forgiven: boolean;
}

const HERO_IMAGE_URL = '/src/assets/images/hero_roses_letter_1796066395299.jpg';

export function HeroSection({ onOpenRegretModal, hugCount, forgiven }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="top"
      className="relative z-20 mx-auto max-w-6xl px-6 pt-12 pb-16 lg:pt-16 lg:pb-24"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
        <div className="animate-fade-up flex flex-col justify-center lg:col-span-6">
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8A5A64]">
            Dil se likha hai
            <span aria-hidden="true" className="mx-2">·</span>
            Sirf tumhare liye
          </p>

          <h1 className="mt-4 max-w-xl font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-[#2A181B] text-balance sm:text-5xl lg:text-[3.5rem]">
            I'm really sorry yaar, woh mazaak bilkul galat tha.
          </h1>

          <p className="mt-6 max-w-lg text-base leading-relaxed text-[#573A40] sm:text-lg">
            Main bas tease kar raha tha aur galti se tumhe lesbian bol diya. Mujhe
            sach mein bahut bura lag raha hai ki meri silly baat se tum hurt aur
            gussa ho gayi.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onOpenRegretModal}
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#9E2A4B] px-7 py-3.5 text-sm font-medium text-white shadow-sm transition-all duration-200 hover:scale-[1.02] hover:bg-[#82203C] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E2A4B]"
            >
              <Heart
                className="h-4 w-4 fill-current text-[#FFD5DF] transition-transform duration-200 group-hover:scale-110 animate-gentle-heartbeat"
                aria-hidden="true"
              />
              <span>
                {forgiven
                  ? 'Thank You Smile Karne Ke Liye'
                  : 'Bahut Regret Hai — Tap Karo'}
              </span>
            </button>

            <a
              href="#letter"
              className="inline-flex items-center px-3 py-2.5 text-sm font-medium text-[#6E4E55] underline decoration-[#D9B6BE] underline-offset-4 transition-colors duration-200 hover:text-[#2A181B] hover:decoration-[#9E2A4B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E2A4B]"
            >
              Poora note padho
            </a>
          </div>

          <div className="mt-8 border-t border-[#E8D5CF] pt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-[#6E4E55]">
            <span>No excuses, sirf sach</span>
            <span aria-hidden="true">·</span>
            <span>Tumhari feelings sabse pehle</span>
            {hugCount > 0 && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-[#9E2A4B] tabular-nums">
                  {hugCount} {hugCount === 1 ? 'hug' : 'hugs'} bheje
                </span>
              </>
            )}
          </div>
        </div>

        <div className="animate-fade-up-delay flex flex-col lg:col-span-6">
          <div className="relative flex-1 overflow-hidden rounded-2xl border border-[#E8D5CF] bg-[#F6EBE6] p-3">
            <div className="relative h-72 w-full overflow-hidden rounded-xl sm:h-96 lg:h-full lg:min-h-[430px]">
              {!imageError ? (
                <img
                  src={HERO_IMAGE_URL}
                  alt="Blush pink garden roses beside a wax-sealed handmade cotton envelope on warm linen"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F7E5E8] via-[#F3DCD8] to-[#EBD0CA] p-8 text-center">
                  <Heart className="h-10 w-10 text-[#9E2A4B]" aria-hidden="true" />
                  <p className="mt-3 font-serif text-2xl italic text-[#2A181B]">
                    Sirf meri jaan ke liye
                  </p>
                </div>
              )}
            </div>
          </div>
          <p className="mt-3 text-right font-serif text-sm italic text-[#6E4E55]">
            Fig. 1 — Tumhari smile se badhkar koi joke nahi.
          </p>
        </div>
      </div>
    </section>
  );
}
