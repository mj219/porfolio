"use client";

import { useCallback, useState } from "react";

interface ProfileImageProps {
  alt: string;
  className?: string;
  fallbackClassName?: string;
}

const PROFILE_PATHS = ["/profile.jpg", "/profile.png", "/profile.jpeg"];

export function ProfileImage({
  alt,
  className = "",
  fallbackClassName = "",
}: ProfileImageProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [hasError, setHasError] = useState(false);

  const handleError = useCallback(() => {
    if (currentIndex < PROFILE_PATHS.length - 1) {
      setCurrentIndex((i) => i + 1);
    } else {
      setHasError(true);
    }
  }, [currentIndex]);

  if (hasError) {
    return (
      <div
        className={`flex h-full w-full items-center justify-center bg-[var(--muted-bg)] font-display text-2xl font-semibold text-[var(--accent)] sm:text-3xl ${fallbackClassName}`}
        aria-hidden
      >
        MJC
      </div>
    );
  }

  return (
    <img
      src={PROFILE_PATHS[currentIndex]}
      alt={alt}
      className={`h-full w-full object-cover ${className}`.trim()}
      onError={handleError}
    />
  );
}
