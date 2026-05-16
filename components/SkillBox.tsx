type SkillBoxProps = {
  title: string;
  children: React.ReactNode;
};

export default function SkillBox({ title, children }: SkillBoxProps) {
  return (
    <div className="border border-[#ABB2BF]/30 flex flex-col hover:border-[#C778DD]/40 transition-colors" style={{ minWidth: 180 }}>
      <div className="px-5 py-3 border-b border-[#ABB2BF]/30 bg-[#2d3139]">
        <span className="font-mono font-bold text-[14px] sm:text-[15px] text-white">{title}</span>
      </div>
      <div className="px-5 py-4 flex-1">
        {children}
      </div>
    </div>
  );
}