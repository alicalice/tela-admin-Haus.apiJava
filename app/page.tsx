import Link from "next/link";

export default function Home(){
  return(

    <main>
     <div>
      <h1>Painel Adminstrador</h1>

      <div >
        <Link href="/beers">Cervejas Cadastradas</Link>
      </div>
      <div>
        <Link href="/cadastrar">Cadastrar Cervejas</Link>
      </div>
      <div>
        <Link href="/pedidos">Pedidos</Link>
      </div>

     </div>
    </main>

    /*
    <div>
      <p>Navegue :3</p>
      <p>É bom fazer uma tela de login aqui que redirecione automaticamente pra verdadeira tela inicial ou criar uma tela separada e essa ser a inicial0</p>
      <p>acho que não faria muito sentido, mas da pra tentar</p>
    </div>*/
  )
}