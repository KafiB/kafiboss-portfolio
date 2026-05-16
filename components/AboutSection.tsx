import Link from "next/link";
import { AboutText} from "./SharedUI";
import AboutImage from "./AboutImage";
export default function AboutSection() {
    return (
        <section id="about-me" className="pl-14 bg-[#282C33] py-16">
            <div className="px-6 lg:px-10 w-full">
                <div className="flex items-center gap-4 mb-10">
                    <h2 className="font-mono font-bold text-[24px] text-white whitespace-nowrap">
                        <span className="text-[#C778DD]">#</span>about-me
                    </h2>
                    <div className="h-px bg-[#C778DD]" style={{ width: 300 }} />
                </div>

                <div className="flex flex-col lg:flex-row items-start justify-between gap-12">
                    <div className="flex flex-row items-start gap-4 flex-1 max-w-[540px]">
                        <div className="flex-shrink-0 hidden lg:block">
                            <img src="/home/4th-row/Rectangle 26.png" alt="" width={66} height={180} style={{ objectFit: "contain", opacity: 0.6 }} />
                        </div>
                        <div className="flex flex-col gap-5">
                            {/* Reusing text here */}
                            <AboutText /> 
                            <div className="mt-2">
                                {/* Changed to navigate to the new page */}
                                <Link href="/about" className="inline-flex items-center gap-2 border border-[#C778DD] font-mono text-[13px] text-white px-5 py-2.5 hover:bg-[#C778DD]/10 transition-colors w-fit">
                                    Read more →
                                </Link>
                            </div>
                        </div>
                    </div>
                    {/* Reusing Image here */}
                    <AboutImage />
                </div>
            </div>
        </section>
    );
}