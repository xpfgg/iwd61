import React from "react";
import { GifImage } from "./GifImage";

export const Hero: React.FC = () => {
  return (
    <header className="min-h-[90vh] flex flex-col justify-center items-center text-center px-6 py-12 relative bg-[#4285F4] overflow-hidden">
      {/* Decorative Icons */}

      {/* Top Left - Neural Network */}
      <div className="absolute top-10 left-10 md:top-20 md:left-20 animate-pulse">
        <GifImage
          src="/Neural Network_Blue.gif"
          alt="Neural Network"
          className="w-32 h-32 md:w-48 md:h-48 lg:w-64 lg:h-64 object-contain mix-blend-multiply"
        />
      </div>

      {/* Top Right - Stars */}
      <div
        className="absolute top-10 right-10 md:top-24 md:right-32 animate-bounce"
        style={{ animationDuration: "3s" }}
      >
        <GifImage
          src="/Star_Blue.gif"
          alt="Stars"
          className="w-28 h-28 md:w-40 md:h-40 lg:w-48 lg:h-48 object-contain mix-blend-multiply"
        />
      </div>

      {/* Bottom Left - Matrix */}
      <div className="absolute bottom-10 left-10 md:bottom-20 md:left-24 rotate-[-10deg]">
        <GifImage
          src="/Matrix_Blue.gif"
          alt="Matrix"
          className="w-40 h-40 md:w-56 md:h-56 lg:w-72 lg:h-72 object-contain mix-blend-multiply"
        />
      </div>

      {/* Bottom Right - Atom & Phone Heart */}
      <div className="absolute bottom-10 right-10 md:bottom-20 md:right-20 flex gap-4 items-center">
        <GifImage
          src="/Phone Heart_Blue.gif"
          alt="Phone Heart"
          className="w-28 h-28 md:w-40 md:h-40 lg:w-48 lg:h-48 object-contain mix-blend-multiply"
        />
        <GifImage
          src="/Atom_Blue.gif"
          alt="Atom"
          className="w-32 h-32 md:w-48 md:h-48 lg:w-56 lg:h-56 object-contain mix-blend-multiply animate-spin-slow"
        />
      </div>

      {/* Main Content */}
      <div className="max-w-[1000px] w-full z-10">
        <h1 className="text-6xl md:text-8xl lg:text-[9rem] font-bold mb-6 tracking-tight text-[#001d35] leading-[0.9]">
          Share Your Story
        </h1>
      </div>
      <style>{`
        .animate-spin-slow {
          animation: spin 10s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </header>
  );
};
