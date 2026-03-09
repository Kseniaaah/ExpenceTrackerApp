import { categoriesApi } from '../api';

export const loadCategoryEditCreateData = async ({ categoryId }) => ({
	category: categoryId ? await categoriesApi.getById(categoryId) : null,
});
