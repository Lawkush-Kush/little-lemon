/** Simple text-and-lemon logo. Replace with the official course logo if you have it. */
export default function Logo() {
  return (
    <span className="logo">
      <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
        <ellipse cx="16" cy="17" rx="13" ry="10" fill="#F4CE14" transform="rotate(-30 16 17)" />
        <path d="M18 7c2-5 7-6 11-4-2 4-6 6-11 4z" fill="#6f8f83" />
      </svg>
      Little Lemon
    </span>
  );
}
