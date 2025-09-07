// funcion callback
import {products} from '../../mock/products'
import { useState, useEffect } from 'react';
import ItemList from '../ItemList/ItemList';

const ItemListContainer = ({saludo}) => {
     return(
        <div>
            <h2>{saludo}</h2>
            
            <ItemList/>
        </div>
     )
    
}











    // const promesaDeTexto= 'Salio todo bien'
    
    // const task = new Promise((res, rej)=>{
    //     res(promesaDeTexto)
    // })
    // .then((response)=>{
    //     console.log('then:', response)
    // })
    // .catch((error)=> {console.log('catch',error)})
    
    // const getproducts = new Promise((res, rej)=>{
    //     setTimeout(()=>{res(products)},3000)
        
    // })
    // .then ((data) =>{console.log('then: ', data)} )   
    // .catch ((error) =>{console.log('catch: ', error)})
    // .finally (()=>{console.log('finally')})
    // return
    // const [items, setItems] = useState([])

    // useEffect (() => {
    //     const getProducts = new Promise((res,rej) =>{
    //        setTimeout(()=>{
    //         res(products)
    //     }, 3000)
        
    // })
    // getProducts
    // .then ((data) =>{console.log("then: ", data)})   
    // .catch ((error) =>{console.log('catch: ', error)})
    // .finally (()=>{console.log('finally')})
    //  } ,[])






// {items.map((item) => {
//               return(
//                 <div key={item.id}>
//                      <p>{item.title}</p>
//                      <p>{item.price}</p>
//                  </div>)
//             })}



//hock --> ganchos... esto me permite trabajar los estados 

//useEffect
//useState
//promises --> promesas

export default ItemListContainer
