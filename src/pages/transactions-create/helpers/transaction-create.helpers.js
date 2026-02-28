import { parseAmountInput } from '../../../bff/transformers';

export const buildCreateTransactionPayload = ({ values, categories, userId }) => {
	const accountId = Number(values.accountId);
	const categoryId = Number(values.categoryId);
	const selectedCategory = categories.find(
		(category) => Number(category.id) === categoryId,
	);

	return {
		userId,
		accountId,
		categoryId,
		amount: parseAmountInput(values.amount),
		comment: (values.comment || '').trim(),
		type: selectedCategory?.type || 'expense',
		date: new Date().toISOString().slice(0, 10),
	};
};
