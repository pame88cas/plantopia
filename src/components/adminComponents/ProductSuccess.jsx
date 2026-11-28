import { Link, useParams } from "react-router-dom";
import "./ProductSuccess.css";

export const ProductSuccess = () => {
  const { id } = useParams();

  return (
    <section className="success-page">
      <div className="success-icon">✅</div>

      <h2>Producto cargado con éxito</h2>
      <p>ID de producto: {id}</p>
      <p>Podés cargar otro haciendo click en el botón.</p>

      <div className="success-actions">
        <Link className="btn bg-success" to="/admin/products/new">
          Cargar otro producto
        </Link>
        <Link className="btn btn-secondary" to="/admin">
          Volver al panel
        </Link>
      </div>
    </section>
  );
};
