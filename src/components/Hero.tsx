import { HeroItem } from "./HeroItem";

export function Hero() {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 min-h-[70vh] border-b border-[#222]">
      <div
        className="
          relative overflow-hidden
          px-6 py-10
          md:px-10
          lg:px-16
          xl:px-20
          border-b lg:border-b-0 lg:border-r border-[#222]
          flex flex-col justify-center
          before:content-['']
          before:absolute
          before:top-[-40%]
          before:right-[-20%]
          lg:before:left-150
          before:w-96
          before:h-96
          lg:before:w-150
          lg:before:h-150
          before:pointer-events-none
          before:bg-[radial-gradient(circle,rgba(116,169,216,0.08)_0%,transparent_70%)]
        "
      >
        <div className="font-ibm-plex-mono text-[0.65rem] tracking-[0.3em] text-[#74a9d8] uppercase mb-6 flex items-center gap-4 before:content-[''] before:w-7 before:h-px before:bg-[#74a9d8]">
          Transparencia legislativa
        </div>

        <h1
          className="
            font-playfair font-black text-white leading-none mb-6
            text-4xl
            sm:text-5xl
            md:text-6xl
            lg:text-7xl
            xl:text-[5rem]
          "
        >
          El Congreso{" "}
          <em className="italic text-[#74a9d8]">
            al descubierto.
          </em>
        </h1>

        <p className="text-sm md:text-base text-[#888] leading-7 max-w-xl mb-10">
          Datos públicos sobre senadores y diputados de la Nación:
          asistencias, votaciones, asesores, gastos y declaraciones
          juradas. Todo en un lugar.
        </p>

        <div className="flex flex-col sm:flex-row border border-[#444] bg-[#2a2a2a] max-w-xl transition-colors duration-200 focus-within:border-[#74a9d8]">
          <input
            className="flex-1 bg-transparent px-5 py-4 outline-none text-white placeholder:text-[#888] font-ibm-plex-mono text-sm"
            placeholder="Buscar legislador, provincia o bloque..."
          />

          <button
            className="
              cursor-pointer
              bg-[#74a9d8]
              px-6
              py-4
              text-black
              text-[0.65rem]
              uppercase
              tracking-[0.15em]
              font-medium
              hover:bg-white
              transition-colors
              font-ibm-plex-mono
            "
          >
            Buscar
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2">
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
    </section>
  );
}