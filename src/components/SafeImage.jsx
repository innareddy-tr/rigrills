"use client";
import Image from "next/image";
import { useState } from "react";
import { serviceFallbackImage } from "@/lib/serviceImage";

// next/image that swaps to a local image when the remote one fails to load
// (e.g. the uploads host is unreachable). The fallback is picked from the alt
// text unless one is passed explicitly.
export default function SafeImage({ src, fallback, alt = "", ...props }) {
  const fb = fallback || serviceFallbackImage({ title: alt });
  const [failedSrc, setFailedSrc] = useState(null);
  const current = !src || failedSrc === src ? fb : src;

  return (
    <Image
      {...props}
      alt={alt}
      src={current}
      onError={() => {
        if (current !== fb) setFailedSrc(src);
      }}
    />
  );
}
