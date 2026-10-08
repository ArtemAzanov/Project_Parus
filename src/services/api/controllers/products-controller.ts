import { ResponseProductsDto } from "@/types/products/products.type";
import { api } from "..";
import { Pageable } from "@/types/common/pageable.type";


export const productsController = {
    getProducts: (data: Pageable) => {
        return api.get<ResponseProductsDto>('/api/v1/public/products/', data);
    }
}