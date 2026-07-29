import { TickerItem } from "./TickerItem";

export function Ticker() {
  const newsList = [
    'Sesión ordinaria · 14 Mar 2024',
    'Presupuesto 2024 aprobado por 134 votos',
    'Bloque UCR suma nuevo diputado',
    'Declaraciones juradas actualizadas · Feb 2024',
    'Asesores: costo total mensual $4.200M'
  ];

  return (
    <div className="bg-[#2c5f8a] py-[0.6rem] overflow-hidden border-b border-[#222]">
      <div className="flex gap-16 whitespace-nowrap animate-ticker">
        {newsList.map((news) => (
          <TickerItem key={news}>{news}</TickerItem>
        ))}
      </div>
    </div>
  );
}