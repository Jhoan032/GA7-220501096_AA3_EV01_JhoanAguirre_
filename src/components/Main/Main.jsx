import ItemListContainer from "../ItemListContainer/ItemListContainer"
import ItemDetailContainer from '../ItemDetailContainer/ItemDetailContainer'
import ItemList from "../ItemList/ItemList"
import {Routes, Route} from 'react-router-dom'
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
                element = {<ItemList/>}
                />
                <Route 
                path="/detail/:idProd"
                element = {<ItemDetailContainer/>}
                />
            </Routes>
        </div>
    )
}
export default Main