import React, { useState } from 'react';

/**
 * Utility to extract clean Unsplash URL parameters
 */
export function getOptimizedUrl(url, width = 600, quality = 75) {
  if (!url) return '';
  if (!url.includes('images.unsplash.com')) return url;
  const base = url.split('?')[0];
  return `${base}?auto=format&fit=crop&w=${width}&q=${quality}`;
}

export function getSrcSet(url) {
  if (!url || !url.includes('images.unsplash.com')) return undefined;
  const base = url.split('?')[0];
  return `${base}?auto=format&fit=crop&w=320&q=70 320w, ${base}?auto=format&fit=crop&w=540&q=75 540w, ${base}?auto=format&fit=crop&w=800&q=80 800w, ${base}?auto=format&fit=crop&w=1200&q=82 1200w`;
}

export function getBlurPlaceholder(url) {
  if (!url || !url.includes('images.unsplash.com')) return '';
  const base = url.split('?')[0];
  return `${base}?auto=format&fit=crop&w=30&q=20&blur=20`;
}

/**
 * Progressive, lazy-loaded responsive image with blurred low-res placeholder
 */
export default function OptimizedImage({
  src,
  alt = '',
  className = '',
  sizes = '(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 400px',
  width = 600,
  quality = 75,
  priority = false,
  aspectRatio = 'aspect-[16/11]',
  objectFit = 'object-cover',
  onLoad,
  onClick
}) {
  const [loaded, setLoaded] = useState(false);

  const blurUrl = getBlurPlaceholder(src);
  const optimizedSrc = getOptimizedUrl(src, width, quality);
  const srcSet = getSrcSet(src);

  return (
    <div 
      className={`relative overflow-hidden bg-[#F4F6F9] ${aspectRatio} ${className}`}
      onClick={onClick}
    >
      {/* Blurred Low-Quality Placeholder */}
      {blurUrl && (
        <img
          src={blurUrl}
          alt=""
          aria-hidden="true"
          className={`absolute inset-0 w-full h-full ${objectFit} filter blur-md scale-110 transition-opacity duration-500 pointer-events-none ${
            loaded ? 'opacity-0' : 'opacity-100'
          }`}
        />
      )}

      {/* High-Quality Progressive Image */}
      <img
        src={optimizedSrc}
        srcSet={srcSet}
        sizes={sizes}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        onLoad={() => {
          setLoaded(true);
          if (onLoad) onLoad();
        }}
        className={`relative z-1 w-full h-full ${objectFit} transition-all duration-500 ${
          loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-102'
        }`}
      />
    </div>
  );
}
