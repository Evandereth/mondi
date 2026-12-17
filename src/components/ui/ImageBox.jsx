export default function ImageBox({ src, alt = "", className = "", children }) {
  return (
    <div className={`relative overflow-hidden bg-black ${className}`}>
      {src ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : null}
      {children}
    </div>
  );
}