import { useState } from 'react';
import { Check, Coffee, Heart } from 'lucide-react';
import {
  PEACE_OFFERINGS,
  formatOfferingSummary,
} from '../utils/apologyState';

interface PeaceOfferingsSectionProps {
  selectedOfferingIds: string[];
  onToggleOffering: (id: string) => void;
  onOpenRegretModal: () => void;
}

const COFFEE_IMAGE_URL = '/src/assets/images/peace_offering_coffee_1796066395425.jpg';

export function PeaceOfferingsSection({
  selectedOfferingIds,
  onToggleOffering,
  onOpenRegretModal,
}: PeaceOfferingsSectionProps) {
  const [imageError, setImageError] = useState(false);
  const summaryText = formatOfferingSummary(selectedOfferingIds);

  return (
    <section
      id="offerings"
      className="relative z-20 border-t border-[#E8D5CF] bg-[#FBF4F0] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          <div className="flex flex-col lg:col-span-5">
            <div className="relative flex-1 overflow-hidden rounded-2xl border border-[#E8D5CF] bg-[#F6EBE6] p-3">
              <div className="relative h-72 w-full overflow-hidden rounded-xl sm:h-80 lg:h-full lg:min-h-[380px]">
                {!imageError ? (
                  <img
                    src={COFFEE_IMAGE_URL}
                    alt="Two ceramic cups of heart-art latte beside blush peonies and a blank stationery card"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F7E5E8] to-[#EAD1CA] p-8 text-center">
                    <Coffee className="h-10 w-10 text-[#9E2A4B]" aria-hidden="true" />
                    <p className="mt-3 font-serif text-2xl italic text-[#2A181B]">
                      Coffee aur flowers ready hain
                    </p>
                  </div>
                )}
              </div>
            </div>
            <p className="mt-3 font-serif text-sm italic text-[#6E4E55]">
              Fig. 2 — Apne fav treats pe tap karo.
            </p>
          </div>

          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8A5A64]">
              03
              <span aria-hidden="true" className="mx-2">·</span>
              Pyaare Treats
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-[#2A181B] text-balance sm:text-4xl">
              Chalo ab gussa chhodo, treats choose karo.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#573A40] sm:text-base">
              Sirf sorry bolna kaafi nahi—jo chahiye woh select karo (chaaro bhi
              chalenge!).
            </p>

            <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {PEACE_OFFERINGS.map((offering) => {
                const isSelected = selectedOfferingIds.includes(offering.id);
                return (
                  <button
                    key={offering.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => onToggleOffering(offering.id)}
                    className={`flex flex-col justify-between rounded-xl border p-5 text-left transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E2A4B] ${
                      isSelected
                        ? 'border-[#9E2A4B] bg-[#FDF9F7] shadow-sm'
                        : 'border-[#E8D5CF] bg-[#FDF9F7]/80 hover:border-[#C78F9C]'
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <span className="text-xs text-[#8A5A64]">
                          {offering.timing}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                            isSelected
                              ? 'border-[#9E2A4B] bg-[#9E2A4B] text-white'
                              : 'border-[#D9B6BE] bg-transparent text-transparent'
                          }`}
                        >
                          <Check className="h-3 w-3" />
                        </span>
                      </div>
                      <h3 className="mt-2 font-serif text-xl font-semibold text-[#2A181B]">
                        {offering.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#573A40]">
                        {offering.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex flex-col gap-4 border-t border-[#E8D5CF] pt-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs font-medium text-[#573A40]" data-testid="offering-summary">
                {summaryText}
              </p>

              <button
                type="button"
                onClick={onOpenRegretModal}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#9E2A4B] px-5 py-2.5 text-xs font-medium text-white transition-colors duration-200 hover:bg-[#82203C] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E2A4B]"
              >
                <Heart className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                <span>Dil Ki Baat Dekho</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
