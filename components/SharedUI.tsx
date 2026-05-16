// components/SharedUI.tsx




"use client";

import { useEffect, useMemo, useState,useRef } from "react";




const paragraphs = [
  "Hello, I'm KafiBoss!",
  "I'm a self-taught front-end developer based in Dhaka, Bangladesh. I can develop responsive websites from scratch and raise them into modern user-friendly web experiences.",
  "Transforming my creativity and knowledge into websites has been my passion for over a year. I have been helping various clients to establish their presence online. I always strive to learn about the newest technologies and frameworks.",
];

export function AboutText() {
  const sectionRef = useRef<HTMLDivElement | null>(null);

  const fullText = useMemo(() => paragraphs.join("\n\n"), []);

  const [displayedText, setDisplayedText] = useState("");
  const [index, setIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  // Detect section visibility
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // If section visible
        if (entry.isIntersecting) {
          setIsVisible(true);

          // Restart typing animation
          setDisplayedText("");
          setIndex(0);
        } else {
          // Hide text when leaving viewport
          setIsVisible(false);
          setDisplayedText("");
          setIndex(0);
        }
      },
      {
        threshold: 0.45,
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Typing effect
  useEffect(() => {
    if (!isVisible) return;
    if (index >= fullText.length) return;

    const currentChar = fullText[index];

    const timeout = setTimeout(
      () => {
        setDisplayedText((prev) => prev + currentChar);
        setIndex((prev) => prev + 1);
      },
      currentChar === "." || currentChar === "!"
        ? 80
        : currentChar === ","
        ? 45
        : currentChar === " "
        ? 20
        : 28
    );

    return () => clearTimeout(timeout);
  }, [index, fullText, isVisible]);

  return (
    <div
      ref={sectionRef}
      className="space-y-5 transition-all duration-500"
    >
      {displayedText.split("\n\n").map((paragraph, i) => (
        <p
          key={i}
          className="font-mono text-[14px] sm:text-[15px] text-[#ABB2BF] leading-relaxed tracking-wide"
        >
          {paragraph}

          {i === displayedText.split("\n\n").length - 1 &&
            displayedText.length !== fullText.length && (
              <span className="inline-block w-[10px] h-[18px] ml-1 bg-[#C778DD] animate-pulse align-middle" />
            )}
        </p>
      ))}
    </div>
  );
}



export function ContactText() {
  return (
    <p className="font-mono text-[14px] sm:text-[15px] text-[#ABB2BF] leading-relaxed max-w-[380px]">
      I&apos;m interested in freelance opportunities. However,
      if you have other request or question, don&apos;t
      hesitate to contact me
    </p>
  );
}

export function MessageMeCard() {
  return (
    <div className="border border-[#ABB2BF]/30 p-6 flex-shrink-0 min-w-[240px] bg-[#282C33]">
      <p className="font-mono font-bold text-[15px] text-white mb-6">Message me here</p>
      <a href="https://discord.com" target="_blank" rel="noopener noreferrer"
        className="flex items-center gap-3 mb-5 group">
        <img src="/home/5th-row/dis.png" alt="Discord" width={22} height={22} style={{ objectFit: "contain" }} />
        <span className="font-mono text-[14px] text-[#ABB2BF] group-hover:text-white transition-colors">
          !KafiBoss#0001
        </span>
      </a>
      <a href="mailto:kafi@kafi.me" className="flex items-center gap-3 group">
        <img src="/home/5th-row/mail.png" alt="Email" width={22} height={22} style={{ objectFit: "contain" }} />
        <span className="font-mono text-[14px] text-[#ABB2BF] group-hover:text-white transition-colors">
          kafi@kafi.me
        </span>
      </a>
    </div>
  );
}

// Single Source of Truth for your Skills!
export const mySkills =[
  { title: "Languages",  items: "TypeScript  Lua\nPython  JavaScript" },
  { title: "Databases",  items: "SQLite  PostgreSQL\nMongo" },
  { title: "Tools",      items: "VSCode  Neovim  Linux\nFigma  XFCE  Arch\nGit  Font Awesome" },
  { title: "Other",      items: "HTML  CSS  EJS  SCSS\nREST  Jinja" },
  { title: "Frameworks", items: "React  Vue\nDisnake  Discord.js\nFlask  Express.js" }
];