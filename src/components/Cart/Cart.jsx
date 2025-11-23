import React, { useContext } from 'react'
import CartContext from '../../context/CartContext'

 const Cart = () => {
    const {cart, clearCart}= useContext (CartContext)
    console.log (cart)
  return (
    <div><button onClick = {clearCart}>Clear Cart</button></div>
  )
}
export default Cart