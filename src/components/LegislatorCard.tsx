import { useNavigate } from "react-router-dom";

export type LegislatorCardProps = {
  initials: string;
  avatarColor: string;
  name: string;
  chamber: string;
  province: string;
  party: string;
  since: string;
  badge: string;
  badgeColor: "ucr" | "pro" | "peronismo" | "otros";
  advisors: number;
  projects: number;
  attendance: number;
  votes: number;
  href: string;
};

export function LegislatorCard({
  initials,
  avatarColor,
  name,
  chamber,
  province,
  party,
  since,
  badge,
  badgeColor,
  advisors,
  projects,
  attendance,
  votes,
  href,
}: LegislatorCardProps) {
  const navigate = useNavigate();

  const badgeStyles = {
    ucr: "bg-[#74a9d833] text-[#74a9d8]",
    pro: "bg-[#e8c84a22] text-[#e8c84a]",
    peronismo: "bg-[#c0392b22] text-[#e74c3c]",
    otros: "bg-[#7bc47f22] text-[#7bc47f]",
  };

  const attendanceColor =
    attendance >= 75
      ? "text-[#7bc47f]"
      : attendance >= 60
      ? "text-[#e8c84a]"
      : "text-[#c0392b]";

  const attendanceBar =
    attendance >= 75
      ? "bg-[#7bc47f]"
      : attendance >= 60
      ? "bg-[#e8c84a]"
      : "bg-[#c0392b]";

  const voteColor =
    votes >= 75
      ? "text-[#7bc47f]"
      : votes >= 60
      ? "text-[#e8c84a]"
      : "text-[#c0392b]";

  const voteBar =
    votes >= 75
      ? "bg-[#7bc47f]"
      : votes >= 60
      ? "bg-[#e8c84a]"
      : "bg-[#c0392b]";

  return (
    <article onClick={() => navigate(href)} className="group cursor-pointer relative overflow-hidden border border-[#222] bg-[#2a2a2a] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#74a9d8] hover:bg-[#1a1a1a]">

      <div className="absolute left-0 top-0 h-full w-1 origin-bottom scale-y-0 bg-[#74a9d8] transition-transform duration-200 group-hover:scale-y-100" />

      <div className="mb-5 flex gap-4">
        <div
          style={{ background: avatarColor }}
          className="flex h-13 w-13 shrink-0 items-center justify-center rounded-full border-2 border-[#222] font-playfair text-xl font-bold text-white"
        >
          {initials}
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="font-playfair text-lg font-bold leading-tight text-white">
            {name}
          </h3>

          <p className="mt-1 font-ibm-plex-mono text-[0.55rem] uppercase tracking-wider text-[#888] leading-6">
            {chamber} · {province}
            <br />
            {party} · Desde {since}
          </p>
        </div>
      </div>

      <span
        className={`mb-5 inline-block px-2 py-1 text-[0.55rem] font-ibm-plex-mono uppercase tracking-wider font-medium ${badgeStyles[badgeColor]}`}
      >
        {badge}
      </span>

      <div className="mb-5 grid grid-cols-3 gap-2">
        <div className="bg-[#0a0a0a] p-3 text-center">
          <span className="block font-playfair text-2xl font-bold text-[#e8c84a]">
            {advisors}
          </span>

          <span className="font-ibm-plex-mono text-[0.5rem] uppercase tracking-wider text-[#888]">
            Asesores
          </span>
        </div>

        <div className="bg-[#0a0a0a] p-3 text-center">
          <span className="block font-playfair text-2xl font-bold text-[#7bc47f]">
            {projects}
          </span>

          <span className="font-ibm-plex-mono text-[0.5rem] uppercase tracking-wider text-[#888]">
            Proyectos
          </span>
        </div>

        <div className="bg-[#0a0a0a] p-3 text-center">
          <span
            className={`block font-playfair text-2xl font-bold ${attendanceColor}`}
          >
            {attendance}%
          </span>

          <span className="font-ibm-plex-mono text-[0.5rem] uppercase tracking-wider text-[#888]">
            Asistencia
          </span>
        </div>
      </div>

      <div className="mb-3 flex items-center gap-3">
        <span className="w-20 shrink-0 font-ibm-plex-mono text-[0.55rem] uppercase tracking-wider text-[#888]">
          Asistencia
        </span>

        <div className="h-1 flex-1 bg-[#222]">
          <div
            className={`h-full ${attendanceBar}`}
            style={{ width: `${attendance}%` }}
          />
        </div>

        <span
          className={`w-10 text-right font-ibm-plex-mono text-[0.6rem] ${attendanceColor}`}
        >
          {attendance}%
        </span>
      </div>

      <div className="flex items-center gap-3">
        <span className="w-20 shrink-0 font-ibm-plex-mono text-[0.55rem] uppercase tracking-wider text-[#888]">
          Votaciones
        </span>

        <div className="h-1 flex-1 bg-[#222]">
          <div
            className={`h-full ${voteBar}`}
            style={{ width: `${votes}%` }}
          />
        </div>

        <span
          className={`w-10 text-right font-ibm-plex-mono text-[0.6rem] ${voteColor}`}
        >
          {votes}%
        </span>
      </div>
    </article>
  );
}