const icons = {
  energy: (
    <>
      <path d="M12 3s-6.5 7-6.5 12.5a6.5 6.5 0 1 0 13 0C18.5 10 12 3 12 3Z" />
      <path d="M9.5 16a2.5 2.5 0 0 0 2.5 2.5" />
    </>
  ),
  construction: (
    <>
      <path d="M4 21h16M6 21V8l6-4 6 4v13M9 21v-6h6v6" />
      <path d="M9 10h.01M12 10h.01M15 10h.01" />
    </>
  ),
  supply: (
    <>
      <path d="m3 7 9-4 9 4v10l-9 4-9-4V7Z" />
      <path d="m3.5 7.2 8.5 4.3 8.5-4.3M12 11.5V21" />
    </>
  ),
};

export default function ServiceIcon({ type, className = "h-6 w-6" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {icons[type]}
    </svg>
  );
}
