'use client'

import { Beer } from "@/types/beer";
import axios from "axios";
import { useEffect, useState } from "react";


export default function Beers() {
    const [beer,setBeer] = useState<Beer[]>([]);

    async function carregarCervejas() {
        try{
            const response = await axios.
            get('http://localhost:8080/beers')

        setBeer(response.data)
        } catch (error) {
            console.log(error);
        }
    }

    async function excluir(id: number) {
        
        const confirmar = confirm("Deseja realmente excluir esta cerveja?")

        if(!confirmar) return 

        try {
            await axios.delete(`http://localhost:8080/beers/${id}`)

            carregarCervejas()
        } catch (error) {
            console.log(error)
            alert("Erro ao excluir!")
        }

    }

    useEffect(()=>{
        carregarCervejas()
    },[])

    return(
        <div className="p-10">
            <h1 className="text-3xl font-bold mb-6">HAUS BEER ADMIN</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {beer.map((beer)=>(
                    <div key={beer.id} className="border rounded-lg p-4 shadow">

                        <img src={beer.imagem}
                        className="w-24 h-24 object-cover rounded mb-2"
                        alt="imagem da bebida"
                        />
                        <h2 className="text-xl font-bold">{beer.nome}</h2>

                        <p>
                            R${beer.preco}
                        </p>

                        <p>
                            Estoque: {beer.quantidade}
                        </p>

                        <div>
                            <button className="bg-blue-500 text-white px-4 py-2 rounded">
                                Editar
                            </button>

                            <button onClick={() => excluir(beer.id)} className="bg-red-500 text-white px-4 py-2 rounded">
                                Excluir
                            </button>

                            <button>

                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}