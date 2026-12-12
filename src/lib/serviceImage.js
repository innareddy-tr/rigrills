// Local fallbacks for service images. The database points service images at
// images.reddyantibirdsolutions.com; when that host is unreachable the cards
// fall back to the copies shipped in /public so they never render broken.
const FALLBACKS = [
  { match: /grill/i, src: "/images/ourspecialization/invinsible_grills.png" },
  { match: /bird/i, src: "/images/ourspecialization/bird_safety_net.png" },
  { match: /hanger|cloth|ceiling/i, src: "/images/ourspecialization/cloth_hangers.png" },
  { match: /cricket/i, src: "/images/ourspecialization/cricket_nets.png" },
  { match: /balcony|safety/i, src: "/images/ourspecialization/balcony_safety_nets.png" },
];

export function serviceFallbackImage(service) {
  const key = `${service?.slug || ""} ${service?.title || ""}`;
  return FALLBACKS.find((f) => f.match.test(key))?.src || "/images/site/services-hero.png";
}

// onError handler for <img>: swap to the local fallback once.
export function handleServiceImageError(e, service) {
  const img = e.currentTarget;
  if (img.dataset.fallback) return;
  img.dataset.fallback = "1";
  img.src = serviceFallbackImage(service);
}
