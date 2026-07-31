type FilterGroupProps = {
  label: string;
  options: string[];
  active?: string;
};

export function FilterGroup({
  label,
  options,
  active,
}: FilterGroupProps) {
  return (
    <div className="mb-5">
      <h4 className="mb-2 font-ibm-plex-mono text-[0.6rem] uppercase tracking-[0.15em] text-[#888]">
        {label}
      </h4>

      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option}
            className={`border px-3 py-1 text-[0.6rem] uppercase tracking-wide font-ibm-plex-mono transition-all cursor-pointer
            ${
              option === active
                ? "border-[#74a9d8] bg-[#74a9d81a] text-[#74a9d8]"
                : "border-[#444] text-[#888] hover:border-[#74a9d8] hover:text-[#74a9d8]"
            }`}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}