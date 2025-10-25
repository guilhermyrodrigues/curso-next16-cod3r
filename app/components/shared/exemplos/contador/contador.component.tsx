'use client'

import { useState } from "react";

export interface ContadorProps {
    inicial?: number;
}


export function Contador(props: ContadorProps) {
    const [valor, setValor] = useState(props.inicial ?? 0);

    function incrementar() {
        setValor(valor + 1);
    }

    function decrementar() {
        setValor(valor - 1);
    }

    return (
        <div className="flex flex-col items-start gap-4">
            <span className="text-3xl font-black">{valor}</span>
            <div className="flex gap-2">
                <button className="btn btn-primary" onClick={incrementar}>Adicionar</button>
                <button className="btn btn-secondary" onClick={decrementar}>Diminuir</button>
            </div>
            
        </div>
    )
}