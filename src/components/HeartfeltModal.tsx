import { useEffect, useRef } from 'react';
import { Heart, Sparkles, X } from 'lucide-react';
import {
  getHugResponseMessage,
  getSelectedOfferings,
} from '../utils/apologyState';

interface HeartfeltModalProps {
  isOpen: boolean;
  hugCount: number;
  forgiven: boolean;
  selectedOfferingIds: string[];
  onClose: () => void;
  onSendExtraHug: () => void;
  onAcceptApology: () => void;
}

export function HeartfeltModal({
  isOpen,
  hugCount,
  forgiven,
  selectedOfferingIds,
  onClose,
  onSendExtraHug,
  onAcceptApology,
}: HeartfeltModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const chosenOfferings = getSelectedOfferings(selectedOfferingIds);
  const hugMessage = getHugResponseMessage(hugCount);

  useEffect(() => {
    if (!isOpen) return;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#231014]/55 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="heartfelt-modal-title"
        onClick={(event) => event.stopPropagation()}
        className="animate-modal-pop relative w-full max-w-lg overflow-hidden rounded-3xl border border-[#E8D5CF] bg-[#FDF8F5] p-7 shadow-2xl sm:p-9"
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close heartfelt message"
          className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-full border border-[#E8D5CF] bg-[#F6EBE6] text-[#573A40] transition-colors hover:border-[#9E2A4B] hover:text-[#2A181B] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E2A4B]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="flex flex-col items-center text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F6E0E5] text-[#9E2A4B]">
            {forgiven ? (
              <Sparkles className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Heart className="h-6 w-6 fill-current animate-gentle-heartbeat" aria-hidden="true" />
            )}
          </div>

          <p className="mt-4 text-xs font-medium tracking-[0.14em] uppercase text-[#8A5A64]">
            {forgiven ? 'Thank you meri jaan' : 'Dil ki gehrai se'}
          </p>

          <h2
            id="heartfelt-modal-title"
            className="mt-2 font-serif text-3xl font-semibold text-[#2A181B] text-balance"
          >
            {forgiven
              ? 'Tumhari ek smile ne mera din bana diya!'
              : 'Tum mere liye poori duniya ho.'}
          </h2>

          <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#4A2E34] sm:text-base">
            {forgiven ? (
              <p>
                Thank you is silly ladke ko ek aur chance dene ke liye. Promise, ab
                hamesha tumhara aur tumhare mood ka poora dhyaan rakhunga!
              </p>
            ) : (
              <>
                <p>
                  Mujhe sach mein bahut regret hai ki maine tease karke tumhe hurt
                  kiya. Tumhari khushi mere liye sab kuch hai—mera fav moment wahi
                  hota hai jab tum khush hoti ho aur mere saath hasti ho.
                </p>
                <p className="font-serif text-lg italic text-[#2A181B]">
                  Tum meri safe place ho, meri fav person ho, aur main tumse words se
                  bhi zyada pyaar karta hoon.
                </p>
              </>
            )}
          </div>

          <div className="mt-5 w-full rounded-2xl border border-[#E8D5CF] bg-[#F6EBE6]/80 px-4 py-3.5 text-xs leading-relaxed text-[#573A40]">
            <p data-testid="modal-hug-message">{hugMessage}</p>
            {chosenOfferings.length > 0 && (
              <p className="mt-2 border-t border-[#E8D5CF] pt-2 font-medium text-[#9E2A4B]">
                Treats ready:{' '}
                {chosenOfferings.map((item) => item.title).join(' · ')}
              </p>
            )}
          </div>

          <div className="mt-6 flex w-full flex-col gap-3 sm:flex-row sm:justify-center">
            {!forgiven && (
              <button
                type="button"
                onClick={onAcceptApology}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#9E2A4B] px-6 py-3 text-sm font-medium text-white transition-colors duration-200 hover:bg-[#82203C] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E2A4B]"
              >
                <Heart className="h-4 w-4 fill-current" aria-hidden="true" />
                <span>Okay, Maaf Kiya</span>
              </button>
            )}

            <button
              type="button"
              onClick={onSendExtraHug}
              className={`inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E2A4B] ${
                forgiven
                  ? 'bg-[#9E2A4B] text-white hover:bg-[#82203C]'
                  : 'border border-[#D9B6BE] bg-white text-[#573A40] hover:border-[#9E2A4B] hover:text-[#2A181B]'
              }`}
            >
              {forgiven
                ? `Ek Aur Hug Bhejo (${hugCount})`
                : `Thoda Gussa · Hug Bhejo (${hugCount})`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
