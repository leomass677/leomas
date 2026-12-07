import React, { useState, useEffect } from "react";
import { useSafeReducedMotion } from "../utils/motionVariants";

const ImageWithSkeleton = ({
  src,
  alt,
  wrapperClassName = "",
  imgClassName = "",
  skeletonClassName = "",
  loading = "lazy",
  decoding = "async",
  sources = null,
  srcSet = undefined,
  sizes = undefined,
  ...props
}) => {
  const [loaded, setLoaded] = useState(false);
  const [hidePlaceholder, setHidePlaceholder] = useState(false);
  const reduce = useSafeReducedMotion();

  // Keep the skeleton mounted briefly after load so it can fade out
  useEffect(() => {
    if (loaded) {
      const t = setTimeout(() => setHidePlaceholder(true), 380);
      return () => clearTimeout(t);
    }
    setHidePlaceholder(false);
  }, [loaded]);

  // Skip fade entirely for eager images or when reduced motion is on
  const skipFade = loading === "eager" || reduce;
  const imgOpacity = skipFade ? 1 : loaded ? 1 : 0;
  const skeletonOpacity = skipFade ? 0 : loaded ? 0 : 1;
  const imgTransition = skipFade ? "none" : "opacity 0.38s ease-out";
  const skeletonTransition = skipFade ? "none" : "opacity 0.35s ease-in-out";

  const imgProps = {
    src,
    srcSet,
    sizes,
    alt,
    loading,
    decoding,
    onLoad: () => setLoaded(true),
    onError: () => setLoaded(true), // show broken state rather than stuck skeleton
    style: { opacity: imgOpacity, transition: imgTransition },
    className: `block w-full ${imgClassName}`,
    ...props,
  };

  return (
    <div className={`relative overflow-hidden ${wrapperClassName}`}>
      {!hidePlaceholder && (
        <div
          className={`absolute inset-0 rounded-md ${!loaded ? "animate-pulse" : ""} ${skeletonClassName}`}
          style={{
            opacity: skeletonOpacity,
            transition: skeletonTransition,
            pointerEvents: "none",
            backgroundRepeat: "no-repeat",
            backgroundSize: "cover",
          }}
          aria-hidden="true"
        />
      )}

      {sources && Array.isArray(sources) && sources.length > 0 ? (
        <picture>
          {sources.map((s, i) => (
            <source key={i} srcSet={s.srcSet} type={s.type} media={s.media} />
          ))}
          <img {...imgProps} />
        </picture>
      ) : (
        <img {...imgProps} />
      )}
    </div>
  );
};

export default ImageWithSkeleton;
