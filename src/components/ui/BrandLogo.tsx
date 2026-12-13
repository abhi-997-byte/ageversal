export function BrandLogo({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="20"
        cy="20"
        r="14.5"
        stroke="currentColor"
        strokeOpacity="0.22"
        strokeWidth="1.4"
      />
      <ellipse
        cx="20"
        cy="20"
        rx="17.5"
        ry="6.8"
        transform="rotate(-28 20 20)"
        className="stroke-[#B58B4C] dark:stroke-[#F5C451]"
        strokeWidth="1.5"
      />
      <path
        d="M20 11.5V20L25.5 23.2"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="33" cy="13.2" r="2.3" className="fill-[#B58B4C] dark:fill-[#F5C451]" />
      <circle cx="20" cy="20" r="1.8" fill="currentColor" />
    </svg>
  );
}
