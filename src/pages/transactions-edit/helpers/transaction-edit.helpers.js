import { parseAmountInput } from '../../../bff/transformers';

export const mapTransactionToValues = ({
	amount = '',
	date = '',
	categoryId = '',
	accountId = '',
	comment = '',
} = {}) => ({
	amount: amount == null ? '' : String(amount),
	date: date ? String(date).slice(0, 10) : '',
	categoryId: categoryId == null ? '' : String(categoryId),
	accountId: accountId == null ? '' : String(accountId),
	comment: comment ?? '',
});

export const buildEditTransactionPayload = ({
	values,
	categories,
	userId,
	currentTransaction,
}) => {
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
		type: selectedCategory?.type || currentTransaction?.type || 'expense',
		date: values.date,
	};
};
