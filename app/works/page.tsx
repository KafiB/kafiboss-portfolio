import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// 1. Corrected path to your lib folder and imported the Types to fix the 'any' error
import { completeApps, smallProjects, CompleteApp, SmallProject } from "@/components/lib/ProjectsData";

// 2. Corrected file name from ProjectCards to ProjectCard (singular)
import { AppCard, SmallCard } from "@/components/ProjectCard";

export default function WorksPage() {
  return (
    <div className="bg-[#282C33] min-h-screen">
      <main className="md:pl-12 pt-[68px]">
        <div className="px-6 sm:px-10 lg:px-16 py-16">

          {/* ── Page heading ── */}
          <div className="mb-2">
            <div className="flex items-center gap-2 mb-2">
              <img src="/about/ab.png" alt="" width={14} height={20}
                style={{ objectFit: "contain" }} />
              <h1 className="font-mono font-bold text-[28px] sm:text-[34px] text-white">
                projects
              </h1>
            </div>
            <p className="font-mono text-[14px] text-[#ABB2BF]">
              List of my projects
            </p>
          </div>

          {/* ── Complete apps ── */}
          <div className="mt-14">
            <div className="flex items-center gap-4 mb-8">
              <h2 className="font-mono font-bold text-[20px] sm:text-[22px] text-white whitespace-nowrap">
                <span className="text-[#C778DD]">#</span>complete-apps
              </h2>
              <div className="hidden sm:block h-px bg-[#ABB2BF]/20 flex-1" />
              <div className="hidden lg:block border border-[#ABB2BF]/20 w-12 h-12 flex-shrink-0" />
            </div>

            {/* ALL complete apps — no filter */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {/* Added explicit type to 'p' */}
              {completeApps.map((p: CompleteApp) => (
                <AppCard key={p.id} {...p} />
              ))}
            </div>
          </div>

          {/* ── Small projects ── */}
          <div className="mt-20">
            <div className="flex items-center gap-4 mb-8">
              <h2 className="font-mono font-bold text-[20px] sm:text-[22px] text-white whitespace-nowrap">
                <span className="text-[#C778DD]">#</span>small-projects
              </h2>
              <div className="hidden sm:block h-px bg-[#ABB2BF]/20 flex-1" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {/* Added explicit type to 'p' */}
              {smallProjects.map((p: SmallProject) => (
                <SmallCard key={p.id} {...p} />
              ))}
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}