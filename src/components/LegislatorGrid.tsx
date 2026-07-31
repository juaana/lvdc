import {
  LegislatorCard,
  type LegislatorCardProps,
} from "./LegislatorCard";

const legislators: LegislatorCardProps[] = [
  {
    initials: "CK",
    avatarColor: "#1a3a5c",
    name: "Cristina Fernández de Kirchner",
    chamber: "Senadora",
    province: "Santa Cruz",
    party: "UxP",
    since: "2023",
    badge: "Unión por la Patria",
    badgeColor: "peronismo",
    advisors: 48,
    projects: 12,
    attendance: 41,
    votes: 58,
    href: "/cristina-f-de-kirchner",
  },
  {
    initials: "MM",
    avatarColor: "#5c3a1a",
    name: "Mauricio Macri",
    chamber: "Diputado",
    province: "CABA",
    party: "PRO",
    since: "2023",
    badge: "PRO",
    badgeColor: "pro",
    advisors: 37,
    projects: 8,
    attendance: 38,
    votes: 52,
    href: "/mauricio-macri",
  },
  {
    initials: "GM",
    avatarColor: "#1a5c2a",
    name: "Germán Martínez",
    chamber: "Diputado",
    province: "Santa Fe",
    party: "UxP",
    since: "2019",
    badge: "Unión por la Patria",
    badgeColor: "peronismo",
    advisors: 29,
    projects: 34,
    attendance: 88,
    votes: 91,
    href: "/german-martinez",
  },
  {
    initials: "RL",
    avatarColor: "#2c4a7c",
    name: "Rodrigo de Loredo",
    chamber: "Diputado",
    province: "Córdoba",
    party: "UCR",
    since: "2021",
    badge: "UCR",
    badgeColor: "ucr",
    advisors: 24,
    projects: 21,
    attendance: 79,
    votes: 83,
    href: "/rodrigo-de-loredo",
  },
  {
    initials: "VV",
    avatarColor: "#4a2c7c",
    name: "Victoria Villarruel",
    chamber: "Senadora",
    province: "CABA",
    party: "LLA",
    since: "2023",
    badge: "La Libertad Avanza",
    badgeColor: "otros",
    advisors: 18,
    projects: 6,
    attendance: 63,
    votes: 71,
    href: "/victoria-villarruel",
  },
  {
    initials: "MO",
    avatarColor: "#3a5c1a",
    name: "Maximiliano Olivares",
    chamber: "Diputado",
    province: "San Juan",
    party: "UxP",
    since: "2021",
    badge: "Unión por la Patria",
    badgeColor: "peronismo",
    advisors: 11,
    projects: 17,
    attendance: 92,
    votes: 95,
    href: "/maximiliano-olivares",
  },
];

export function LegislatorGrid() {
  return (
    <>
      <header className="flex flex-col gap-4 border-b border-[#222] pb-6 mb-6 md:flex-row md:items-center md:justify-between">
        <h2 className="font-playfair text-3xl font-bold text-white">
          Legisladores
        </h2>

        <div className="flex gap-2">
          <button className="border border-[#74a9d8] px-3 py-2 text-[#74a9d8] text-xs uppercase font-ibm-plex-mono cursor-pointer">
            Grilla
          </button>

          <button className="border border-[#444] px-3 py-2 text-[#888] hover:border-[#74a9d8] hover:text-[#74a9d8] text-xs uppercase font-ibm-plex-mono cursor-pointer">
            Lista
          </button>

          <button className="border border-[#444] px-3 py-2 text-[#888] hover:border-[#74a9d8] hover:text-[#74a9d8] text-xs uppercase font-ibm-plex-mono cursor-pointer">
            Mapa
          </button>
        </div>
      </header>

      <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
        {legislators.map((legislator) => (
          <LegislatorCard 
            key={legislator.name}
            {...legislator}
          />
        ))}
      </div>
    </>
  );
}