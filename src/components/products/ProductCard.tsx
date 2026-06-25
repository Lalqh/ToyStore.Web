import { useState } from "react";
import { Link } from "react-router-dom";

import { API_URL_IMAGE } from "../../services/api";
import type { Product } from "../../interfaces/Product";

interface ProductCardProps {
  product: Product;
  onDelete: (id: number) => void;
}

const NO_IMAGE = "https://placehold.co/600x400?text=No+Image";

const ProductCard = ({ product, onDelete }: ProductCardProps) => {
  const [imageSrc, setImageSrc] = useState(
    product.imagePath ? `${API_URL_IMAGE}${product.imagePath}` : NO_IMAGE,
  );

  return (
    <div className="col-md-4 col-lg-3 mb-4">
      <div className="card h-100 shadow-sm">
        <img
          src={imageSrc}
          alt={product.name}
          className="card-img-top"
          style={{
            height: "220px",
            objectFit: "cover",
          }}
          onError={(e) => {
            // Evita un ciclo infinito si incluso la imagen por defecto falla
            e.currentTarget.onerror = null;
            setImageSrc(NO_IMAGE);
          }}
        />

        <div className="card-body d-flex flex-column">
          <h5 className="card-title">{product.name}</h5>

          <p className="card-text text-muted">{product.description}</p>

          <ul className="list-group list-group-flush mb-3">
            <li className="list-group-item">
              <strong>Empresa:</strong> {product.company}
            </li>

            <li className="list-group-item">
              <strong>Edad:</strong> {product.ageRestriction ?? "N/A"}
            </li>

            <li className="list-group-item">
              <strong>Precio:</strong> ${product.price.toFixed(2)}
            </li>
          </ul>

          <div className="mt-auto d-flex justify-content-between">
            <Link to={`/edit/${product.id}`} className="btn btn-warning">
              Editar
            </Link>

            <button
              className="btn btn-danger"
              onClick={() => onDelete(product.id)}
            >
              Eliminar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
