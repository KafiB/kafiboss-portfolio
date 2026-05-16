"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation"; // 1. Import Next.js hook

function Logo() {
  return (
    <div className="flex items-center gap-3">
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="KafiBoss logo"
      >
        <rect x="1" y="1" width="26" height="26" stroke="#c778dd" strokeWidth="1.5" fill="none" />
        <path d="M8 7 L8 21" stroke="#c778dd" strokeWidth="1.8" strokeLinecap="square" />
        <path d="M8 14 L18 7" stroke="#c778dd" strokeWidth="1.8" strokeLinecap="square" />
        <path d="M8 14 L18 21" stroke="#c778dd" strokeWidth="1.8" strokeLinecap="square" />
      </svg>
      <span className="font-mono font-medium text-white text-base tracking-wide">
        KafiBoss
      </span>
    </div>
  );
}

// 2. Removed the hardcoded 'active: true' property
const navLinks =[
  { label: "#home",     href: "/" },
  { label: "#works",    href: "/works" },
  { label: "#about-me", href: "/about" },
  { label: "#contacts", href: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const[lang, setLang] = useState("EN");
  
  // 3. Setup hooks to track current route and hash
  const pathname = usePathname();
  const [hash, setHash] = useState("");

  // Keep hash state in sync with the browser URL
  useEffect(() => {
    setHash(window.location.hash);
    const handleHashChange = () => setHash(window.location.hash);
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, [pathname]);

  // Helper function to check if a specific link should be active
  const isLinkActive = (href: string) => {
    if (href === "/") {
      return pathname === "/" && hash === "";
    }
    if (href.startsWith("/#")) {
      return pathname === "/" && hash === href.replace("/", "");
    }
    return pathname === href;
  };

  // Helper function to instantly update UI state on click
  const handleLinkClick = (href: string) => {
    const targetHash = href.includes("#") ? "#" + href.split("#")[1] : "";
    setHash(targetHash);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#282C33] border-b border-[#ABB2BF]/10">
      <div className="max-w-[1200px] mx-auto px-6 h-[68px] flex items-center justify-between">

        {/* Logo - changed href to "/" so it acts as a true home button */}
        <Link 
          href="/" 
          className="hover:opacity-80 transition-opacity"
          onClick={() => handleLinkClick("/")}
        >
          <Logo />
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const active = isLinkActive(link.href); // Check active status

            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => handleLinkClick(link.href)}
                className={`font-mono text-sm transition-colors ${
                  active
                    ? "text-white"
                    : "text-[#ABB2BF] hover:text-white"
                }`}
              >
                <span className="text-[#C778DD]">#</span>
                {link.label.slice(1)}
              </Link>
            );
          })}

          {/* Language Toggle */}
          <button
            onClick={() => setLang(lang === "EN" ? "UA" : "EN")}
            className="font-mono text-sm text-[#ABB2BF] hover:text-white transition-colors flex items-center gap-1"
          >
            {lang}
            <svg
              width="12"
              height="8"
              viewBox="0 0 12 8"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="mt-0.5"
            >
              <path
                d="M1 1L6 6L11 1"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span
            className={`block w-6 h-0.5 bg-[#ABB2BF] transition-transform duration-300 ${
              menuOpen ? "rotate-45 translate-y-2" : ""
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-[#ABB2BF] transition-opacity duration-300 ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-[#ABB2BF] transition-transform duration-300 ${
              menuOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? "max-h-64 border-t border-[#ABB2BF]/10" : "max-h-0"
        }`}
      >
        <div className="flex flex-col px-6 py-4 gap-5 bg-[#282C33]">
          {navLinks.map((link) => {
            const active = isLinkActive(link.href); // Check active status

            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => {
                  setMenuOpen(false);
                  handleLinkClick(link.href);
                }}
                className={`font-mono text-sm transition-colors ${
                  active
                    ? "text-white"
                    : "text-[#ABB2BF] hover:text-white"
                }`}
              >
                <span className="text-[#C778DD]">#</span>
                {link.label.slice(1)}
              </Link>
            );
          })}
          <button
            onClick={() => setLang(lang === "EN" ? "UA" : "EN")}
            className="font-mono text-sm text-[#ABB2BF] hover:text-white transition-colors text-left flex items-center gap-1 w-fit"
          >
            {lang}
            <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
              <path
                d="M1 1L6 6L11 1"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
}