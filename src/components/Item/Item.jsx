import Button from "../button/Button";
import estilos from "../Item/item.module.css";

const Item = ({ title, img, stock, price }) => {
  console.log(title, img, stock, price);
  return (
      <div className={estilos.general}>
        <div className={estilos.containerCard}>
          <div className={estilos.card}>
              <img className={estilos.img} src={img} alt={title} />
            <div className={estilos.info}>
              <h2>{title}</h2>
              <h4>Precio: $ {price}</h4>
              <h5>Stock: {stock}</h5>
              <Button value="Detalles" className="secondary"></Button>
            </div>
          </div>
        </div>
      </div>
  );
};

export default Item;
