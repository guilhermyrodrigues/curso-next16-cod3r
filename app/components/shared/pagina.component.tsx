import Titulo from "./titulo.component";
import Menu from "./menu.component";

export interface PaginaProps {
    titulo?: string;
    subtitulo?: string;
    children?: React.ReactNode;
}


export function Pagina(props: PaginaProps) {
    
    return (
        <div className="flex min-h-screen">
            <aside className="flex flex-col gap-6 bg-zinc-800 w-64 p-6">
                <h2 className="text-xl font-black">Logo</h2>
                <Menu />
            </aside>
            <main className="flex-1 flex flex-col gap-6 p-6"> 
                <Titulo
                princial={props.titulo ?? 'Título padrão'}
                secundario={props.subtitulo ?? 'Subtítulo padrão'}
                />
                <div>
                    {props.children}
                </div>
                
            </main>
        </div>
    )
}