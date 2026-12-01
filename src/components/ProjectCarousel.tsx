"use client";

import { useRef, useState } from "react";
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
  technologies: string[];
}

const SWIPE_THRESHOLD_PX = 40;

export default function ProjectCard({
  title,
  description,
  slides,
  technologies,
}: ProjectCardProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);
  const startXRef = useRef<number | null>(null);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button")) return;
    startXRef.current = e.clientX;
    setIsDragging(true);
    setDragOffset(0);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || startXRef.current === null) return;
    setDragOffset(e.clientX - startXRef.current);
  };

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || startXRef.current === null) return;
    const dx = e.clientX - startXRef.current;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    startXRef.current = null;
    setIsDragging(false);
    setDragOffset(0);

    if (dx <= -SWIPE_THRESHOLD_PX) {
      handleNext();
    } else if (dx >= SWIPE_THRESHOLD_PX) {
      handlePrev();
    }
  };

  const activeSlide = slides[currentIndex];

  return (
    <div className="w-full perspective-1000">
      <div
        className={`grid transform-style-3d transition-transform duration-500 ease-in-out ${
          isFlipped ? "rotate-y-180" : ""
        }`}
      >
        {/* Cara frontal */}
        <div
          className={`col-start-1 row-start-1 backface-hidden bg-blue-950 p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col justify-between ${
            isFlipped ? "pointer-events-none" : ""
          }`}
        >
          <div>
            <h3 className="text-2xl font-semibold text-white mb-4">{title}</h3>
            <div
              className="slideshow-container rounded-lg border-white border-solid border-10 overflow-hidden touch-pan-y select-none cursor-grab active:cursor-grabbing"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={finishDrag}
              onPointerCancel={finishDrag}
            >
              <div
                key={activeSlide.src}
                className="fade"
                style={{
                  transform: `translateX(${dragOffset}px)`,
                  transition: isDragging ? "none" : "transform 0.2s ease-out",
                }}
              >
                <div className="numbertext">
                  {currentIndex + 1} / {slides.length}
                </div>
                <img
                  src={assetPath(activeSlide.src)}
                  alt={activeSlide.alt}
                  draggable={false}
                  style={{
                    width: "100%",
                    ...(activeSlide.maxHeight
                      ? { maxHeight: activeSlide.maxHeight }
                      : {}),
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

          <div className="mt-5 pt-4 border-t border-white/10">
            <button
              type="button"
              onClick={() => setIsFlipped(true)}
              className="w-full py-2.5 px-4 rounded-full bg-white/10 hover:bg-sky-500 text-sky-400 hover:text-blue-950 font-semibold text-sm transition-colors duration-200 cursor-pointer flex items-center justify-center gap-2"
            >
              <span>Ver tecnologías</span>
              <span aria-hidden="true">↻</span>
            </button>
          </div>
        </div>

        {/* Cara trasera */}
        <div
          className={`col-start-1 row-start-1 backface-hidden rotate-y-180 bg-blue-950 p-6 rounded-lg shadow-lg border border-sky-500/30 flex flex-col justify-between ${
            !isFlipped ? "pointer-events-none" : ""
          }`}
        >
          <div>
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-sky-400 mb-2">
              Stack tecnológico
            </span>
            <h3 className="text-2xl font-semibold text-white mb-6">{title}</h3>

            <div className="flex flex-wrap gap-2.5">
              {technologies.map((tech) => (
                <span
                  key={tech}
                  className="bg-blue-900/70 border border-sky-500/35 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-sm"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-white/10">
            <button
              type="button"
              onClick={() => setIsFlipped(false)}
              className="w-full py-2.5 px-4 rounded-full bg-sky-500 hover:bg-sky-400 text-blue-950 font-bold text-sm transition-colors duration-200 cursor-pointer flex items-center justify-center gap-2"
            >
              <span aria-hidden="true">←</span>
              <span>Volver al proyecto</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
