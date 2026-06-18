import Link from "next/link";


export default function Navbar(){
    return(
    <nav className="navbar">
        <Link href="/">Home</Link>
        <Link href="/cadastrar">Cadastrar</Link>
        <Link href="/beers">Lista</Link>
        <Link href="/pedidos">Pedidos</Link>
    </nav>
    )
}