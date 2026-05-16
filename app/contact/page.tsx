// app/contacts/page.tsx
import { ContactText, MessageMeCard } from "@/components/SharedUI";

export default function ContactsPage() {
  return (
    <div className="bg-[#282C33] min-h-screen">
      <main className="md:pl-12 pt-[68px]">
        <div className="px-6 sm:px-10 lg:px-16 py-16">
          
          {/* Title Header */}
          <div className="mb-12">
            <h1 className="font-mono font-bold text-[28px] sm:text-[32px] text-white">
              <span className="text-[#C778DD]">/</span>contacts
            </h1>
            <p className="font-mono text-[14px] text-[#ABB2BF] mt-3">Who am i?</p>
          </div>

          {/* Top Content Row */}
          <div className="flex flex-col lg:flex-row items-start justify-between gap-12">
            
            {/* Left: Text */}
            <div className="flex-1 max-w-[500px]">
              <ContactText />
            </div>

            {/* Right: Cards */}
            <div className="flex flex-col sm:flex-row gap-6">
              
              {/* Support me card (New) */}
              <div className="border border-[#ABB2BF]/30 p-6 flex-shrink-0 min-w-[240px] bg-[#282C33]">
                <p className="font-mono font-bold text-[15px] text-white mb-6">Support me here</p>
                <p className="font-mono text-[14px] text-[#ABB2BF]">
                  4149500120690030
                </p>
              </div>

              {/* Message me card (Reused) */}
              <MessageMeCard />

            </div>
          </div>

          {/* All Media Section */}
          <div className="mt-20 mb-10">
            <div className="mb-8">
              <h2 className="font-mono font-bold text-[24px] text-white">
                <span className="text-[#C778DD]">#</span>all-media
              </h2>
            </div>
            
            <div className="flex items-center gap-6">
              {/* Facebook Link */}
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 group">
                <img 
                  src="/contact/facebook.svg" 
                  alt="Facebook" 
                  width={24} 
                  height={24} 
                  className="opacity-70 group-hover:opacity-100 transition-opacity" 
                />
                <span className="font-mono text-[14px] text-[#ABB2BF] group-hover:text-white transition-colors">
                  @KafiBoss
                </span>
              </a>

              {/* Instagram Link */}
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 group">
                <img 
                  src="/contact/instagram.svg" 
                  alt="Instagram" 
                  width={24} 
                  height={24} 
                  className="opacity-70 group-hover:opacity-100 transition-opacity" 
                />
                <span className="font-mono text-[14px] text-[#ABB2BF] group-hover:text-white transition-colors">
                  @KafiBoss
                </span>
              </a>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}