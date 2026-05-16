import Link from "next/link";
import { CompleteApp, SmallProject } from "./lib/ProjectsData"; 

/* ── Complete App Card ── */
export function AppCard({
  image, techStack, name, description, liveUrl, cachedUrl, githubUrl,
}: CompleteApp) {
  return (
    // Added h-full so all cards in your grid maintain exactly the same height
    <div className="flex flex-col h-full border border-[#ABB2BF]/30 bg-[#282C33] hover:border-[#C778DD]/40 transition-colors duration-300 group">
      
      {/* 
        Creative Sizing: 
        1. 'aspect-video' creates a perfect 16:9 widescreen box.
        2. 'bg-[#1E2127]' adds a nice dark backdrop just in case images are transparent.
      */}
      <div className="w-full relative aspect-video overflow-hidden bg-[#1E2127]">
        <img
          src={image} alt={name}
          // object-top ensures the top of your website screenshot is always prioritized
          className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 ease-in-out will-change-transform"
        />
        {/* Creative Touch: A subtle dark overlay that reveals the bright image on hover */}
        <div className="absolute inset-0 bg-[#282C33]/20 group-hover:bg-transparent transition-colors duration-500 pointer-events-none"></div>
      </div>

      {/* Tech stack */}
      <div className="border-t border-b border-[#ABB2BF]/30 px-4 py-2 bg-[#282C33]">
        <p className="font-mono text-[12px] text-[#ABB2BF] tracking-wide leading-relaxed">
          {techStack.join("  ")}
        </p>
      </div>

      {/* Body */}
      <div className="flex flex-col gap-3 px-4 pt-4 pb-5 flex-1">
        <h3 className="font-mono font-bold text-[17px] text-white group-hover:text-[#C778DD] transition-colors duration-300">{name}</h3>
        <p className="font-mono text-[13px] text-[#ABB2BF] leading-relaxed flex-1">{description}</p>
        
        <div className="flex flex-wrap items-center gap-2 pt-1 mt-auto">
          {liveUrl && (
            <Link href={liveUrl} target="_blank"
              className="border border-[#C778DD] font-mono text-[12px] text-white px-4 py-1.5 hover:bg-[#C778DD]/20 transition-colors flex items-center gap-1.5">
              Live <span className="opacity-60">{"<=>"}</span>
            </Link>
          )}
          {cachedUrl && (
            <Link href={cachedUrl} target="_blank"
              className="border border-[#ABB2BF]/50 font-mono text-[12px] text-white px-4 py-1.5 hover:bg-[#ABB2BF]/20 transition-colors flex items-center gap-1.5">
              Cached <span className="opacity-60">≥</span>
            </Link>
          )}
          {githubUrl && (
            <Link href={githubUrl} target="_blank"
              className="border border-[#ABB2BF]/50 font-mono text-[12px] text-white px-4 py-1.5 hover:bg-[#ABB2BF]/20 transition-colors flex items-center gap-1.5">
              Github <span className="opacity-60">{"<=>"}</span>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

/* ── Small Project Card ── */
export function SmallCard({
  techStack, name, description, liveUrl, githubUrl, figmaUrl,
}: SmallProject) {
  return (
    // Added h-full here too for uniform grid sizing
    <div className="flex flex-col h-full border border-[#ABB2BF]/30 bg-[#282C33] hover:border-[#C778DD]/40 transition-colors duration-300 group">
      {/* Tech header */}
      <div className="border-b border-[#ABB2BF]/30 px-4 py-2">
        <p className="font-mono text-[12px] text-[#ABB2BF] tracking-wide">{techStack.join("  ")}</p>
      </div>
      {/* Body */}
      <div className="flex flex-col gap-3 px-4 pt-4 pb-5 flex-1">
        <h3 className="font-mono font-bold text-[17px] text-white group-hover:text-[#C778DD] transition-colors duration-300">{name}</h3>
        <p className="font-mono text-[13px] text-[#ABB2BF] leading-relaxed flex-1">{description}</p>
        <div className="flex flex-wrap items-center gap-2 pt-1 mt-auto">
          {liveUrl && (
            <Link href={liveUrl} target="_blank"
              className="border border-[#C778DD] font-mono text-[12px] text-white px-4 py-1.5 hover:bg-[#C778DD]/20 transition-colors flex items-center gap-1.5">
              Live <span className="opacity-60">{"<=>"}</span>
            </Link>
          )}
          {githubUrl && (
            <Link href={githubUrl} target="_blank"
              className="border border-[#ABB2BF]/50 font-mono text-[12px] text-white px-4 py-1.5 hover:bg-[#ABB2BF]/20 transition-colors flex items-center gap-1.5">
              Github <span className="opacity-60">{"<=>"}</span>
            </Link>
          )}
          {figmaUrl && (
            <Link href={figmaUrl} target="_blank"
              className="border border-[#ABB2BF]/50 font-mono text-[12px] text-white px-4 py-1.5 hover:bg-[#ABB2BF]/20 transition-colors flex items-center gap-1.5">
              Figma <span className="opacity-60">{"<=>"}</span>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}