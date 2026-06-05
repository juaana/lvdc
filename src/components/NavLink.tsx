export function NavLink({ href, children }) {
    return (
      <a
        href={href}
        className="
          flex items-center
          px-6 py-4
          font-ibm-plex-mono text-[0.65rem] uppercase tracking-[0.15em]
          no-underline text-gray-400
          border-b border-zinc-800
          cursor-pointer transition-all duration-200
          hover:bg-zinc-900 hover:text-white hover:text-[#74A9D8]
          md:py-0 md:border-b-0 md:border-x md:border-zinc-800
        "
      >
        {children}
      </a>
    )
  }