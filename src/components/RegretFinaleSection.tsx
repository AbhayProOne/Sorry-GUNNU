import { Heart, Sparkles } from 'lucide-react';

interface RegretFinaleSectionProps {
  onOpenRegretModal: () => void;
  forgiven: boolean;
  hugCount: number;
}

export function RegretFinaleSection({
  onOpenRegretModal,
  forgiven,
  hugCount,
}: RegretFinaleSectionProps) {
  return (
    <section
      id="regret"
      className="relative z-20 border-t border-[#E8D5CF] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-3xl px-6 text-center">
        <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8A5A64]">
          Dil Ki Baat
          <span aria-hidden="true" className="mx-2">·</span>
          Ek Aakhri Tap
        </p>

        <h2 className="mt-3 font-serif text-3xl font-semibold text-[#2A181B] text-balance sm:text-5xl">
          {forgiven
            ? 'Thank you mujhe phir se pyaar karne ke liye.'
            : 'Jab bhi mann kare, yeh cute button dabao.'}
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#573A40]">
          {forgiven
            ? 'Tumhe thoda sa bhi smile karte dekh kar dil khush ho gaya. Jaldi milke real hug dunga!'
            : 'Ek chhota sa reminder dekhne ke liye ki main kitna sorry hoon aur tum mere liye kitni khaas ho.'}
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-4">
          <button
            type="button"
            onClick={onOpenRegretModal}
            className="group inline-flex items-center gap-3 rounded-full bg-[#9E2A4B] px-8 py-4 text-base font-medium text-white shadow-md transition-all duration-200 hover:scale-[1.02] hover:bg-[#82203C] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E2A4B]"
          >
            {forgiven ? (
              <Sparkles className="h-5 w-5 text-[#FFD5DF]" aria-hidden="true" />
            ) : (
              <Heart
                className="h-5 w-5 fill-current text-[#FFD5DF] animate-gentle-heartbeat"
                aria-hidden="true"
              />
            )}
            <span>
              {forgiven
                ? 'Keepsake Note Phir Se Kholo'
                : 'Tap Karo Aur Dekho Kitna Pyaar Hai'}
            </span>
          </button>

          <p className="text-xs text-[#6E4E55]">
            {forgiven
              ? 'Status: Pyaar se maaf kar diya'
              : 'Status: Tumhari smile ka wait hai'}
            {hugCount > 0 && (
              <>
                <span aria-hidden="true" className="mx-2">·</span>
                <span className="tabular-nums">
                  {hugCount} {hugCount === 1 ? 'hug' : 'hugs'} bheje
                </span>
              </>
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
