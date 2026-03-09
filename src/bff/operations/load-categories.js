import { categoriesApi } from '../api';

export const loadCategories = async (userId) => {
	const categories = await categoriesApi.getByUser(userId);

	return categories.map((category) => ({
		id: category.id,
		name: category.name ?? '',
		type: category.type ?? 'expense',
	}));
};
