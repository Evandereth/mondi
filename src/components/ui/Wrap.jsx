export default function Wrap({ children, className = "" }) {
  return <div className={`mx-auto max-w-6xl px-5 ${className}`}>{children}</div>;
}