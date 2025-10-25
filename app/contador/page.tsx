import { Contador } from "../components/shared/exemplos/contador/contador.component";
import { Pagina } from "../components/shared/pagina.component";

export default function ContadorPage() {
    return (
        <Pagina titulo="Contador" subtitulo="Exemplo de contador com estado">
            <Contador inicial={15} />
            <Contador/>
            <Contador inicial={20} />
            <Contador inicial={25} />
        </Pagina>
    )
}