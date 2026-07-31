type Props = {
  tag: string;
  title: string;
  meta: string;
};

export function NewsItem({ tag, title, meta }: Props) {
  return (
    <article className="border-b border-[#222] p-6 hover:bg-[#2a2a2a] transition cursor-pointer">
      <p className="mb-2 text-[0.6rem] uppercase tracking-[0.15em] text-[#74a9d8] font-ibm-plex-mono">
        {tag}
      </p>

      <h3 className="text-sm leading-6 text-white font-medium">
        {title}
      </h3>

      <p className="mt-2 text-[0.6rem] text-[#888] font-ibm-plex-mono">
        {meta}
      </p>
    </article>
  );
}