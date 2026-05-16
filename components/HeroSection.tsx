"use client";

import Link from "next/link";
import dynamic from "next/dynamic";

const HeroCanvas = dynamic(() => import("./HeroCanvas"), { ssr: false });

const SocialBar = () => (
  <div className="fixed left-0 top-0 bottom-0 w-12 z-40 hidden md:flex flex-col items-center justify-center gap-4 border-r border-[#ABB2BF]/10">
    <div className="w-px flex-1 bg-[#ABB2BF]/20" />
    {[
      { href: "https://github.com", icon: <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" /> },
      { href: "https://dribbble.com", icon: <path d="M12 24C5.385 24 0 18.615 0 12S5.385 0 12 0s12 5.385 12 12-5.385 12-12 12zm10.12-10.358c-.35-.11-3.17-.953-6.384-.438 1.34 3.684 1.887 6.684 1.992 7.308 2.3-1.555 3.936-4.02 4.395-6.87zm-6.115 7.808c-.153-.9-.75-4.032-2.19-7.77l-.066.02c-5.79 2.015-7.86 6.017-8.04 6.4 1.73 1.358 3.92 2.166 6.29 2.166 1.42 0 2.77-.29 4-.816zm-11.62-2.073c.232-.4 3.045-5.055 8.332-6.765.135-.045.27-.084.405-.12-.26-.585-.54-1.167-.832-1.74C7.17 11.775 2.206 11.71 1.756 11.7l-.004.312c0 2.633.998 5.037 2.634 6.855zm-2.42-8.955c.46.008 4.683.026 9.477-1.248-1.698-3.018-3.53-5.558-3.8-5.928-2.868 1.35-5.01 3.99-5.676 7.176zM9.6 2.052c.282.38 2.145 2.914 3.822 6 3.645-1.365 5.19-3.44 5.373-3.702-1.81-1.61-4.19-2.586-6.795-2.586-.477 0-.945.04-1.4.112zm13.44 9.483c-.453-.972-3.417-.955-3.768-.947v.09c0 1.386.25 2.716.712 3.946.978-.14 3.477-.506 3.056-3.09z" /> },
      { href: "https://figma.com", icon: <path d="M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-3.117V7.51zm0 1.471H8.148c-2.476 0-4.49-2.014-4.49-4.49S5.672 0 8.148 0h4.588v8.981zm-4.587-7.51c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.02 3.019 3.02h3.117V1.471H8.148zm4.587 15.019H8.148c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v8.98zM8.148 8.981c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h3.117V8.981H8.148zM8.172 24c-2.489 0-4.515-2.014-4.515-4.49s2.014-4.49 4.49-4.49h4.588v4.441c0 2.503-2.047 4.539-4.563 4.539zm-.024-7.51a3.023 3.023 0 0 0-3.019 3.019c0 1.665 1.365 3.019 3.044 3.019 1.705 0 3.093-1.376 3.093-3.068v-2.97H8.148zm7.704 0h-.098c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49 4.49 2.014 4.49 4.49-2.014 4.49-4.392 4.49zm-.097-7.509c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019 3.019-1.355 3.019-3.019-1.355-3.019-3.019-3.019z" /> },
    ].map(({ href, icon }, i) => (
      <a key={i} href={href} target="_blank" rel="noopener noreferrer"
        className="text-[#ABB2BF] hover:text-[#C778DD] transition-colors">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">{icon}</svg>
      </a>
    ))}
    <div className="w-px flex-1 bg-[#ABB2BF]/20" />
  </div>
);

export default function HeroSection() {
  return (
    <>
      <SocialBar />
      <section id="home" className="md:pl-12 bg-[#282C33] min-h-screen flex flex-col">

        {/* ── HERO ROW ── */}
        <div className="flex-1 flex flex-col lg:flex-row items-center justify-between px-6 sm:px-10 lg:px-16 pt-8 pb-4 gap-8 lg:gap-6">

          {/* LEFT — exactly half */}
          <div className="flex flex-col justify-center w-full lg:w-1/2 lg:pr-8">
            <h1 className="font-mono font-bold text-[30px] sm:text-[36px] lg:text-[40px] leading-[1.25] text-white mb-6">
              KafiBoss is a{" "}
              <span className="text-[#C778DD]">web designer</span>{" "}
              and
              <br />
              <span className="text-[#C778DD]">front-end developer</span>
            </h1>
            <p className="font-mono text-[14px] sm:text-[15px] text-[#ABB2BF] leading-relaxed mb-8 max-w-[380px]">
              He crafts responsive websites where technologies meet creativity
            </p>
            <Link href="#contacts"
              className="inline-flex items-center border border-[#C778DD] text-white font-mono text-[14px] px-6 py-3 w-fit hover:bg-[#C778DD]/10 transition-colors">
              Contact me !!
            </Link>
          </div>

          {/* RIGHT — exactly half, image fills it properly */}
          <div className="relative w-full lg:w-1/2 h-[360px] sm:h-[430px] lg:h-[500px]">

            {/* Purple squares — top-left of right column */}
            <div className="absolute z-10 translate-x-60" style={{ top: 0, left: 0 }}>
              <img src="/home/1st row/logo.png" alt="" width={150} height={130}
                style={{ objectFit: "contain" }} />
            </div>

            {/* Dots — bottom-right, overlaps body */}
            <div className="absolute z-30" style={{ bottom: 52, right: 0 }}>
              <img src="/home/1st row/Dots.png" alt="" width={130} height={104}
                style={{ objectFit: "contain", opacity: 0.85 }} />
            </div>

            {/* Canvas — takes up the right 75% of right column, full height minus badge */}
            <div className="translate-y-10 translate-x-20 absolute z-20 w-130" style={{ top: 0, left: "20%", right: 0, bottom: 44 }}>
              <HeroCanvas imageSrc="/home/1st row/kafi.png" />
            </div>

            {/* Badge — bottom, aligned under canvas */}
            <div
              className="absolute z-40 translate-x-[5%] translate-y-[35%]"
              style={{ bottom: 0, left: "15%", right: 0 }}
            >
              <div className="border border-[#ABB2BF]/30 bg-[#282C33] font-mono text-[18px] sm:text-[22px] text-[#ABB2BF] px-8 py-5 flex items-center gap-4 w-[700px]">
                <span className="w-4 h-4 bg-[#C778DD] flex-shrink-0 block" />
                Currently working on
                <span className="text-white font-bold ml-1">Portfolio</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── QUOTE ROW ── */}
        <div className="relative px-6 sm:px-10 lg:px-16 py-10 flex justify-center items-start">
          <div className="hidden lg:block absolute border border-[#ABB2BF]/20 w-16 h-16 left-16 top-10" />
          <div className="relative border border-[#ABB2BF]/30 w-full max-w-[600px]">
            <div className="absolute -top-5 left-5 text-[#ABB2BF]/50 text-5xl font-mono leading-none select-none">❝</div>
            <div className="px-8 py-7">
              <p className="font-mono text-[15px] text-white">With great power comes great electricity bill</p>
            </div>
            <div className="absolute right-0 -bottom-px translate-y-full">
              <div className="border border-[#ABB2BF]/30 bg-[#282C33] px-5 py-3 flex items-center gap-2">
                <span className="text-[#ABB2BF]/50 text-2xl font-mono leading-none select-none">❞</span>
                <span className="font-mono text-[14px] text-[#ABB2BF]">— Dr. Who</span>
              </div>
            </div>
          </div>
          <div className="hidden lg:block absolute border border-[#ABB2BF]/20 w-16 h-16 right-16 top-10" />
        </div>

      </section>
    </>
  );
}