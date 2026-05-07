import { memo } from 'react';

function withUnsplashWidth(src, width) {
  const url = new URL(src);
  url.searchParams.set('w', `${width}`);
  return url.toString();
}

function OptimizedImage({
  alt,
  decoding = 'async',
  fetchPriority = 'auto',
  loading = 'lazy',
  priority = false,
  responsiveWidths = null,
  sizes,
  src,
  srcSet,
  ...props
}) {
  const isUnsplashImage = typeof src === 'string' && src.includes('images.unsplash.com');
  const normalizedDecoding = priority ? 'async' : decoding;
  const normalizedLoading = priority ? 'eager' : loading;
  const normalizedFetchPriority = priority ? 'high' : fetchPriority;
  const normalizedSrcSet =
    srcSet ??
    (isUnsplashImage && Array.isArray(responsiveWidths) && responsiveWidths.length
      ? responsiveWidths.map((width) => `${withUnsplashWidth(src, width)} ${width}w`).join(', ')
      : undefined);

  return (
    <img
      alt={alt}
      decoding={normalizedDecoding}
      fetchPriority={normalizedFetchPriority}
      loading={normalizedLoading}
      sizes={normalizedSrcSet ? sizes : undefined}
      src={src}
      srcSet={normalizedSrcSet}
      {...props}
    />
  );
}

export default memo(OptimizedImage);
