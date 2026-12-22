import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackLabel: string;
  className?: string;
}

export function ResilientImage({
  src,
  alt,
  fallbackLabel,
  className = '',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#E2F1EA] text-[#245746] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <i className="fa-solid fa-paw text-2xl opacity-60 mb-2" aria-hidden="true" />
        <span className="font-display text-sm text-[#242029] opacity-80">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
