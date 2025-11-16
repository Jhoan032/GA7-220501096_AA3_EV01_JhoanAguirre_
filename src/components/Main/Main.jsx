import ItemListContainer from "../ItemListContainer/ItemListContainer"
import ItemDetailContainer from '../ItemDetailContainer/ItemDetailContainer'
// import ItemList from "../ItemList/ItemList"
import {Routes, Route} from 'react-router-dom'
import CartWidget from "../CartWidget/CartWidget"

// import API from "../API/API"
function Main (){
    //Al interior de la funcion es que comienzo a escribir mi codigo
    //primera parte puedo escribir 
    return(
        <div>
            <Routes>
                <Route 
                path="/"
                element = {<ItemListContainer saludo ='Bienvenido'/>}
                />
                <Route 
                path="/category/:categoryName"
                element = {<ItemListContainer/>}
                />
                <Route 
                path="/detail/:idProd"
                element = {<ItemDetailContainer/>}
                />
                <Route 
                path="/cart"
                element = {<CartWidget/>}
                />
            </Routes>
        </div>
    )
}
export default Main