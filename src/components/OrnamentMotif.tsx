export function BotanicalDivider({ className = '' }: { className?: string }) {
  return (
    <div
      className={`flex items-center justify-center gap-4 text-[#8B5E34] ${className}`}
      aria-hidden="true"
    >
      <span className="h-px flex-1 max-w-28 bg-[#DFD7CA]" />
      <svg
        width="36"
        height="20"
        viewBox="0 0 36 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 opacity-80"
      >
        <path
          d="M18 2C19.5 6 22.5 8.5 27 10C22.5 11.5 19.5 14 18 18C16.5 14 13.5 11.5 9 10C13.5 8.5 16.5 6 18 2Z"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <circle cx="18" cy="10" r="1.5" fill="currentColor" />
        <path
          d="M2 10H7M29 10H34"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </svg>
      <span className="h-px flex-1 max-w-28 bg-[#DFD7CA]" />
    </div>
  );
}

export function JavaneseArchCorner({ className = '' }: { className?: string }) {
  return (
    <svg
      width="44"
      height="44"
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M2 42V18C2 9.16344 9.16344 2 18 2H42"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M8 42V20C8 13.3726 13.3726 8 20 8H42"
        stroke="currentColor"
        strokeWidth="0.75"
        strokeOpacity="0.55"
      />
    </svg>
  );
}
