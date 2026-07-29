interface HeroItemProps {
  icon: string;
  value: string;
  color: string;
  title: string;
  subtitle: string;
}

export function HeroItem({ icon, value, color, title, subtitle }: HeroItemProps) {
  return (
    <div className="p-12 border-b border-r border-[#222] flex flex-col items-start justify-end relative overflow-hidden cursor-default transition-colors duration-300 hover:bg-[#2a2a2a]">
      <div className="text-[2rem] mb-4 opacity-40">{icon}</div>

      <div
        className="font-playfair text-[4rem] font-black leading-none mb-2"
        style={{ color }}
      >
        {value}
      </div>

      <div className="font-ibm-plex-mono text-[0.65rem] tracking-[0.2rem] uppercase text-[#888]">
        {title}
      </div>

      <div className="font-ibm-plex-mono text-[0.75rem] text-[#888] mt-[0.3rem]">
        {subtitle}
      </div>
    </div>
  );
}