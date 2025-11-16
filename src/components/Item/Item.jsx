import Button from "../button/Button";
import estilos from "../Item/item.module.css";
import { Link, NavLink } from 'react-router-dom'

const Item = ({id, title, img, stock, price }) => {
  return (
        <div className={estilos.containerCard}>
          <div className={estilos.card}>
              <img className={estilos.img} src={img} alt={title} />
            <div className={estilos.info}>
              <h2>{title}</h2>
              <h4>Precio: $ {price}</h4>
              <h5>Stock: {stock}</h5>
              <Link to ={`/detail/${id}`}>
                <Button value="Detalles" variant="secondary"></Button>
              </Link>
              
            </div>
          </div>
        </div>
  );
};

export default Item;
