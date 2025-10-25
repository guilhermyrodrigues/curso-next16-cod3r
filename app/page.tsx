import { Contador } from "./components/shared/exemplos/contador/contador.component";
import { Pagina } from "./components/shared/pagina.component";
import Titulo from "./components/shared/titulo.component";

export default function Home() {
  return (
     <Pagina titulo="Página Inicial" subtitulo="Bem vindo à página inicial">
      <span>Corpo 1</span>  
      <span>Corpo 2</span>  
      <span>Corpo 3</span>  
    </Pagina>
  )
 
  //   <div className="flex flex-col gap-10 p-10">
  //     <Titulo princial = 'Titulo principal' secundario = 'Bem vindo a nossa aplicação'/>
  //     <Contador inicial={10}/>
  //     <Contador inicial={20}/>
  //   </div>
  // );
}
