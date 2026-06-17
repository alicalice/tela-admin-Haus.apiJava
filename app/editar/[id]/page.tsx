import { useParams, useRouter } from "next/navigation";
import { useState } from "react";

export default function EditarCerveja() {
    const {id} = useParams();

    const router = useRouter();

    const [nome,setNome] = useState('');
    const [preco,setPreco] = useState('');
    const [quantidade,setQuantidade] = useState('');
    const [imagem,setImagem] = useState('');

    async function carregarCervejas() {
        try{

        } catch (error) {
            console.log(error);
        }
    }

    async function atualizar() {
        
    }
}