export interface ProductRequest {

    name: string;

    description?: string;

    ageRestriction?: number;

    company: string;

    price: number;

    image?: File | null;

}