import { NavLink } from "./NavLink"
import { Menu, X } from "lucide-react"
import { useState } from "react"

export function Header() {
  const [abierto, setAbierto] = useState(false)

  const links = [
    { label: "Inicio",     href: "/inicio" },
    { label: "Senadores",  href: "/senadores" },
    { label: "Diputados",  href: "/diputados" },
    { label: "Votaciones", href: "/votaciones" },
    { label: "Asesores",   href: "/asesores" },
  ]

  return (
    <header className="border-b border-[#74A9D8]/40 flex flex-wrap items-stretch justify-between bg-black sticky top-0 z-50">


      <div className="py-[1.2rem] px-[1.5rem] md:px-[3rem] border-r border-zinc-800">
        <div className="font-ibm-plex-mono text-[0.6rem] tracking-[0.3rem] text-[#74A9D8] uppercase mb-[0.3rem]">
          República Argentina
        </div>
        <div className="font-playfair text-[1.4rem] md:text-[1.6rem] font-black text-white leading-none">
          La <span className="text-[#74A9D8]">Vidriera</span> del Congreso
        </div>
      </div>

    
      <nav className="hidden md:flex items-stretch">
        {links.map((link) => (
          <NavLink key={link.href} href={link.href}>{link.label}</NavLink>
        ))}
      </nav>

   
      <button
        onClick={() => setAbierto(!abierto)}
        className="md:hidden flex items-center px-5 text-gray-400 hover:text-white transition-all cursor-pointer"
      >
        {abierto ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      
      {abierto && (
        <nav className="w-full flex flex-col bg-black border-t border-zinc-800 md:hidden">
          {links.map((link) => (
            <NavLink key={link.href} href={link.href}>{link.label}</NavLink>
          ))}
        </nav>
      )}

    </header>
  )
}