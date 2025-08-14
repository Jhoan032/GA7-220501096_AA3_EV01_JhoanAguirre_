import estilos from './header.module.css'

function Header (){
    //Al interior de la funcion es que comienzo a escribir mi codigo
    //primera parte puedo escribir 
    return(
        <div className={estilos.header}>
            <ul>
                <li>
                    <a href="Productos">Productos</a>
                </li>
                <li>
                    <a href="/Categoria">Nosotros</a>
                </li>
                <li>
                    <a href="/Contacto">contacto</a>
                </li>
                <li>
                    <a href="/carrito">Carrito</a>
                </li>
            </ul>
        </div>
    )
}
export default Header