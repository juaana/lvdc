import { HeroItem } from "./HeroItem"
export function Hero(){
    return (
<section className="grid grid-cols-2 min-h-[70vh] border-b border-[#222]">
 <div
  className="relative overflow-hidden px-20 py-12 border-r border-[#222] flex flex-col justify-center before:content-[''] before:absolute before:top-[-50%] before:left-150 before:w-150 before:h-150 before:pointer-events-none before:bg-[radial-gradient(circle,rgba(116,169,216,0.08)_0%,transparent_70%)]">
    <div className="font-ibm-plex-mono text-[0.65rem] tracking-[0.3em] text-[#74a9d8] uppercase mb-8 flex items-center gap-4 before:content-[''] before:w-7.5 before:h-px before:bg-[#74a9d8]">Transparencia legislativa</div>
    <h1 className="font-black text-[5rem] leading-none mb-8 text-white font-playfair">El Congreso <em className="italic text-[#74a9d8]">al descubierto.</em></h1>
    <p className="text-base text-[#888] leading-[1.7] max-w-120 mb-12">Datos públicos sobre senadores y diputados de la Nación: asistencias, votaciones, asesores, gastos y declaraciones juradas. Todo en un lugar.</p>
    <div className="flex border border-[#444] bg-[#2a2a2a] max-w-120 transition-colors duration-200 focus-within:border-[#74a9d8]">
      <input className="flex-1 bg-transparent border-none px-[1.2rem] py-4 text-white text-[0.9rem] outline-none placeholder:text-[#888] font-ibm-plex-mono" placeholder="Buscar legislador, provincia o bloque..."></input>
      <button className="bg-[#74a9d8] border-none px-6 text-black text-[0.65rem] tracking-[0.15em] uppercase cursor-pointer font-medium transition-colors duration-200 hover:bg-white font-ibm-plex-mono">Buscar</button>
    </div>
  </div>
  <div className="grid grid-cols-2 grid-rows-2">
    <HeroItem
  icon="👥"
  value="1.847"
  color="#74a9d8"
  title="Asesores registrados"
  subtitle="En ambas cámaras"
/>

<HeroItem
  icon="💰"
  value="$4.2B"
  color="#e8c84a"
  title="Costo mensual asesores"
  subtitle="Datos Presupuesto 2024"
/>

<HeroItem
  icon="🗳️"
  value="61%"
  color="#c0392b"
  title="Asistencia promedio"
  subtitle="Sesiones ordinarias 2024"
/>

<HeroItem
  icon="📋"
  value="2.340"
  color="#7bc47f"
  title="Proyectos presentados"
  subtitle="Período 2025-2026"
/>
  </div>
</section>    )
}