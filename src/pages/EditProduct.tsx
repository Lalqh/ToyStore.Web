import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";

import type { Product } from "../interfaces/Product";
import type { ProductRequest } from "../interfaces/ProductRequest";

import { getProductById, updateProduct } from "../services/productService";

import Navbar from "../components/Navbar";
import ProductForm from "../components/products/ProductForm";
import Loading from "../components/Loading";

const EditProduct = () => {
  const { id } = useParams();

  const navigate = useNavigate();

  const [product, setProduct] = useState<Product>();

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProduct();
  }, []);

  const loadProduct = async () => {
    try {
      const response = await getProductById(Number(id));

      setProduct(response);
    } catch {
      await Swal.fire({
        icon: "error",
        title: "Error",
        text: "No fue posible obtener el producto.",
      });

      navigate("/");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (data: ProductRequest) => {
    try {
      await updateProduct(Number(id), data);

      await Swal.fire({
        icon: "success",
        title: "Producto actualizado",
        text: "El producto se actualizó correctamente.",
        confirmButtonText: "Aceptar",
      });

      navigate("/");
    } catch {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "No fue posible actualizar el producto.",
        confirmButtonText: "Aceptar",
      });
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />

        <div className="container">
          <Loading message="Cargando producto..." />
        </div>
      </>
    );
  }

  if (!product) {
    return (
      <>
        <Navbar />

        <div className="container mt-5">
          <div className="alert alert-danger">Producto no encontrado.</div>
        </div>
      </>
    );
  }

  const initialData: ProductRequest = {
    name: product.name,
    description: product.description,
    ageRestriction: product.ageRestriction,
    company: product.company,
    price: product.price,
    image: null,
  };

  return (
    <>
      <Navbar />

      <div className="container mt-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2>Editar Producto</h2>

          <button
            className="btn btn-outline-secondary"
            onClick={() => navigate(-1)}
          >
            ← Regresar
          </button>
        </div>

        <div className="row justify-content-center">
          <div className="col-lg-7">
            <div className="card shadow">
              <div className="card-header">
                <h4 className="mb-0">Información del Producto</h4>
              </div>

              <div className="card-body">
                <ProductForm
                  initialData={initialData}
                  onSubmit={handleUpdate}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default EditProduct;
