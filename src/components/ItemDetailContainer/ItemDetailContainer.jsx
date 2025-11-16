import { useEffect, useState } from "react"
import { useParams } from "react-router"
import {products} from "../../mock/products"
import ItemDetail from "../ItemDetail/ItemDetail"

const ItemDetailContainer = () => {
    const [item, setItem] = useState ({})
    const {idProd} = useParams ()

    useEffect(() =>{
        const getProduct = () =>
            new Promise ((resolve, reject) => {
                const prod = products.find (
                    prod => prod.id === Number(idProd)
                )
                resolve(prod)
            })

        getProduct()
        .then((data) => {setItem(data)})
        .catch((error) => {console.log(error)})  
        }, [idProd])
  return (
    <div>
        <ItemDetail item={item}/>
    </div>
  )
}

export default ItemDetailContainer