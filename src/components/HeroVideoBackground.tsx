"use client";

import { useEffect, useState } from "react";

const trailerClips = [
  {
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    poster:
      "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=1920&q=80",
  },
  {
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    poster:
      "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1920&q=80",
  },
  {
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4#t=120",
    poster:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1920&q=80",
  },
  {
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4#t=45",
    poster:
      "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=1920&q=80",
  },
];

export function HeroVideoBackground() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % trailerClips.length);
    }, 5500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {trailerClips.map((clip, index) => {
        const isActive = index === activeIndex;
        return (
          <video
            key={clip.src}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster={clip.poster}
            className={`absolute inset-0 h-full w-full scale-105 object-cover transition-opacity duration-1000 ${
              isActive ? "opacity-55" : "opacity-0"
            }`}
          >
            <source src={clip.src} type="video/mp4" />
          </video>
        );
      })}
      {/* Streaming-style left + bottom cinema vignette */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/60" />
    </div>
  );
}
