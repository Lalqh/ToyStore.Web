import api from "./api";
import type { Product } from "../interfaces/Product";
import type { ProductRequest } from "../interfaces/ProductRequest";



export const getProducts = async (): Promise<Product[]> => {
    const response = await api.get<Product[]>("/products");
    return response.data;
};


export const getProductById = async (id: number): Promise<Product> => {
    const response = await api.get<Product>(`/products/${id}`);
    return response.data;
};


export const createProduct = async (
    product: ProductRequest
): Promise<Product> => {

    const formData = new FormData();

    formData.append("name", product.name);
    formData.append("description", product.description ?? "");
    formData.append(
        "ageRestriction",
        product.ageRestriction?.toString() ?? ""
    );
    formData.append("company", product.company);
    formData.append("price", product.price.toString());

    if (product.image) {
        formData.append("image", product.image);
    }

    const response = await api.post<Product>(
        "/products",
        formData,
        {
            headers: {
                "Content-Type": "multipart/form-data"
            }
        });

    return response.data;
};

export const updateProduct = async (
    id: number,
    product: ProductRequest
): Promise<void> => {

    const formData = new FormData();

    formData.append("name", product.name);
    formData.append("description", product.description ?? "");
    formData.append(
        "ageRestriction",
        product.ageRestriction?.toString() ?? ""
    );
    formData.append("company", product.company);
    formData.append("price", product.price.toString());

    if (product.image) {
        formData.append("image", product.image);
    }

    await api.put(
        `/products/${id}`,
        formData,
        {
            headers: {
                "Content-Type": "multipart/form-data"
            }
        });
};

export const deleteProduct = async (id: number): Promise<void> => {
    await api.delete(`/products/${id}`);
};