import React, { useEffect, useState } from "react";

interface GifImageProps {
  src: string;
  alt: string;
  className?: string;
}

export const GifImage: React.FC<GifImageProps> = ({ src, alt, className }) => {
  const [objectUrl, setObjectUrl] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    let url: string | null = null;

    const fetchImage = async () => {
      try {
        const res = await fetch(src);
        if (!res.ok) throw new Error(`Failed to fetch image: ${src}`);
        const blob = await res.blob();
        url = URL.createObjectURL(blob);
        
        // Preload image
        const img = new Image();
        img.src = url;
        await new Promise((resolve, reject) => {
          img.onload = () => resolve(img);
          img.onerror = () => reject(new Error("Failed to load image from Blob URL"));
        });

        if (isMounted) {
          setObjectUrl(url);
        }
      } catch (err) {
        console.error(err);
      }
    };

    fetchImage();

    return () => {
      isMounted = false;
      if (url) {
        URL.revokeObjectURL(url);
      }
    };
  }, [src]);

  if (!objectUrl) {
    return <div className={`animate-pulse bg-white/20 rounded-lg ${className}`} />;
  }

  return <img src={objectUrl} alt={alt} className={className} />;
};
