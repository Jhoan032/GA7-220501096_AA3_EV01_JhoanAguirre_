import { useState } from "react"

const Counter = ({stock, initial, onAdd}) => {
  const [count, setCount] = useState (initial)
  const sumar = () =>{
    count < stock && setCount(count + 1)
  }
  const restar = () =>{
    setCount(count - 1)
  }
  return (
    <div>
      <p>Cantidad: {count} </p> 
      <button onClick={sumar}>+</button>
      <button onClick={restar}>-</button>
      <button onClick={() => onAdd (count)}>agregar al carrito</button>
    </div>
  )
}

export default Counter