import React, { useEffect, useState } from "react";

interface GeminiImageProps {
  prompt: string;
  alt: string;
  fallbackUrl: string;
  className?: string;
}

export const GeminiImage: React.FC<GeminiImageProps> = ({
  alt,
  fallbackUrl,
  className,
}) => {
  const [objectUrl, setObjectUrl] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    let url: string | null = null;

    const fetchImage = async () => {
      try {
        const res = await fetch(fallbackUrl);
        if (!res.ok) throw new Error(`Failed to fetch image: ${fallbackUrl}`);
        const blob = await res.blob();
        url = URL.createObjectURL(blob);
        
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
        // Fallback to direct URL if fetch fails (e.g., CORS)
        if (isMounted) {
          setObjectUrl(fallbackUrl);
        }
      }
    };

    fetchImage();

    return () => {
      isMounted = false;
      if (url) {
        URL.revokeObjectURL(url);
      }
    };
  }, [fallbackUrl]);

  if (!objectUrl) {
    return <div className={`animate-pulse bg-white/20 ${className}`} />;
  }

  return (
    <img
      src={objectUrl}
      alt={alt}
      className={className}
      loading="lazy"
    />
  );
};
