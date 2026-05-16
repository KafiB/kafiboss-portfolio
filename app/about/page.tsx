// app/about/page.tsx
import { AboutText } from "@/components/SharedUI";                 // <-- Removed mySkills from here
import { mySkills } from "@/components/lib/SkillsData";            // <-- Added the correct import here!
import SkillBox from "@/components/SkillBox";
import AboutImage from "@/components/AboutImage";

export default function AboutPage() {
  const funFacts =[
    "I like winter more than summer",
    "I often bike with my friends",
    "I like pizza and pasta",
    "I was in Egypt, Poland and Turkey",
    "My favorite movie is The Green Mile",
    "I am still in school",
    "I don't have any siblings"
  ];


  return (
    <div className="bg-[#282C33] min-h-screen">
      <main className="md:pl-12 pt-[68px]">
        <div className="px-6 sm:px-10 lg:px-16 py-16">
          
          {/* Title Header */}
          <div className="mb-12">
            <h1 className="font-mono font-bold text-[28px] sm:text-[32px] text-white">
              <span className="text-[#C778DD]">/</span>about-me
            </h1>
            <p className="font-mono text-[14px] text-[#ABB2BF] mt-3">Who am i?</p>
          </div>

          {/* About Content */}
          <div className="flex flex-col lg:flex-row items-start justify-between gap-12">
            <div className="flex flex-col gap-6 flex-1 max-w-[540px]">
              <AboutText />
            </div>
            <AboutImage />
          </div>

          {/* Skills Area */}
          <div className="mt-24">
            <div className="mb-10">
              <h2 className="font-mono font-bold text-[24px] text-white">
                <span className="text-[#C778DD]">#</span>skills
              </h2>
            </div>
            {/* Maps the same array, but flows naturally into a wrap grid */}
            <div className="flex flex-wrap gap-4">
              {mySkills.map((skill, i) => (
                <SkillBox key={i} title={skill.title}>
                  <p className="font-mono text-[13px] sm:text-[14px] text-[#ABB2BF] leading-loose whitespace-pre-wrap">
                    {skill.items}
                  </p>
                </SkillBox>
              ))}
            </div>
          </div>

          {/* Fun Facts Area */}
          <div className="mt-24 mb-10">
            <div className="mb-10">
              <h2 className="font-mono font-bold text-[24px] text-white">
                <span className="text-[#C778DD]">#</span>my-fun-facts
              </h2>
            </div>
            
            <div className="flex flex-col md:flex-row gap-12 justify-between items-start">
              <div className="flex flex-wrap gap-4 max-w-[650px]">
                {funFacts.map((fact, i) => (
                  <div key={i} className="border border-[#ABB2BF]/30 px-3 py-2 font-mono text-[14px] text-[#ABB2BF] hover:border-[#C778DD]/40 transition-colors">
                    {fact}
                  </div>
                ))}
              </div>

              {/* Decorative block for the fun facts right side */}
              <div className="relative flex-shrink-0 hidden md:block" style={{ width: 160, height: 160 }}>
                <img src="/home/4th-row/Dots.png" alt="" width={60} height={60} className="absolute top-0 left-0 opacity-50" />
                <div className="absolute border border-[#C778DD] w-14 h-14" style={{ top: 50, left: 30 }} />
                <div className="absolute border border-[#C778DD] w-14 h-14" style={{ top: 70, left: 50 }} />
                <img src="/home/4th-row/Dots.png" alt="" width={60} height={60} className="absolute bottom-0 right-0 opacity-50" />
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}