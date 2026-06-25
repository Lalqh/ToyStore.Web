import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

import type { ProductRequest } from "../interfaces/ProductRequest";
import { createProduct } from "../services/productService";

import Navbar from "../components/Navbar";
import ProductForm from "../components/products/ProductForm";

const CreateProduct = () => {
    const navigate = useNavigate();

    const handleCreate = async (product: ProductRequest) => {
        try {

            await createProduct(product);

            await Swal.fire({
                icon: "success",
                title: "Producto creado",
                text: "El producto se creó correctamente.",
                confirmButtonText: "Aceptar"
            });

            navigate("/");

        } catch {

            Swal.fire({
                icon: "error",
                title: "Error",
                text: "No fue posible crear el producto.",
                confirmButtonText: "Aceptar"
            });

        }
    };

    return (
        <>
            <Navbar />

            <div className="container mt-4">

                <div className="d-flex justify-content-between align-items-center mb-4">

                    <h2>Nuevo Producto</h2>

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

                                <h4 className="mb-0">
                                    Información del Producto
                                </h4>

                            </div>

                            <div className="card-body">

                                <ProductForm
                                    onSubmit={handleCreate}
                                />

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </>
    );
};

export default CreateProduct;