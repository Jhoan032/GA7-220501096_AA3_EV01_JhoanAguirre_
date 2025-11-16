import CartWidget from '../CartWidget/CartWidget'
import estilos from './navbar.module.css'
import logo from '../../img/logoipsum-395.png'
import Button from '../button/Button'
import { Link, NavLink } from 'react-router-dom'


function Navbar (props){
    //Al interior de la funcion es que comienzo a escribir mi codigo
    //primera parte puedo escribir 
   
         if (props.isfooter) { return(
            <nav className={estilos.nav}>
            <Link to='/'>
                <img src={logo} alt=""/>
            </Link>
            
            <ul>
                <NavLink className="info_ti" to='/category/remeras'>Remeras</NavLink>
                <NavLink className="info_ti" to='/category/camisas'>Camisas</NavLink>
                <NavLink className="info_ti" to='/category/gorras'>Gorras</NavLink>
                <NavLink className="info_ti" to='/category/contacto'>Contacto</NavLink>
                {/* <li>
                    <a href="/remeras">Remeras</a>
                </li>
                <li>
                    <a href="/gorras">Gorras</a>
                </li>
                <li>
                    <a href="/camisas">camisas</a>
                </li>
                <li>
                    <a href="/Contacto">contacto</a>
                </li> */}
            </ul>
            <Button value='Log In'/>
            <Link to='/cart'>          
             <CartWidget/>
            </Link>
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