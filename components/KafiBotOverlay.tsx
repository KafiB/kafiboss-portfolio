"use client";

import React, { useState, useRef, useEffect } from "react";
import { X, Terminal, ArrowUp, Bot } from "lucide-react";
import Markdown from "react-markdown";
import { sendMessageStream, Message } from "@/components/lib/gemini";

const cn = (...classes: (string | false | undefined)[]) =>
  classes.filter(Boolean).join(" ");

const TypingDots = () => (
  <div className="flex items-center gap-1 px-1 py-0.5">
    {[0, 1, 2].map((i) => (
      <span key={i} className="w-1.5 h-1.5 rounded-full bg-[#C778DD] block animate-bounce"
        style={{ animationDelay: `${i * 0.15}s`, animationDuration: "0.8s" }} />
    ))}
  </div>
);

// ── WelcomeScreen receives onSuggestion so buttons work ──────
const WelcomeScreen = ({ onSuggestion }: { onSuggestion: (q: string) => void }) => (
  <div className="flex flex-col items-center justify-center h-full gap-4 px-6 text-center">
    <div className="w-14 h-14 rounded-full bg-[#C778DD]/15 border border-[#C778DD]/30 flex items-center justify-center">
      <Bot size={26} className="text-[#C778DD]" />
    </div>
    <div>
      <p className="font-mono text-white text-sm font-bold mb-1">KafiBot v1.0.4</p>
      <p className="font-mono text-[#ABB2BF] text-xs leading-relaxed">
        Ask me anything about KafiBoss,<br />his projects, skills, or just chat!
      </p>
    </div>
    <div className="flex flex-wrap justify-center gap-2 mt-2">
      {["What can KafiBoss do?", "Tech stack?", "Contact info?"].map((q) => (
        <button
          key={q}
          onClick={() => onSuggestion(q)}
          className="font-mono text-[11px] text-[#C778DD] border border-[#C778DD]/30 px-2.5 py-1 rounded-sm hover:bg-[#C778DD]/10 hover:border-[#C778DD]/60 transition-colors cursor-pointer"
        >
          {q}
        </button>
      ))}
    </div>
  </div>
);

export const KafiBotOverlay = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput]       = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef  = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
      setTimeout(() => inputRef.current?.focus(), 300);
    } else {
      setTimeout(() => setIsVisible(false), 300);
    }
  }, [isOpen]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
    }
  }, [messages]);

  // ── handleSend accepts optional text (used by suggestion buttons) ──
  const handleSend = async (overrideText?: string) => {
    const text = overrideText ?? input;
    if (!text.trim() || isLoading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: text.trim(),
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!overrideText) setInput(""); // only clear input box if user typed it
    setIsLoading(true);

    const botMsgId = (Date.now() + 1).toString();
    const botMsg: Message = {
      id: botMsgId,
      role: "model",
      content: "",
      timestamp: Date.now(),
    };
    setMessages((prev) => [...prev, botMsg]);

    try {
      const allMessages = [...messages, userMsg];
      const stream = sendMessageStream(allMessages);
      let fullText = "";
      for await (const chunk of stream) {
        fullText += chunk;
        setMessages((prev) =>
          prev.map((m) => (m.id === botMsgId ? { ...m, content: fullText } : m))
        );
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!isVisible && !isOpen) return null;

  return (
    <>
      <div onClick={onClose}
        className={cn(
          "fixed inset-0 bg-black/40 backdrop-blur-sm z-50 transition-opacity duration-300",
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )} />

      <div className={cn(
        "fixed bottom-0 right-0 w-full md:w-[440px] h-[78vh] z-[60] flex flex-col",
        "bg-[#21252B] border-l border-t border-[#3E4451] shadow-2xl font-mono",
        "transition-transform duration-300 ease-out",
        isOpen ? "translate-y-0" : "translate-y-full"
      )}>

        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-[#3E4451] bg-[#1E2127] flex-shrink-0">
          <div className="flex items-center gap-2">
            <Terminal size={13} className="text-[#C778DD]" />
            <span className="text-white text-[12px] font-bold tracking-wider">KafiBot v1.0.4</span>
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse ml-1" />
          </div>
          <div className="flex items-center gap-3">
            {messages.length > 0 && (
              <button onClick={() => setMessages([])}
                className="text-[#ABB2BF] hover:text-white text-[11px] transition-colors">
                clear
              </button>
            )}
            <button onClick={onClose} className="text-[#ABB2BF] hover:text-white transition-colors">
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-5 scroll-smooth">
          {messages.length === 0
            ? <WelcomeScreen onSuggestion={handleSend} />  // ← pass handleSend as prop
            : messages.map((msg) => (
              <div key={msg.id}
                className={cn("flex flex-col gap-1", msg.role === "user" ? "items-end" : "items-start")}>
                <span className="text-[9px] text-[#C778DD] uppercase tracking-widest font-bold">
                  {msg.role === "user" ? "you" : "kafibot"}
                </span>
                {msg.role === "user" ? (
                  <div className="bg-[#C778DD]/15 border border-[#C778DD]/25 px-3 py-2 max-w-[85%]">
                    <p className="font-mono text-[13px] text-white leading-relaxed">{msg.content}</p>
                  </div>
                ) : (
                  <div className="max-w-[92%]">
                    {msg.content === "" && isLoading ? <TypingDots /> : (
                      <div className="prose prose-invert prose-sm max-w-none font-mono
                        prose-p:text-[13px] prose-p:text-[#ABB2BF] prose-p:leading-relaxed prose-p:my-1
                        prose-code:text-[#C778DD] prose-code:bg-[#282C33] prose-code:px-1 prose-code:text-[12px]
                        prose-pre:bg-[#282C33] prose-pre:border prose-pre:border-[#3E4451] prose-pre:text-[12px]
                        prose-strong:text-white prose-li:text-[#ABB2BF] prose-li:text-[13px]
                        prose-headings:text-white prose-headings:font-bold">
                        <Markdown>{msg.content}</Markdown>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))
          }
        </div>

        {/* Input */}
        <div className="px-4 py-3 border-t border-[#3E4451] bg-[#1E2127] flex-shrink-0">
          <div className="flex items-center gap-2">
            <input ref={inputRef} type="text" value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type message..."
              disabled={isLoading}
              className={cn(
                "flex-1 bg-[#282C33] border border-[#3E4451] px-3 py-2 text-[12px] text-white outline-none",
                "placeholder:text-[#4B5263] transition-colors focus:border-[#C778DD]",
                isLoading && "opacity-50 cursor-not-allowed"
              )} />
            <button onClick={() => handleSend()}
              disabled={isLoading || !input.trim()}
              className={cn(
                "bg-[#C778DD] p-2 text-white transition-all flex-shrink-0",
                "hover:bg-[#C778DD]/80 active:scale-95",
                (isLoading || !input.trim()) && "opacity-40 cursor-not-allowed"
              )}>
              <ArrowUp size={15} />
            </button>
          </div>
          <p className="text-[10px] text-[#4B5263] mt-1.5">
            Powered by KafiBot AI · Press Enter to send
          </p>
        </div>
      </div>
    </>
  );
};