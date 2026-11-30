import React, { useState } from 'react';
import { Compass } from 'lucide-react';

interface MediaImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackTitle?: string;
  wrapperClassName?: string;
}

export const MediaImage: React.FC<MediaImageProps> = ({
  src,
  alt,
  className = '',
  wrapperClassName = '',
  fallbackTitle,
  ...rest
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#E9E2D7] text-[#8C7964] p-6 text-center border border-[#8C7964]/20 ${wrapperClassName} ${className}`}
        role="img"
        aria-label={alt || fallbackTitle || 'Architectural interior visual'}
      >
        <Compass className="w-6 h-6 mb-3 opacity-70" strokeWidth={1.25} aria-hidden="true" />
        <span className="font-serif text-lg text-[#20201D]/80 tracking-wide">
          {fallbackTitle || alt || 'Varsha Interiors'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      {...rest}
    />
  );
};
