// components/ContactsSection.tsx
import { ContactText, MessageMeCard } from "./SharedUI";

export default function ContactsSection() {
  return (
    <section id="contacts" className="md:pl-12 bg-[#282C33] py-20 sm:py-24">
      <div className="px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex items-center gap-5 mb-14">
          <h2 className="font-mono font-bold text-[22px] sm:text-[26px] text-white whitespace-nowrap">
            <span className="text-[#C778DD]">#</span>contacts
          </h2>
          <div className="hidden sm:block h-px bg-[#C778DD] w-28" />
        </div>

        <div className="flex flex-col lg:flex-row items-start justify-between gap-12">
          {/* LEFT */}
          <div className="flex flex-row items-start gap-8 flex-1">
            <div className="hidden lg:block flex-shrink-0">
              <img src="/home/5th-row/Dots.png" alt="" width={64} height={130}
                style={{ objectFit: "contain", opacity: 0.45 }} />
            </div>
            {/* Reused Contact Text */}
            <ContactText />
          </div>

          {/* RIGHT: Reused card */}
          <MessageMeCard />
        </div>
      </div>
    </section>
  );
}