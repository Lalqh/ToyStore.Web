import type { Product } from "../../interfaces/Product";
import ProductCard from "./ProductCard";


interface ProductListProps {
    products: Product[];
    onDelete: (id: number) => void;
}

const ProductList = ({
    products,
    onDelete
}: ProductListProps) => {

    if (products.length === 0) {
        return (
            <div className="alert alert-info text-center">
                No hay productos registrados.
            </div>
        );
    }

    return (
        <div className="row">

            {products.map(product => (

                <ProductCard
                    key={product.id}
                    product={product}
                    onDelete={onDelete}
                />

            ))}

        </div>
    );
};

export default ProductList;