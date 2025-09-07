import ItemListContainer from "../ItemListContainer/ItemListContainer"
import API from "../API/API"
function Main (){
    //Al interior de la funcion es que comienzo a escribir mi codigo
    //primera parte puedo escribir 
    return(
        <div>
            <p>
                Bievenidos! esta es mi primera app con JavaScript, node.js y React  como framework de desarrollo
            </p> 
            <ItemListContainer saludo ='Bienvenido'/>
            <API/>
        </div>
    )
}
export default Main