// components/SkillsSection.tsx
import { ReactElement, JSXElementConstructor, ReactNode, ReactPortal, Key } from "react";
import SkillBox from "./SkillBox";
import { mySkills } from "./lib/SkillsData"; // <-- Updated import

export default function SkillsSection() {
  return (
    <section id="skills" className="md:pl-12 bg-[#282C33] py-20 sm:py-24">
      <div className="px-6 sm:px-10 lg:px-16">
        <div className="flex items-center gap-5 mb-14">
          <h2 className="font-mono font-bold text-[22px] sm:text-[26px] text-white whitespace-nowrap">
            <span className="text-[#C778DD]">#</span>skills
          </h2>
          <div className="hidden sm:block h-px bg-[#C778DD] w-140 lg:w-100" />
        </div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">
          <div className="relative hidden lg:block flex-shrink-0" style={{ width: 280, height: 300 }}>
             {/* LEFT: decorative */}
          <div className="relative hidden lg:block flex-shrink-0" style={{ width: 280, height: 300 }}>
            <img src="/home/3rd-row/Dots.png" alt="" width={110} height={88}
              className="absolute" style={{ top: 0, left: 0, opacity: 0.6 }} />
            <img src="/home/3rd-row/Rectangle 26.png" alt="" width={88} height={88}
              className="absolute translate-x-50 translate-y-[-20px]" style={{ top: 0, left: 150 }} />
            <img src="/home/3rd-row/Dots.png" alt="" width={90} height={72}
              className="absolute translate-x-25" style={{ top: 140, left: 170, opacity: 0.5 }} />
            <img src="/home/3rd-row/logo.png" alt="" width={140} height={120}
              className="absolute" style={{ bottom: 0, left: 10 }} />
            <div className="absolute border border-[#ABB2BF]/20 translate-x-80" style={{ bottom: 20, left: 185, width: 64, height: 64 }} />
          </div>
          </div>

          <div className="flex-1 w-full lg:translate-x-132">
            {/* Row 1 */}
            <div className="flex flex-wrap gap-4 mb-4">
              {mySkills.slice(0, 3).map((skill: { title: string; items: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined; }, i: Key | null | undefined) => (
                <SkillBox key={i} title={skill.title}>
                  <p className="font-mono text-[13px] sm:text-[14px] text-[#ABB2BF] leading-loose whitespace-pre-wrap">{skill.items}</p>
                </SkillBox>
              ))}
            </div>
            {/* Row 2 */}
            <div className="flex flex-wrap gap-4">
              <div className="hidden lg:block" style={{ width: 180 }} />
              {mySkills.slice(3, 5).map((skill: { title: string; items: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined; }, i: Key | null | undefined) => (
                <SkillBox key={i} title={skill.title}>
                  <p className="font-mono text-[13px] sm:text-[14px] text-[#ABB2BF] leading-loose whitespace-pre-wrap">{skill.items}</p>
                </SkillBox>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}