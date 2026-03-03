import React from "react";
import { Hero } from "./components/Hero";
import { FeatureItem } from "./components/FeatureItem";
import { Footer } from "./components/Footer";
import { Feature } from "./types";

// Design System Colors
const COLORS = {
  blue: "#4285F4",
  green: "#34A853",
  yellow: "#FDBE02",
  navy: "#051C2C", // Very dark blue/black
  brown: "#602e14", // Deep warm brown
  textDark: "#001d35",
  white: "#FFFFFF",
};

// Features data V2
const features: Feature[] = [
  {
    id: "story-gem",
    category: "Storytelling",
    title: "The Storybook Gem",
    description: (
      <>
        This March, for International Women’s Day and Women’s History Month, we
        are celebrating Building Breakthroughs.
        <br />
        <br />
        Innovation isn't just about creating new things, code or product
        launches—it's about the tweaks, resilience, pivots, and courage it takes
        to bring ideas to life. Use the Storybook Gem to draft your story,
        download it, and share it with your{" "}
        <a
          href="http://go/IWD-StoryBook-Link"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:opacity-100"
        >
          Women@ community
        </a>
        .
      </>
    ),
    prompt:
      "A vibrant, modern 3D illustration of a glowing emerald-green gemstone shaped like a book, floating in a space filled with abstract lightbulbs and gears. The color palette is dominated by emerald green (#34A853) with bright yellow (#FDBE02) and deep navy (#051C2C) accents. The style is clean, fun, and high-quality, representing innovation and agility.",
    imageUrl:
      "https://screenshot.googleplex.com/UmwrBAgc4Ea5eba.png",
    altText: "Notebook and pen for storytelling",
    interactiveMode: "story-gem",
    subItems: [
      "Lineage: The trailblazers who inspired you.",
      "Impact: The solutions you pioneered to build a better Google.",
    ],
    theme: {
      bg: COLORS.green,
      text: COLORS.textDark,
      blob: COLORS.navy,
      accent: COLORS.yellow,
    },
  },
  {
    id: "letter-to-self",
    category: "Vision & Reflection",
    title: "Write a letter to your younger self about your journey",
    description:
      "This might be the most heartwarming one. Upload a current photo and one from your childhood. The AI will generate a polaroid of you two hanging out. Show your present adult self comforting or celebrating with your younger self.",
    credit: (
      <>
        Based on the concept by{" "}
        <a
          href="http://g.co/gemini/share/44a207b55925"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:opacity-100"
        >
          Marta Zaratin
        </a>
      </>
    ),
    prompt:
      "A warm, nostalgic 3D illustration of a stylized polaroid camera and two floating polaroid photos. One photo shows a glowing magical outline of a young girl of color and the other a glowing magical outline of an adult woman of color, connected by a glowing blue thread. The background is a deep navy blue (#051C2C) with emerald green (#34A853) and bright blue (#4285F4) highlights. The style is clean, fun, and magical.",
    imageUrl:
      "https://screenshot.googleplex.com/BUCLoPq96656tTo.png",
    altText: "Vintage book and photo",
    interactiveMode: "letter-upload",
    theme: {
      bg: COLORS.navy,
      text: COLORS.white,
      blob: COLORS.blue,
      accent: COLORS.green,
    },
  },
  {
    id: "stickers",
    category: "Digital Swag",
    title: "Building Breakthroughs Sticker Packs",
    description:
      "Celebrate IWD with our exclusive collection. Create your sticker pack to share the spirit of innovation and resilience in your chats.",
    credit: (
      <>
        Using the tech behind go/try-echos{" "}
        <a
          href="http://go/try-echoes"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:opacity-100"
        >
          (credit to Gabe Clapper)
        </a>
      </>
    ),
    prompt:
      "A playful and energetic 3D illustration of a laptop screen with a variety of colorful, stylized stickers popping out. The stickers feature lightbulbs, rocket ships, and abstract geometric shapes. The dominant color is bright yellow (#FDBE02) with warm brown (#602e14) and dark navy (#001d35) accents. The style is bold, graphic, and high-energy.",
    imageUrl:
      "https://screenshot.googleplex.com/BqyAsQioTAATrPm.png",
    altText: "Laptop with stickers",
    interactiveMode: "stickers",
    theme: {
      bg: COLORS.yellow,
      text: COLORS.brown,
      blob: COLORS.brown,
      accent: COLORS.textDark,
    },
  },
  {
    id: "gratitude",
    category: "Community & Recognition",
    title: "Breakthrough Gratitude",
    description:
      "Take a moment to send a gThanks to someone in your community for their efforts in building breakthroughs and creating a Google where we can all do our best work. Recognition is the fuel for innovation and the spark that keeps our agility in motion.",
    prompt:
      "A heartwarming 3D illustration of a glowing, stylized 'gThanks' card with a heart and a lightbulb icon, surrounded by floating colorful confetti and abstract geometric shapes. The color palette uses bright blue (#4285F4), emerald green (#34A853), and bright yellow (#FDBE02). The style is clean, fun, and celebratory.",
    imageUrl:
      "https://screenshot.googleplex.com/3psUPD5AGZyddV3.png",
    altText: "Celebratory background with confetti",
    interactiveMode: "gratitude",
    theme: {
      bg: COLORS.green,
      text: COLORS.textDark,
      blob: COLORS.navy,
      accent: COLORS.yellow,
    },
  },
];

const App: React.FC = () => {
  return (
    <div className="bg-[#4285F4] min-h-screen overflow-x-hidden font-sans">
      <style>{`
        @keyframes float {
          0% { transform: translate(0, 0) rotate(0deg); }
          50% { transform: translate(20px, 20px) rotate(2deg); }
          100% { transform: translate(0, 0) rotate(0deg); }
        }
        .animate-float-slow {
          animation: float 15s infinite ease-in-out;
        }
      `}</style>

      <Hero />

      <main id="features" className="w-full">
        {features.map((feature, index) => (
          <FeatureItem key={feature.id} feature={feature} index={index} />
        ))}
      </main>

      <Footer />
    </div>
  );
};

export default App;
