import { useCart } from "../../context/CartContext";
import { useAnimatedNumber } from "../../hooks/useAnimatedNumber";

export const CartSummary = () => {
  const { getCartTotal, checkout } = useCart();

  const total = getCartTotal();
  const animatedTotal = useAnimatedNumber(total);

  return (
    <>
      <p>TOTAL A PAGAR:👉 ${Math.round(animatedTotal).toLocaleString("es-AR")} </p>
      <button className="btn bg-success primary" onClick={checkout}>
        FINALIZAR COMPRA
      </button>
    </>
  );
};
