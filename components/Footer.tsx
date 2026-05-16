"use client";
import React from "react";

interface FooterProps {
  onOpenChat: () => void;
}

export default function Footer({ onOpenChat }: FooterProps) {
  return (
    <footer className="md:pl-12 bg-[#282C33] border-t border-[#ABB2BF]/20">
      <div className="px-6 sm:px-10 lg:px-16">
        <div className="flex flex-col sm:flex-row items-start justify-between py-10 gap-8">
          {/* LEFT */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3 mb-1">
              <svg width="24" height="24" viewBox="0 0 28 28" fill="none">
                <rect x="1" y="1" width="26" height="26" stroke="#c778dd" strokeWidth="1.5" fill="none" />
                <path d="M8 7 L8 21" stroke="#c778dd" strokeWidth="1.8" strokeLinecap="square" />
                <path d="M8 14 L18 7" stroke="#c778dd" strokeWidth="1.8" strokeLinecap="square" />
                <path d="M8 14 L18 21" stroke="#c778dd" strokeWidth="1.8" strokeLinecap="square" />
              </svg>
              <span className="font-mono font-semibold text-white text-[15px]">KafiBoss</span>
              <span className="font-mono text-[#ABB2BF] text-[13px]">kafi@kafi.me</span>
            </div>
            <p className="font-mono text-[13px] sm:text-[14px] text-[#ABB2BF]">
              Web designer and front-end developer
            </p>
          </div>

          {/* RIGHT: Media */}
          <div className="flex flex-col gap-4">
            <p className="font-mono font-bold text-[15px] text-white">Media</p>
            <div className="flex items-center gap-5">
              {[
                { src: "/footericon/git.png", alt: "GitHub", href: "https://github.com" },
                { src: "/footericon/lin.png", alt: "Figma", href: "https://figma.com" },
                { src: "/footericon/dis.png", alt: "Discord", href: "https://discord.com" },
              ].map(({ src, alt, href }) => (
                <a key={alt} href={href} target="_blank" rel="noopener noreferrer"
                  className="hover:opacity-60 transition-opacity">
                  <img src={src} alt={alt} width={24} height={24} style={{ objectFit: "contain" }} />
                </a>
              ))}
              
              {/* Bot Trigger Button */}
              <button
                onClick={onOpenChat}
                className="hover:scale-110 transition-transform active:scale-95 cursor-pointer flex items-center justify-center -ml-2"
                title="Chat with KafiBot"
              >
                <img 
                  src="/about/bot.svg" 
                  alt="KafiBot" 
                  width={66} 
                  height={66} 
                  className="object-contain drop-shadow-[0_0_15px_rgba(199,120,221,0.3)]"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://cdn-icons-png.flaticon.com/512/2040/2040946.png";
                  }}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-[#ABB2BF]/20 py-5 text-center">
          <p className="font-mono text-[13px] sm:text-[14px] text-[#ABB2BF]">
            © Copyright 2024. Made by KafiBoss
          </p>
        </div>
      </div>
    </footer>
  );
}
