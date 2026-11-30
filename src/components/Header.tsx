interface HeaderProps {
  onOpenRegretModal: () => void;
  forgiven: boolean;
}

export function Header({ onOpenRegretModal, forgiven }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#E8D5CF] bg-[#FDF8F5]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-4">
        <a
          href="#top"
          className="font-serif text-xl font-semibold tracking-tight text-[#2A181B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E2A4B]"
        >
          Sirf Tumhare Liye
        </a>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#6E4E55]"
        >
          <a
            href="#letter"
            className="transition-colors duration-200 hover:text-[#2A181B] hover:underline underline-offset-4 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E2A4B]"
          >
            Mera Sorry
          </a>
          <a
            href="#promises"
            className="transition-colors duration-200 hover:text-[#2A181B] hover:underline underline-offset-4 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E2A4B]"
          >
            Mere Vaade
          </a>
          <a
            href="#offerings"
            className="transition-colors duration-200 hover:text-[#2A181B] hover:underline underline-offset-4 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E2A4B]"
          >
            Treats
          </a>
          <a
            href="#regret"
            className="transition-colors duration-200 hover:text-[#2A181B] hover:underline underline-offset-4 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E2A4B]"
          >
            Dil Ki Baat
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenRegretModal}
            className="rounded-full bg-[#9E2A4B] px-5 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:bg-[#82203C] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E2A4B]"
          >
            {forgiven ? 'Phir Se Padho' : 'Dil Ki Baat'}
          </button>
        </div>
      </div>
    </header>
  );
}
