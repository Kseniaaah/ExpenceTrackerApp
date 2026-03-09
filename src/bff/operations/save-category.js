import { categoriesApi, transactionsApi } from '../api';

const ensureCategoryTypeCanBeChanged = async ({ categoryId, payload }) => {
	const currentCategory = await categoriesApi.getById(categoryId);
	const nextType = payload.type;

	if (!currentCategory || !nextType || currentCategory.type === nextType) {
		return;
	}

	const operations = await transactionsApi.getByUser(
		currentCategory.userId ?? payload.userId,
	);
	const hasLinkedOperations = operations.some(
		(operation) => String(operation.categoryId) === String(categoryId),
	);

	if (hasLinkedOperations) {
		throw new Error(
			'Нельзя изменить тип категории, которая уже используется в операциях',
		);
	}
};

export const saveCategory = async ({ categoryId, payload }) => {
	if (categoryId) {
		await ensureCategoryTypeCanBeChanged({ categoryId, payload });
		return categoriesApi.update(categoryId, payload);
	}

	return categoriesApi.create(payload);
};
