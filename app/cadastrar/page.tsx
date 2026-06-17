'use client'

import axios from "axios";
import { useRouter } from "next/navigation";
import { useState } from "react"

export default function Cadastrar(){

    const [nome,setNome] = useState('');
    const [preco,setPreco] = useState('');
    const [quantidade,setQuantidade] = useState('');
    const [imagem,setImagem] = useState('');

    const router = useRouter();

    async function salvar() {

        try{
            await axios.post('http://localhost:8080/beers',{
                nome,
                preco: Number(preco),
                quantidade:Number(quantidade),
                imagem
            })
            alert('Cerveja cadastrada com sucesso!')
            router.push("/beers")
        } catch (error) {

            console.log(error)
            alert('Erro ao cadastrar!')
            
        }
    }

    return(

        <div className="max-w-md mx-auto mt-10">

            <h1 className="text-3xl font-bold mb-6">Nova Cerveja</h1>

            <div className="flex flex-col gap-4">

                <input 
                type="text" 
                placeholder="Nome"
                value={nome}
                onChange={(e)=> setNome(e.target.value)}
                className="border p-3 rounded"
                />

                <input 
                type="number" 
                placeholder="Preço"
                value={preco}
                onChange={(e)=> setPreco(e.target.value)}
                className="border p-3 rounded"
                />

                <input 
                type="number" 
                placeholder="Quantidade"
                value={quantidade}
                onChange={(e)=> setQuantidade(e.target.value)}
                className="border p-3 rounded"
                />

                <input 
                type="text" 
                placeholder="Imagem"
                value={imagem}
                onChange={(e)=> setImagem(e.target.value)}
                className="border p-3 rounded"
                />

                <button 
                onClick={salvar}
                className="bg-green-600 text-white p-3 rounded">
                    Salvar
                </button>

            </div>

        </div>
    )

}