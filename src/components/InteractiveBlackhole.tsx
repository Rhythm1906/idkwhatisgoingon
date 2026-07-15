import React from "react";

export default function InteractiveBlackhole() {
  return (
    <iframe
      src="/blackhole.html"
      className="absolute inset-0 w-full h-full border-0 z-0 select-none bg-black"
      style={{ pointerEvents: "auto" }}
      title="Interactive Realistic Blackhole"
    />
  );
}

