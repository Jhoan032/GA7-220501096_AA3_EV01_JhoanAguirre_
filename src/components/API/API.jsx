import { useEffect, useState } from "react"
import Button from "../button/Button"

const API = () => {
    const [items, setItems] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    useEffect (() => {
        fetch('https://fakestoreapi.com/products')
        .then ((respuesta)=> respuesta.json()
        .then ((datos) => {
            setItems(datos)
        })
    )
        .catch ((error) => {console.log('Salio todo mal y no pudo traer la data de la API', error)})
        .finally (() => {
            setIsLoading(false)
        })
    })
    return(
        <div>
            {   
                isLoading ? <h1>cargando productos...</h1>: (
            <>
                <p>Conexxion que simula una API Externa que simula la connexion a una base de datos!</p>
                {items.map((item)=> {
                    return(
                    <div key={item.id}>
                        <img src={item.image} alt={item.tittle} width='150px'/>
                        <h2>{item.title}</h2>
                        <p>Price: {item.price}</p>
                        <p>Description: {item.description}</p>
                        <Button value={item.category} variant='secondary'/> 
                    </div>
                )
            })}
            </>)
            }
        </div>
    )
}
export default API