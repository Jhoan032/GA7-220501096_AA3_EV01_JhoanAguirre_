// funcion callback
import { products } from "../../mock/products";
import { useState, useEffect, use } from "react";
import ItemList from "../ItemList/ItemList";
import { useParams } from "react-router";

const ItemListContainer = ({ saludo }) => {
  const [items, setItems] = useState([]);

  // const parametroURL = useParams()
  // console.log('parametroURL: ', parametroURL.categoryName)
    const {categoryName} = useParams();
   
        useEffect(() => {
        const getProducts = () => 
            new Promise((resolve, reject) => {
                const prodFiltrados = products.filter(
                    (prod) => prod.category === categoryName
                )

                resolve(categoryName ? prodFiltrados : products);
            
             }, 300)
             getProducts()
            .then((data) => {setItems(data)})
            .catch((error) => {console.error("Error", error)
            })

    }, [categoryName])

   return(
    <div>
      <h2>{saludo}</h2>
      {<ItemList items={items} />}
    </div>
  );
}

 // const {categoryName} = useParams();
   
    //     useEffect(() => {
    //         if (categoryName) {
    //     const getProducts = () => 
    //         new Promise((resolve, reject) => {
    //             const prodFiltrados = products.filter(
    //                 (prod) => prod.category === categoryName
    //             )

    //             resolve(prodFiltrados);
            
    //          })
    //          getProducts()
    //         .then((data) => {setItems(data)})
    //         .catch((error) => {console.error("Error", error)
    //         })
    //         }else{
    //             const getProducts = () =>
    //                 new Promise((res, rej) => {
    //                     res(products)
    //                 })
    //             getProducts()
    //             .then((data) => {setItems(data)})
    //             .catch((error) => {console.error("Error", error)});
    //          }
            
            
    // }, [categoryName])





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

export default ItemListContainer;
