import estilos from '../ItemDetail/itemDetail.module.css'
import { Link } from 'react-router-dom'
import Counter from '../Counter/Counter'
import { useContext, useState } from "react"
import { CartContext } from '../../context/CartContext'

const ItemDetail = ({ item }) => {
  const [cantidad, setCantidad] = useState (0)
  const {addToCart} = useContext(CartContext)
  const onAdd = (cantidadItem) =>{
    //console.log(arg)
    setCantidad(cantidadItem)
    addToCart(item, cantidad)
  }
  return (
    <div className={estilos.detail}>
      <img src={item.img} alt={item.title}/>
      <div>
        <h2>{item.title}</h2>
        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Facilis minima, dolorem corrupti rerum ipsum eaque repellat hic perferendis mollitia earum quis, beatae ea blanditiis voluptates quos ratione quasi dolores architecto?</p>
        <h3>Precio: ${item.price}</h3>
        {
          cantidad === 0 ? (<Counter stock={item.stock} initial= {1} onAdd={onAdd}/>) :(<h2>Cantidad es {cantidad}</h2>)
        }
        
        <Link to='cart'>Ir al carrito</Link>
      </div>
    </div>
  )
}

export default ItemDetail