import Link from "next/link";
import { featuredProjects } from "./lib/ProjectsData";
import { AppCard } from "./ProjectCard";

export default function ProjectsSection() {
  return (
    <section id="works" className="md:pl-12 bg-[#282C33] py-20 sm:py-24">
      <div className="px-6 sm:px-10 lg:px-16">
        <div className="flex items-center justify-between mb-12">
          <div className="flex items-center gap-5">
            <h2 className="font-mono font-bold text-[22px] sm:text-[26px] text-white whitespace-nowrap">
              <span className="text-[#C778DD]">#</span>projects
            </h2>
            <div className="hidden sm:block h-px bg-[#C778DD] w-40 lg:w-64" />
          </div>
          <Link href="/works"
            className="font-mono text-[14px] text-white hover:text-[#C778DD] transition-colors flex items-center gap-2">
            View all <span className="text-[#ABB2BF]">~~&gt;</span>
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {featuredProjects.map((p) => (
            <AppCard key={p.id} {...p} />
          ))}
        </div>
      </div>
    </section>
  );
}