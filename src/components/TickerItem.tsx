export function TickerItem(props){
    return (
        <span className="font-ibm-plex-mono text-[0.65rem] tracking-normal uppercase text-white flex items-center gap-[0.5rem] before:content-['▸'] before:text-yellow-400 before:mr-2">{props.children}</span>
    )
}