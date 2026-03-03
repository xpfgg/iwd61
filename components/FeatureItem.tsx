import React, { useEffect, useRef, useState } from "react";
import { Feature } from "../types";
import { GeminiImage } from "./GeminiImage";

interface FeatureItemProps {
  feature: Feature;
  index: number;
}

export const FeatureItem: React.FC<FeatureItemProps> = ({ feature, index }) => {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            if (domRef.current) observer.unobserve(domRef.current);
          }
        });
      },
      {
        threshold: 0.1,
      },
    );

    if (domRef.current) {
      observer.observe(domRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const isEven = index % 2 === 0;
  // Alternate layout direction
  const directionClass = isEven ? "lg:flex-row" : "lg:flex-row-reverse";

  return (
    <section
      ref={domRef}
      className={`w-full py-24 px-6 md:px-12 flex flex-col justify-center items-center min-h-[80vh] transition-opacity duration-1000 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
      style={{ backgroundColor: feature.theme.bg, color: feature.theme.text }}
    >
      <div
        className={`max-w-[1300px] w-full flex flex-col gap-16 lg:gap-24 items-center ${directionClass}`}
      >
        {/* Text Content */}
        <div className="flex-1 space-y-8 text-left z-10 w-full">
          <span
            className="inline-block px-4 py-1 text-sm font-bold uppercase tracking-widest border-2 rounded-full mb-2"
            style={{
              borderColor: feature.theme.text,
              color: feature.theme.text,
            }}
          >
            {feature.category}
          </span>
          <h2 className="text-4xl md:text-6xl font-bold leading-tight tracking-tight">
            {feature.title}
          </h2>
          <div className="text-lg md:text-xl opacity-90 leading-relaxed font-medium max-w-xl whitespace-pre-line">
            {feature.description}
          </div>
          {feature.credit && (
            <p className="text-sm opacity-60 italic mt-2">{feature.credit}</p>
          )}

          {/* Interactive Mode: Story Gem */}
          {feature.interactiveMode === "story-gem" && (
            <div className="mt-6 p-6 bg-white/20 backdrop-blur-md rounded-xl border border-white/10 shadow-lg">
              <h4 className="font-bold text-lg mb-4 uppercase tracking-wider opacity-80">
                We are looking for stories across two areas:
              </h4>
              <ul className="space-y-4 mb-8">
                {feature.subItems?.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="bg-white/30 rounded-full p-1 mt-1 min-w-[1.5rem] h-[1.5rem] flex items-center justify-center text-xs font-bold">
                      {i + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-4">
                <a
                  href="https://gemini.google.com/corp/gem/storybook"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 bg-[#001d35] text-white rounded-full font-bold hover:scale-105 transition-transform shadow-lg inline-block text-center"
                >
                  Launch Storybook Gem
                </a>
                <a
                  href="http://go/IWD-Prompting-Guide"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 border-2 border-[#001d35] text-[#001d35] rounded-full font-bold hover:bg-[#001d35] hover:text-white transition-colors inline-block text-center"
                >
                  Check out Prompting Guide
                </a>
                <a
                  href="http://go/IWD-StoryBook-Link"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 bg-[#34A853] text-white rounded-full font-bold hover:scale-105 transition-transform shadow-lg inline-block text-center"
                >
                  Share it with your Women@ community
                </a>
              </div>
            </div>
          )}

          {/* Interactive Mode: Letter Upload */}
          {feature.interactiveMode === "letter-upload" && (
            <div className="mt-6 p-6 bg-white/10 backdrop-blur-md rounded-xl border border-white/20 shadow-xl max-w-xl">
              <div className="flex flex-col gap-4">
                <a
                  href="https://goto2.corp.google.com/Generate-Polaroid-IWD"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 bg-[#34A853] text-[#001d35] font-bold text-xl rounded-full hover:scale-105 transition-transform shadow-lg text-center inline-block"
                >
                  Generate Polaroid
                </a>
                <a
                  href="http://go/IWD-YoungerSelf-Link"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 bg-[#4285F4] text-white font-bold text-xl rounded-full hover:scale-105 transition-transform shadow-lg text-center inline-block"
                >
                  Share it with your Women@ community
                </a>
              </div>
            </div>
          )}

          {/* Interactive Mode: Stickers */}
          {feature.interactiveMode === "stickers" && (
            <div className="mt-6">
              <div className="flex gap-4 overflow-x-auto pb-4 mb-6">
                <a
                  href="https://goto2.corp.google.com/IWD-2026-Slideshow"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0 animate-bounce overflow-hidden hover:scale-105 transition-transform"
                  style={{ animationDelay: `0.1s` }}
                >
                  <img
                    src="https://screenshot.googleplex.com/H6R5xsuV6nydBSa.png"
                    alt="Sticker 1"
                    className="w-full h-full object-cover"
                  />
                </a>
                <a
                  href="https://goto2.corp.google.com/IWD-2026-Slideshow"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0 animate-bounce overflow-hidden hover:scale-105 transition-transform"
                  style={{ animationDelay: `0.2s` }}
                >
                  <img
                    src="https://screenshot.googleplex.com/4MLGeuJFzrtwTpQ.png"
                    alt="Sticker 2"
                    className="w-full h-full object-cover"
                  />
                </a>
              </div>
              <div className="flex flex-wrap gap-4">
                <a
                  href="http://go/IWD-sticker-pack"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 bg-[#602e14] text-[#FDBE02] font-bold rounded-full text-lg hover:scale-105 transition-transform shadow-lg inline-block text-center"
                >
                  Create Sticker Pack
                </a>
                <a
                  href="http://go/IWD-StickerPack-Link"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 bg-[#001d35] text-white font-bold rounded-full text-lg hover:scale-105 transition-transform shadow-lg inline-block text-center"
                >
                  Share it with your Women@ community
                </a>
              </div>
            </div>
          )}

          {/* Interactive Mode: Gratitude */}
          {feature.interactiveMode === "gratitude" && (
            <div className="mt-8">
              <a
                href="https://goto2.corp.google.com/thank-you-iwd"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 bg-[#001d35] text-white font-bold rounded-full text-lg hover:scale-105 transition-transform shadow-lg inline-block text-center"
              >
                Click here to say thank you
              </a>
            </div>
          )}
        </div>

        {/* Visual Content */}
        <div className="flex-1 relative w-full flex justify-center items-center">
          {/* Organic Blob Background */}
          <div className="absolute w-[120%] h-[120%] z-0 animate-float-slow">
            <svg
              viewBox="0 0 200 200"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full"
            >
              <path
                fill={feature.theme.blob}
                d="M44.7,-76.4C58.9,-69.2,71.8,-59.1,81.6,-46.6C91.4,-34.1,98.1,-19.2,95.8,-4.9C93.5,9.4,82.2,23.1,70.9,34.8C59.6,46.5,48.3,56.2,36,63.9C23.7,71.6,10.4,77.3,-1.9,80.6C-14.2,83.9,-25.5,84.8,-35.8,79.1C-46.1,73.4,-55.4,61.1,-63.4,48.4C-71.4,35.7,-78.1,22.6,-80.4,8.8C-82.7,-5,-80.6,-19.5,-72.9,-31.2C-65.2,-42.9,-51.9,-51.8,-38.7,-59.5C-25.5,-67.2,-12.4,-73.7,2.2,-77.5C16.8,-81.3,30.5,-75,44.7,-76.4Z"
                transform="translate(100 100) scale(1.1)"
              />
            </svg>
          </div>

          {/* Image */}
          <div className="relative z-10 w-full max-w-md aspect-[4/5] overflow-hidden rounded-[2rem] shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500 bg-gray-200">
            <GeminiImage
              prompt={feature.prompt}
              alt={feature.altText}
              fallbackUrl={feature.imageUrl}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
