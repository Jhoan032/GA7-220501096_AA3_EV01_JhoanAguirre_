import CartWidget from './CartWidget'
import estilos from './navbar.module.css'
import logo from '../../img/logoipsum-395.png'

function Navbar (props){
    //Al interior de la funcion es que comienzo a escribir mi codigo
    //primera parte puedo escribir 
   
         if (props.isfooter) { return(
            <nav className={estilos.nav}>
            <img src={logo} alt=""/>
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
                    <a href="/info">Otra Informacion</a>
                </li>
            </ul>
            <CartWidget/>
        </nav> )
        } else {
            return(
            <nav className={estilos.footer}>
            <img src={logo} alt=""/>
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
                    <a href="/info">Otra Informacion</a>
                </li>
            </ul>
            </nav>)
        }
}
export default Navbar