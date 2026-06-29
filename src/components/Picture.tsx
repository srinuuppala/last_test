type PictureProps = {
  /** AVIF source (smallest). */
  avif: string;
  /** WebP source (broad support). */
  webp: string;
  /** JPG/PNG fallback for older browsers. */
  fallback: string;
  alt: string;
  className?: string;
  loading?: "lazy" | "eager";
  fetchPriority?: "high" | "low" | "auto";
  /** Intrinsic dimensions — set both to reserve space and avoid layout shift. */
  width?: number;
  height?: number;
};

/**
 * Serves AVIF → WebP → JPG via <picture> so modern browsers download the
 * smallest format while older ones still get a working image. Always pass
 * width/height to keep CLS at zero.
 */
const Picture = ({
  avif,
  webp,
  fallback,
  alt,
  className,
  loading = "lazy",
  fetchPriority = "auto",
  width,
  height,
}: PictureProps) => (
  <picture>
    <source srcSet={avif} type="image/avif" />
    <source srcSet={webp} type="image/webp" />
    <img
      src={fallback}
      alt={alt}
      className={className}
      loading={loading}
      fetchPriority={fetchPriority}
      decoding="async"
      width={width}
      height={height}
    />
  </picture>
);

export default Picture;
