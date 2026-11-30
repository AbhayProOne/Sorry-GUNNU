export interface PeaceOffering {
  id: string;
  title: string;
  timing: string;
  description: string;
}

export const PEACE_OFFERINGS: PeaceOffering[] = [
  {
    id: 'coffee-date',
    title: 'Coffee & Dessert Date',
    timing: 'Jab tum bolo',
    description: 'Tumhari fav coffee aur dessert meri taraf se—no phone, sirf tum aur main.',
  },
  {
    id: 'long-hug',
    title: 'Ek Tight Jadoo Ki Jhappi',
    timing: 'Milte hi',
    description: 'Koi bahana nahi, bas ek pyaari si hug jab tak tumhara gussa pighal na jaaye.',
  },
  {
    id: 'movie-night',
    title: 'Cozy Movie Night',
    timing: 'Is weekend',
    description: 'Movie aur snacks tumhare choice ke, main bas tumhare saath baithunga.',
  },
  {
    id: 'roses-note',
    title: 'Fresh Roses & Cute Note',
    timing: 'Jaldi hi',
    description: 'Sirf screen pe sorry kaafi nahi—tumhe real flowers aur pyaar bhi chahiye.',
  },
];

export interface ApologyFlowState {
  isModalOpen: boolean;
  hugCount: number;
  forgiven: boolean;
  selectedOfferingIds: string[];
  postscriptRevealed: boolean;
}

export function createInitialApologyState(): ApologyFlowState {
  return {
    isModalOpen: false,
    hugCount: 0,
    forgiven: false,
    selectedOfferingIds: [],
    postscriptRevealed: false,
  };
}

export function togglePeaceOffering(selectedIds: string[], offeringId: string): string[] {
  const isKnown = PEACE_OFFERINGS.some((item) => item.id === offeringId);
  if (!isKnown) {
    return selectedIds;
  }
  if (selectedIds.includes(offeringId)) {
    return selectedIds.filter((id) => id !== offeringId);
  }
  return [...selectedIds, offeringId];
}

export function getSelectedOfferings(selectedIds: string[]): PeaceOffering[] {
  return PEACE_OFFERINGS.filter((item) => selectedIds.includes(item.id));
}

export function formatOfferingSummary(selectedIds: string[]): string {
  const chosen = getSelectedOfferings(selectedIds);
  if (chosen.length === 0) {
    return 'Jo pasand ho choose karo—chaaro select karogi toh aur accha lagega.';
  }
  if (chosen.length === PEACE_OFFERINGS.length) {
    return `Chaaro treats pakke! Sab kuch tumhare liye ready hai.`;
  }
  const names = chosen.map((item) => item.title).join(', ');
  return `${chosen.length} selected: ${names}.`;
}

export function getHugResponseMessage(hugCount: number): string {
  if (hugCount <= 0) {
    return 'Apna time lo jaan. Main bas yahin hoon, dil se sorry aur tumhari smile ka wait kar raha hoon.';
  }
  if (hugCount === 1) {
    return 'Ek pyaari si sorry hug bhej di! Promise, ab kabhi aisa bekaar mazaak nahi karunga.';
  }
  if (hugCount === 2) {
    return 'Do tight hugs aur ek forehead kiss. Tum mere liye sab kuch ho yaar.';
  }
  return `${hugCount} big sorry hugs bhej chuka hoon—jab tak tum smile nahi karti, rukunga nahi!`;
}

export function openRegretModal(state: ApologyFlowState): ApologyFlowState {
  return { ...state, isModalOpen: true };
}

export function closeRegretModal(state: ApologyFlowState): ApologyFlowState {
  return { ...state, isModalOpen: false };
}

export function sendExtraHug(state: ApologyFlowState): ApologyFlowState {
  return {
    ...state,
    hugCount: state.hugCount + 1,
    forgiven: false,
  };
}

export function acceptApology(state: ApologyFlowState): ApologyFlowState {
  return {
    ...state,
    forgiven: true,
    hugCount: Math.max(1, state.hugCount),
  };
}

export function togglePostscript(state: ApologyFlowState): ApologyFlowState {
  return {
    ...state,
    postscriptRevealed: !state.postscriptRevealed,
  };
}
