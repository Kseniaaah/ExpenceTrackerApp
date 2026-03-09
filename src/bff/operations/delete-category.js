import { categoriesApi, transactionsApi } from '../api';

export const deleteCategory = async ({ categoryId, userId }) => {
	const operations = await transactionsApi.getByUser(userId);
	const hasLinkedOperations = operations.some(
		(operation) => String(operation.categoryId) === String(categoryId),
	);

	if (hasLinkedOperations) {
		throw new Error('Нельзя удалить категорию, которая используется в операциях');
	}

	return categoriesApi.remove(categoryId);
};
