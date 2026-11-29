import { useNavigate } from "react-router-dom";
import { Item } from "../Item/Item";
import { useCart } from "../../context/CartContext";
import { flyToCart } from "../../utils/flyToCart";
import "./ItemDetail.css";

export const ItemDetail = ({ item }) => {
  const { addItem, cart } = useCart();
  const navigate = useNavigate();

  const handleAddToCart = (e) => {
    const alreadyInCart = cart.some((element) => element.id === item.id);

    // Si ya estaba en el carrito, no tiene sentido animar el vuelo
    // (addItem va a mostrar el alert de "ya existe" y no hacer nada más).
    if (!alreadyInCart) {
      // Buscamos la imagen del producto dentro de esta misma card
      // para clonarla y animarla hacia el carrito.
      const wrapper = e.currentTarget.closest(".detail-wrapper");
      const img = wrapper?.querySelector("img");
      flyToCart(img);
    }

    addItem(item);
  };

  return (
    <div className="detail-wrapper">
      <button
        type="button"
        className="detail-back"
        onClick={() => navigate(-1)}
      >
        ← Volver al catálogo
      </button>
      <Item {...item}>
        <button className="btn bg-primary primary" onClick={handleAddToCart}>
          Agregar al carrito
        </button>
      </Item>
    </div>
  );
};
