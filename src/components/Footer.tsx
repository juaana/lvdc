export function Footer(){


    return(
        <footer className=" border-t-2  border-[#74A9D8] py-[2rem] px-[3rem] flex flex-col md:flex-row justify-between items-center gap-3 md:gap-0">
            <div className="font-playfair text-[1.2rem] font-black text-[#444]">
              La Vidriera · 2026
            </div>
            <div className="font-ibm-plex-mono text-[0.6rem] text-[#888] text-center flex flex-col">
                <span>Todos los datos son de fuente pública · HCD · HCS · Oficina Anticorrupción · Presupuesto Nacional</span>
                <span>Este sitio no tiene fines comerciales ni partidarios.</span>
            </div>

            <div className="flex gap-[2rem] ">

                <a className="font-black md:font-normal font-ibm-plex-mono text-[0.6rem] text-[#888] text-center hover:text-[#74a9d8] uppercase cursor-pointer transition-all">Fuentes</a>
                <a className="font-black md:font-normal font-ibm-plex-mono text-[0.6rem] text-[#888] text-center hover:text-[#74a9d8] uppercase cursor-pointer transition-all">API</a>
                <a className="font-black md:font-normal font-ibm-plex-mono text-[0.6rem] text-[#888] text-center hover:text-[#74a9d8] uppercase cursor-pointer transition-all">Github</a>
                <a className="font-black md:font-normal font-ibm-plex-mono text-[0.6rem] text-[#888] text-center hover:text-[#74a9d8] uppercase cursor-pointer transition-all">Contacto</a>
            </div>
        </footer>


    )
}