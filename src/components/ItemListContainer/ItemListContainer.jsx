import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ItemList } from "../ItemList/ItemList";
import { Hero } from "../Hero/Hero";
import { getProducts } from "../../services/productsService";

export const ItemListContainer = () => {
  const { category } = useParams();
  const [products, setProducts] = useState([]);
  const [errors, setErrors] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    //Usamos la funcion del productsService.js
    getProducts()
      .then((data) => setProducts(data))
      .catch((error) => setErrors(error.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Cargando...</p>;
  if (errors) return <p>{errors}</p>;

  return (
    <section>
      {/* El hero solo se muestra en el catalogo general, no al filtrar por categoria */}
      {!category && <Hero />}

      <div className="section-title" id="catalogo-grid">
        <h1>{category ? `Categoría: ${category}` : "Nuestras plantas"}</h1>
        <p>
          Pasá el mouse para ver cómo cuidarlas, o hacé clic en la "i" para
          más detalle.
        </p>
      </div>

      <ItemList products={products} />
    </section>
  );
};
