"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Vidéo de fond du bandeau : muette, en boucle, avec un bouton pause.
 * Elle ne démarre pas seule si le visiteur a demandé moins d'animations.
 * Fichiers dans /public/video. Source : Pexels n° 7255101, licence gratuite.
 */
export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    video.muted = true;
    video.play().catch(() => {
      // Lecture automatique refusée par le navigateur : l'image fixe reste affichée.
    });
  }, []);

  const toggle = () => {
    const video = ref.current;
    if (video?.paused) {
      video.play().catch(() => {});
    } else {
      video?.pause();
    }
  };

  return (
    <>
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="metadata"
        poster="/video/accueil.jpg"
        aria-hidden="true"
        tabIndex={-1}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        className="settle absolute inset-0 size-full object-cover object-[82%_50%] md:object-[60%_50%]"
      >
        <source src="/video/accueil-mobile.mp4" type="video/mp4" media="(max-width: 767px)" />
        <source src="/video/accueil.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-linear-to-t from-black via-black/45 via-45% to-black/35" />
      <div className="absolute inset-0 bg-linear-to-r from-black/65 to-transparent to-60%" />
      <button
        type="button"
        onClick={toggle}
        aria-label={isPlaying ? "Mettre la vidéo en pause" : "Lire la vidéo"}
        className="absolute top-[94px] right-5 z-10 grid size-11 cursor-pointer place-items-center rounded-full border border-white/40 bg-black/40 text-white transition-colors hover:bg-black/70 lg:top-auto lg:right-[30px] lg:bottom-[130px]"
      >
        <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true">
          <path d={isPlaying ? "M7 5h3.500v14H7zM13.500 5H17v14h-3.500z" : "M8 5l11 7-11 7z"} />
        </svg>
      </button>
    </>
  );
}
