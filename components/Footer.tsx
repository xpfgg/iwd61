import React from "react";

export const Footer: React.FC = () => {
  return (
    <footer className="py-20 text-center text-white bg-[#051C2C]">
      <div className="max-w-[1200px] mx-auto px-4 flex flex-col items-center">
        <h3 className="text-3xl font-bold mb-6 text-[#34A853]">
          International Women's Day 2026
        </h3>
        <p className="mb-2 text-lg opacity-80">
          Building Breakthroughs | Google
        </p>
        <p className="italic text-gray-500 mt-8 text-sm">
          A special shout out to{" "}
          <a
            href="http://who/xpf"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-[#34A853]"
          >
            Xavier Plantaz
          </a>{" "}.
        </p>
      </div>
    </footer>
  );
};
