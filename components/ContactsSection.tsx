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
            <p className="font-mono text-[14px] sm:text-[15px] text-[#ABB2BF] leading-relaxed max-w-[380px]">
              I&apos;m interested in freelance opportunities. However,
              if you have other request or question, don&apos;t
              hesitate to contact me
            </p>
          </div>

          {/* RIGHT: card */}
          <div className="border border-[#ABB2BF]/30 p-6 flex-shrink-0 min-w-[240px]">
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
        </div>
      </div>
    </section>
  );
}