'use client';

import React, { useEffect, useState } from 'react';
import { idbResolveMediaUrl, isVideoUrl } from '@/lib/clientDb';

interface MediaDisplayProps {
  src: string;
  alt: string;
  className?: string;
  controls?: boolean;
  autoPlay?: boolean;
  muted?: boolean;
  loop?: boolean;
}

export default function MediaDisplay({
  src,
  alt,
  className = 'w-full h-full object-contain',
  controls = true,
  autoPlay = false,
  muted = true,
  loop = false,
}: MediaDisplayProps) {
  const [resolvedSrc, setResolvedSrc] = useState<string>(() =>
    src && !src.startsWith('idb-media://') ? src : ''
  );

  useEffect(() => {
    let active = true;
    if (!src) {
      setResolvedSrc('/images/spec-100g-powder-box.jpg');
      return;
    }
    if (!src.startsWith('idb-media://')) {
      setResolvedSrc(src);
      return;
    }
    idbResolveMediaUrl(src).then((url) => {
      if (active) setResolvedSrc(url);
    });
    return () => {
      active = false;
    };
  }, [src]);

  if (!resolvedSrc) {
    return <div className="w-full h-full bg-slate-100 animate-pulse" />;
  }

  if (isVideoUrl(src) || isVideoUrl(resolvedSrc)) {
    return (
      <video
        src={resolvedSrc}
        controls={controls}
        autoPlay={autoPlay}
        muted={muted}
        loop={loop}
        playsInline
        className={className}
      />
    );
  }

  return <img src={resolvedSrc} alt={alt} className={className} />;
}
