import estilos from '../ItemDetail/itemDetail.module.css'
import { Link, NavLink } from 'react-router-dom'
import Counter from '../Counter/Counter'
import { useState } from "react"

const ItemDetail = ({ item }) => {
  const [cantidad, setCantidad] = useState (0)
  const onAdd = (arg) =>{
    //console.log(arg)
    setCantidad(arg)
  }
  return (
    <div className={estilos.detail}>
      <img src={item.img} alt={item.title}/>
      <div>
        <h2>{item.title}</h2>
        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Facilis minima, dolorem corrupti rerum ipsum eaque repellat hic perferendis mollitia earum quis, beatae ea blanditiis voluptates quos ratione quasi dolores architecto?</p>
        <h3>Precio: ${item.price}</h3>
        {
          cantidad === 0 ? (<h2>Cantidad es 0</h2>) :(<h2>Cantidad es {cantidad}</h2>)
        }
        <Counter stock={item.stock} initial={1} onAdd={onAdd}/>
        <Link to='cart'>Ir al carrito</Link>
      </div>
    </div>
  )
}

export default ItemDetail