import Item from "../Item/Item" 
const ItemList = ({productList})=>{
    return(
        <div>
            {
            productList.map(item => 
            <Item 
                key={item.id}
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