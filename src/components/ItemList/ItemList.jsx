import Item from "../Item/Item" 
import style from "..//ItemList/itemList.module.css"

const ItemList = ({items})=>{
    return(
        <div className={style.Container}>
            {
            items.map(item => 
            <Item 
                key={item.id}
                id={item.id}
                img={item.img}
                title={item.title}
                price={item.price}
                stock={item.stock}
                category={item.category}
            />)
            }
        </div>
    )
    
}
export default ItemList