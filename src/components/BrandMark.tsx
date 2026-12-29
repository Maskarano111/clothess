interface BrandMarkProps {
  light?: boolean;
}

export function BrandMark({ light = true }: BrandMarkProps) {
  const textColor = light ? 'text-white' : 'text-[#120612]';
  const accentColor = light ? '#E0115F' : '#E0115F';
  const goldColor = '#D4AF37';

  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 sm:gap-2.5">
      <svg
        width="28"
        height="28"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="h-6 w-6 shrink-0 sm:h-7 sm:w-7"
      >
        <path
          d="M6 31V15C6 8.373 11.373 3 18 3C24.627 3 30 8.373 30 15V31"
          stroke={goldColor}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M11.5 24.5C15.5 24.5 18 22.8 20.4 18.8C21.4 17.1 22.7 16.4 24.4 16.8L25.5 17.1C24.2 19.6 24.3 22.2 24.6 26.8M11.5 24.5H20.8M11.5 24.5C10.5 24.5 10 23.6 10.6 22.8C12.8 20.1 15.8 18.4 19.6 14.5"
          stroke={accentColor}
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="18" cy="9.2" r="1.4" fill={goldColor} />
      </svg>
      <span className={`font-serif text-lg font-semibold tracking-tight sm:text-xl ${textColor}`}>
        <span className="italic font-bold text-[#FF4DA6]">Frem&apos;s</span>{' '}
        <span className="tracking-normal">Exclusives</span>
      </span>
    </span>
  );
}
