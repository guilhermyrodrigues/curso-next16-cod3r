export interface TituloProps {
    princial: string;
    secundario?: string;
}


export default function Titulo(props: TituloProps) {
    return (
        <div className="flex flex-col">
            <h1 className="text-lg font-black">{props.princial}</h1>
            <h2 className="text-sm text-zinc-400">{props.secundario}</h2>
        </div>
    )
}