interface LogoEmblemProps {
  size?: number;
}

export function LogoEmblem({ size = 34 }: LogoEmblemProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
      style={{ display: 'inline-block', flexShrink: 0 }}
    >
      <circle
        cx="32"
        cy="32"
        r="29"
        stroke="currentColor"
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M32 14c4 6 6 11 6 15a6 6 0 1 1-12 0c0-4 2-9 6-15Z"
        fill="#158052"
        stroke="currentColor"
        strokeWidth="1.4"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M17 28c6 1 10.5 3.2 12.5 7a5.8 5.8 0 0 1-8 7.5C18.5 39.5 17.5 34.5 17 28ZM47 28c-6 1-10.5 3.2-12.5 7a5.8 5.8 0 0 0 8 7.5c3-3 4-8 4.5-14.5Z"
        fill="#158052"
        stroke="currentColor"
        strokeWidth="1.4"
        vectorEffect="non-scaling-stroke"
      />
      <circle cx="32" cy="34" r="4" fill="#7CB342" />
    </svg>
  );
}

export default LogoEmblem;
