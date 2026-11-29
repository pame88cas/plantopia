// Anima una copia de la imagen del producto "volando" desde su posición
// actual hasta el ícono del carrito en el menú de arriba, y despues hace
// que el carrito "salte" (bump) para avisar que algo llegó.
export const flyToCart = (sourceImg) => {
  const cartEl = document.getElementById("cart-nav-link");
  if (!sourceImg || !cartEl) return;

  const imgRect = sourceImg.getBoundingClientRect();
  const cartRect = cartEl.getBoundingClientRect();

  // Clonamos la imagen y la ubicamos EXACTAMENTE arriba de la original,
  // pero como elemento "fixed" (fuera del flujo normal de la pagina).
  const clone = sourceImg.cloneNode(true);
  Object.assign(clone.style, {
    position: "fixed",
    left: `${imgRect.left}px`,
    top: `${imgRect.top}px`,
    width: `${imgRect.width}px`,
    height: `${imgRect.height}px`,
    margin: 0,
    opacity: "1",
    zIndex: 9999,
    pointerEvents: "none",
    borderRadius: "10px",
    objectFit: "cover",
    transition:
      "left 0.7s cubic-bezier(.3,.6,.4,1), top 0.7s cubic-bezier(.3,.6,.4,1), width 0.7s cubic-bezier(.3,.6,.4,1), height 0.7s cubic-bezier(.3,.6,.4,1), opacity 0.7s ease",
  });
  document.body.appendChild(clone);

  // Forzamos "reflow" para que el navegador registre la posicion inicial
  // antes de animar hacia la posicion final (si no, lo anima todo junto
  // y no se ve el movimiento).
  clone.getBoundingClientRect();

  requestAnimationFrame(() => {
    clone.style.left = `${cartRect.left + cartRect.width / 2 - 10}px`;
    clone.style.top = `${cartRect.top + cartRect.height / 2 - 10}px`;
    clone.style.width = "20px";
    clone.style.height = "20px";
    clone.style.opacity = "0.3";
  });

  // OJO: transitionend se dispara una vez POR CADA propiedad animada
  // (left, top, width, height, opacity). Con { once: true } reaccionamos
  // una sola vez cuando termina la primera.
  clone.addEventListener(
    "transitionend",
    () => {
      clone.remove();

      cartEl.classList.remove("bump");
      void cartEl.offsetWidth; // forzamos reflow para poder re-disparar el bump
      cartEl.classList.add("bump");
    },
    { once: true }
  );
};
