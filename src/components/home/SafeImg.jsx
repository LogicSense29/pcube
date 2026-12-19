import { useState } from "react";

// Renders an image, or a branded gradient placeholder when the file is
// missing (so the layout works before the real assets are dropped into /public/home).
function SafeImg({ src, alt = "", className = "", fallbackLabel }) {
  const [failed, setFailed] = useState(!src);
  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`bg-gradient-to-br from-primary via-dark to-black flex items-center justify-center text-white/30 text-5xl font-bold ${className}`}>
        {fallbackLabel}
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export default SafeImg;
