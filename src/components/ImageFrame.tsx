import { useState } from 'react';
import { Monitor } from 'lucide-react';
import { SITE_IMAGES, SiteImageKey } from '../config/company';

interface ImageFrameProps {
  imageKey: SiteImageKey;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: 'lazy' | 'eager';
}

export function ImageFrame({
  imageKey,
  alt,
  className = '',
  imgClassName = '',
  loading = 'lazy',
}: ImageFrameProps) {
  const [failed, setFailed] = useState(false);
  const src = SITE_IMAGES[imageKey];

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#F0F9FF] text-[#0B1F3A] border border-[#DDE7F2] ${className}`}
        role="img"
        aria-label={alt}
      >
        <Monitor className="w-8 h-8 text-[#0284C7] mb-2" strokeWidth={1.5} />
        <span className="text-xs text-[#4A5D7A] text-center px-4 max-w-[240px]">{alt}</span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#F0F9FF] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover transition-transform duration-300 ease-out ${imgClassName}`}
      />
    </div>
  );
}
