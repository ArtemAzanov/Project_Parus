// src/services/api/controllers/categories-controller.ts

import { CategoryDto } from "@/types/categories/categories.type";
import { api } from "..";

export const categoriesController = {
    createCategory: (data: CategoryDto) => {
        return api.post('/api/v1/categories', data);
    }
}