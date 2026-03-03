import React from "react";

export interface Feature {
  id: string;
  category: string;
  title: string;
  description: React.ReactNode;
  prompt: string;
  imageUrl: string;
  altText: string;
  theme: ColorTheme;
  subItems?: string[];
  credit?: React.ReactNode;
  interactiveMode?:
    | "none"
    | "story-gem"
    | "letter-upload"
    | "stickers"
    | "gratitude";
}

export interface ColorTheme {
  bg: string;
  text: string;
  blob: string;
  accent: string;
}

export type FeatureColor = string;
