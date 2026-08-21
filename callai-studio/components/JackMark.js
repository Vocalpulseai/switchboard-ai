export default function JackMark({ size = 22 }) {
  return (
    <svg
      className="jack-mark"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10.5" stroke="var(--amber)" strokeWidth="1.4" />
      <circle cx="12" cy="12" r="4.5" fill="var(--amber)" />
      <path d="M12 1.5V4.5" stroke="var(--wire)" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M12 19.5V22.5" stroke="var(--wire)" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}
