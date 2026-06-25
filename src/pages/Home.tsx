import { useEffect, useState } from "react";
import Swal from "sweetalert2";

import { deleteProduct, getProducts } from "../services/productService";
import type { Product } from "../interfaces/Product";

import Navbar from "../components/Navbar";
import ProductList from "../components/products/ProductList";
import Loading from "../components/Loading";

const Home = () => {
  const [products, setProducts] = useState<Product[]>([]);

  const [loading, setLoading] = useState(true);

  const loadProducts = async () => {
    try {
      const data = await getProducts();

      setProducts(data);
    } catch {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "No fue posible obtener los productos.",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleDelete = async (id: number) => {
    const result = await Swal.fire({
      title: "¿Eliminar producto?",
      text: "Esta acción no se puede deshacer.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Eliminar",
      cancelButtonText: "Cancelar",
      confirmButtonColor: "#dc3545",
      cancelButtonColor: "#6c757d",
    });

    if (!result.isConfirmed) return;

    try {
      await deleteProduct(id);

      setProducts((previous) =>
        previous.filter((product) => product.id !== id),
      );

      Swal.fire({
        icon: "success",
        title: "Producto eliminado",
        text: "El producto se eliminó correctamente.",
        timer: 1500,
        showConfirmButton: false,
      });
    } catch {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "No fue posible eliminar el producto.",
      });
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />

        <div className="container">
          <Loading message="Cargando productos..." />
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="container mt-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2>Inventario de Productos</h2>
        </div>

        <ProductList products={products} onDelete={handleDelete} />
      </div>
    </>
  );
};

export default Home;
