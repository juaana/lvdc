import { SidebarLeft } from "./SidebarLeft";
import { LegislatorGrid } from "./LegislatorGrid";
import { SidebarRight } from "./SidebarRight";

export function MainGrid() {
  return (
    <section
      className="
        grid
        grid-cols-1
        xl:grid-cols-[320px_1fr_280px]
        border-b
        border-[#222]
        min-h-screen
      "
    >

      <div className="order-2 xl:order-1">
        <SidebarLeft />
      </div>


      <main className="order-1 xl:order-2 p-6 lg:p-8 min-w-0">
        <LegislatorGrid />
      </main>


      <div className="order-3 xl:order-3 border-t xl:border-t-0 xl:border-l border-[#222]">
        <SidebarRight />
      </div>
    </section>
  );
}