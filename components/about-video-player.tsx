"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";

export default function AboutVideoPlayer() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlayClick = () => {
    const video = videoRef.current;
    if (!video) return;
    video.play().catch(() => {
      // Browser may block programmatic play in rare cases; native controls remain active
    });
  };

  return (
    <div className="relative rounded-xl overflow-hidden shadow-xl bg-black aspect-video">
      <video
        ref={videoRef}
        className="w-full h-full object-cover"
        controls
        preload="metadata"
        playsInline
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
      >
        <source src="/images/aboutpage/about_video.mp4#t=22" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {!isPlaying && (
        <button
          type="button"
          onClick={handlePlayClick}
          aria-label="Play SkillKwiz introduction video"
          className="absolute inset-0 flex items-center justify-center bg-black/15 hover:bg-black/25 transition-colors cursor-pointer group"
        >
          <span className="w-20 h-20 rounded-full bg-[#00418d]/90 group-hover:bg-[#f73e5d] flex items-center justify-center shadow-2xl transition-all group-hover:scale-105">
            <Play className="w-9 h-9 text-white fill-white ml-1" />
          </span>
        </button>
      )}
    </div>
  );
}
