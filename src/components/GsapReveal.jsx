"use client";
import React from "react";
import Reveal from "@/components/Reveal";

// Kept so existing pages don't change. It reveals on scroll without GSAP, so
// content can't get stuck invisible if animation frames are throttled.
const GsapReveal = ({ children, delay = 0 }) => (
  <Reveal delay={Math.min(delay, 0.3) * 1000}>{children}</Reveal>
);

export default GsapReveal;
