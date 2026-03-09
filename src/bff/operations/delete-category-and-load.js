import { deleteCategory } from './delete-category';
import { loadCategories } from './load-categories';

export const deleteCategoryAndLoad = async ({ categoryId, userId }) => {
	await deleteCategory({ categoryId, userId });

	return loadCategories(userId);
};
