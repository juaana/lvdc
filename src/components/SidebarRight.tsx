import { NewsItem } from "./NewsItem";
import { VoteItem } from "./VoteItem";

export function SidebarRight() {
  return (
    <aside className="h-full">

      <section>
        <div className="border-b border-[#222] p-6">
          <h3 className="font-ibm-plex-mono text-[0.65rem] uppercase tracking-[0.3em] text-[#74a9d8]">
            Últimas noticias
          </h3>
        </div>

        <NewsItem
          tag="Sesión · Senado"
          title="El Senado aprobó la reforma del sistema previsional con 41 votos"
          meta="Hace 2 horas · Infobae"
        />

        <NewsItem
          tag="Asesores · Presupuesto"
          title="Diputados: revelan que 12 legisladores superan los 40 asesores cada uno"
          meta="Ayer · La Nación"
        />

        <NewsItem
          tag="Declaraciones Juradas"
          title="Venció el plazo para actualizar las declaraciones juradas patrimoniales"
          meta="14 Mar · Clarín"
        />

        <NewsItem
          tag="Comisiones"
          title="Presupuesto y Hacienda sesionará el martes para tratar el proyecto de DNU"
          meta="13 Mar · La Política Online"
        />
      </section>

      <section>

        <div className="border-y border-[#222] p-6">
          <h3 className="font-ibm-plex-mono text-[0.65rem] uppercase tracking-[0.3em] text-[#74a9d8]">
            Últimas votaciones
          </h3>
        </div>

        <VoteItem
          color="#7bc47f"
          text="Reforma previsional — aprobado 134-88"
          meta="Cámara de Diputados · 14 Mar"
        />

        <VoteItem
          color="#c0392b"
          text="DNU 70/2023 — rechazado por el Senado"
          meta="Senado · 14 Mar"
        />

        <VoteItem
          color="#7bc47f"
          text="Ley Ómnibus — aprobado en general"
          meta="Cámara de Diputados · 6 Feb"
        />

        <VoteItem
          color="#444"
          text="Presupuesto universitario — abstención del bloque PRO"
          meta="Cámara de Diputados · 1 Feb"
        />

      </section>
    </aside>
  );
}