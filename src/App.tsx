/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ApologyLetterSection } from './components/ApologyLetterSection';
import { FloatingPetals } from './components/FloatingPetals';
import { Header } from './components/Header';
import { HeartfeltModal } from './components/HeartfeltModal';
import { HeroSection } from './components/HeroSection';
import { PeaceOfferingsSection } from './components/PeaceOfferingsSection';
import { PromisesSection } from './components/PromisesSection';
import { RegretFinaleSection } from './components/RegretFinaleSection';
import {
  acceptApology,
  closeRegretModal,
  createInitialApologyState,
  openRegretModal,
  sendExtraHug,
  togglePeaceOffering,
  togglePostscript,
} from './utils/apologyState';

export default function App() {
  const [state, setState] = useState(createInitialApologyState);

  const handleOpenModal = () => setState((prev) => openRegretModal(prev));
  const handleCloseModal = () => setState((prev) => closeRegretModal(prev));
  const handleSendExtraHug = () => setState((prev) => sendExtraHug(prev));
  const handleAcceptApology = () => setState((prev) => acceptApology(prev));
  const handleTogglePostscript = () => setState((prev) => togglePostscript(prev));
  const handleToggleOffering = (id: string) =>
    setState((prev) => ({
      ...prev,
      selectedOfferingIds: togglePeaceOffering(prev.selectedOfferingIds, id),
    }));

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#FDF8F5] text-[#2A181B]">
      <FloatingPetals />

      <Header
        onOpenRegretModal={handleOpenModal}
        forgiven={state.forgiven}
      />

      <main>
        <HeroSection
          onOpenRegretModal={handleOpenModal}
          hugCount={state.hugCount}
          forgiven={state.forgiven}
        />

        <ApologyLetterSection
          postscriptRevealed={state.postscriptRevealed}
          onTogglePostscript={handleTogglePostscript}
          onOpenRegretModal={handleOpenModal}
        />

        <PromisesSection />

        <PeaceOfferingsSection
          selectedOfferingIds={state.selectedOfferingIds}
          onToggleOffering={handleToggleOffering}
          onOpenRegretModal={handleOpenModal}
        />

        <RegretFinaleSection
          onOpenRegretModal={handleOpenModal}
          forgiven={state.forgiven}
          hugCount={state.hugCount}
        />
      </main>

      <footer className="relative z-20 border-t border-[#E8D5CF] bg-[#FBF4F0] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 text-xs text-[#6E4E55] sm:flex-row">
          <p className="font-serif text-sm italic text-[#2A181B]">
            Dil se sorry, dher saara pyaar aur sirf tumhare liye.
          </p>
          <p>Always on your side · No silly teasing again</p>
        </div>
      </footer>

      <HeartfeltModal
        isOpen={state.isModalOpen}
        hugCount={state.hugCount}
        forgiven={state.forgiven}
        selectedOfferingIds={state.selectedOfferingIds}
        onClose={handleCloseModal}
        onSendExtraHug={handleSendExtraHug}
        onAcceptApology={handleAcceptApology}
      />
    </div>
  );
}
