type Props = {
  color: string;
  text: string;
  meta: string;
};

export function VoteItem({ color, text, meta }: Props) {
  return (
    <div className="flex gap-4 border-b border-[#222] p-6">
      <div
        className="mt-1 h-2 w-2 rounded-full shrink-0"
        style={{ background: color }}
      />

      <div>
        <p className="text-sm leading-6 text-white">
          {text}
        </p>

        <p className="mt-2 text-[0.6rem] text-[#888] font-ibm-plex-mono">
          {meta}
        </p>
      </div>
    </div>
  );
}