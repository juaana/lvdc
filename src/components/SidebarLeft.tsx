import { FilterGroup } from "./FilterGroup";
import { RankingItem } from "./RankingItem";




export function SidebarLeft() {
  return (
    <aside className="border-r border-[#222]">

      <section className="border-b border-[#222] p-6">

        <div className="mb-6 flex items-center justify-between font-ibm-plex-mono text-[0.6rem] uppercase tracking-[0.3em] text-[#74a9d8]">
          <span>Filtros</span>

          <button className="text-[0.55rem] tracking-normal uppercase text-[#888] hover:text-white">
            Limpiar
          </button>
        </div>

        <FilterGroup
          label="Cámara"
          active="Todos"
          options={["Todos", "Senado", "Diputados"]}
        />

        <FilterGroup
          label="Bloque"
          active="Todos"
          options={[
            "Todos",
            "UxP",
            "UCR",
            "PRO",
            "LLA",
            "Otros",
          ]}
        />

        <FilterGroup
          label="Provincia"
          options={[
            "CABA",
            "Buenos Aires",
            "Córdoba",
            "Santa Fe",
            "Mendoza",
            "+ otras",
          ]}
        />

        <FilterGroup
          label="Ordenar por"
          active="Asesores"
          options={[
            "Asesores",
            "Asistencia",
            "Proyectos",
            "Gastos",
          ]}
        />
      </section>

      <section className="border-b border-[#222] p-6">

        <div className="mb-5 flex items-center justify-between font-ibm-plex-mono text-[0.6rem] uppercase tracking-[0.3em] text-[#74a9d8]">
          <span>🏆 Más asesores</span>

          <button className="text-[0.55rem] tracking-normal text-[#888] hover:text-white">
            Ver todos
          </button>
        </div>

        <RankingItem
          position={1}
          name="Cristina F. de Kirchner"
          subtitle="UxP · Santa Cruz"
          value={48}
        href="/cristina-f-de-kirchner"
        />

        <RankingItem
          position={2}
          name="Sergio Massa"
          subtitle="UxP · Buenos Aires"
          value={41}
          href="/sergio-massa"          
        />

        <RankingItem
          position={3}
          name="Mauricio Macri"
          subtitle="PRO · CABA"
          value={37}
          href="/mauricio-macri"
        />

        <RankingItem
          position={4}  
          name="Germán Martínez"
          subtitle="UxP · Santa Fe"
          value={29}
          href="/german-martinez"
        />

        <RankingItem
          position={5}
          name="Rodrigo de Loredo"
          subtitle="UCR · Córdoba"
          value={24}
          href="/rodrigo-de-loredo"
        />
      </section>

      <section className="p-6">

        <div className="mb-5 flex items-center justify-between font-ibm-plex-mono text-[0.6rem] uppercase tracking-[0.3em] text-[#74a9d8]">
          <span>😴 Menor asistencia</span>

          <button className="text-[0.55rem] tracking-normal text-[#888] hover:text-white">
            Ver todos
          </button>
        </div>

        <RankingItem
          position={1}
          name="Juan Pérez"
          subtitle="Otros · Chaco"
          value="22%"
          valueColor="#c0392b"
          href="/juan-perez"
        />

        <RankingItem
          position={2}
          name="Ana González"
          subtitle="UxP · Formosa"
          value="31%"
          valueColor="#c0392b"
          href="/ana-gonzalez"
        />

        <RankingItem
          position={3}
          name="Roberto Fernández"
          subtitle="PRO · Salta"
          value="35%"
          valueColor="#c0392b"
          href="/roberto-fernandez"
        />
      </section>

    </aside>
  );
}