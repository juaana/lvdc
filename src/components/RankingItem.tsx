import { useNavigate } from "react-router-dom";

type RankingItemProps = {
  position: number;
  name: string;
  subtitle: string;
  value: string | number;
  href: string;
  valueColor?: string;
};

export function RankingItem({
  position,
  name,
  subtitle,
  value,
  href,
  valueColor = "#e8c84a",
}: RankingItemProps) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(href)}
      className="flex items-center gap-3 py-3 border-b border-[#222] hover:pl-2 transition-all cursor-pointer last:border-b-0"
    >
      <div className="w-8 shrink-0 text-center font-playfair text-2xl font-black text-[#222]">
        {position}
      </div>

      <div className="flex-1 min-w-0">
        <div className="truncate text-sm font-medium text-white">
          {name}
        </div>

        <div className="mt-1 font-ibm-plex-mono text-[0.55rem] uppercase tracking-wider text-[#888]">
          {subtitle}
        </div>
      </div>

      <div
        className="shrink-0 font-ibm-plex-mono text-xs font-medium"
        style={{ color: valueColor }}
      >
        {value}
      </div>
    </div>
  );
}