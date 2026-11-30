"use client";

import { useState } from "react";
import { assetPath } from "@/lib/assets";

export interface ProjectSlide {
  src: string;
  alt: string;
  maxHeight?: string;
}

export interface ProjectCardProps {
  title: string;
  description: string;
  slides: ProjectSlide[];
}

export default function ProjectCard({
  title,
  description,
  slides,
}: ProjectCardProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  };

  const activeSlide = slides[currentIndex];

  return (
    <div className="bg-blue-950 p-6 rounded-lg shadow-lg hover:shadow-xl transition duration-300">
      <h3 className="text-2xl font-semibold text-white mb-4">{title}</h3>
      <div className="slideshow-container rounded-lg border-white border-solid border-10">
        <div key={activeSlide.src} className="fade">
          <div className="numbertext">
            {currentIndex + 1} / {slides.length}
          </div>
          <img
            src={assetPath(activeSlide.src)}
            alt={activeSlide.alt}
            style={{
              width: "100%",
              ...(activeSlide.maxHeight ? { maxHeight: activeSlide.maxHeight } : {}),
            }}
          />
        </div>

        <button
          type="button"
          className="prev"
          onClick={handlePrev}
          aria-label="Imagen anterior"
        >
          ❮
        </button>
        <button
          type="button"
          className="next"
          onClick={handleNext}
          aria-label="Siguiente imagen"
        >
          ❯
        </button>
      </div>
      <br />

      <div className="text-center">
        {slides.map((slide, idx) => (
          <button
            key={slide.src}
            type="button"
            className={`dot ${idx === currentIndex ? "active" : ""}`}
            onClick={() => setCurrentIndex(idx)}
            aria-label={`Ir a imagen ${idx + 1}`}
          />
        ))}
      </div>

      <p className="mt-2 text-white">{description}</p>
    </div>
  );
}
