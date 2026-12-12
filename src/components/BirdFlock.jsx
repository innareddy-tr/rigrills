import React from "react";

// Rollers that cross the sky behind the grill cables. `top` is a share of the hero's height.
const flying = [
  { width: "w-36 sm:w-60", top: "4%", duration: 24, delay: -5 },
  { width: "w-20 sm:w-28", top: "56%", duration: 34, delay: -26, far: true },
];

export default function BirdFlock({ className = "" }) {
  return (
    <div aria-hidden="true" className={`overflow-hidden ${className}`}>
      {flying.map((bird, i) => (
        <div
          key={i}
          className="bird-cross absolute left-0 w-full"
          style={{ top: bird.top, animationDuration: `${bird.duration}s`, animationDelay: `${bird.delay}s` }}
        >
          <div className={`bird-bob ${bird.width}`} style={{ animationDelay: `${-i * 0.9}s` }}>
            {/* The wing-beat frames face left, so they are flipped to fly right. */}
            <div
              className={`bird-flap -scale-x-100 ${bird.far ? "opacity-80 blur-[1px]" : "drop-shadow-lg"}`}
              style={{ animationDelay: `${-i * 0.37}s` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
