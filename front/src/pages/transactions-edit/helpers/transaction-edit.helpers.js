import { parseAmountInput } from "../../../utils";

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
	const accountId = values.accountId == null ? '' : String(values.accountId);
	const categoryId = values.categoryId == null ? '' : String(values.categoryId);
	const selectedCategory = categories.find(
		(category) => String(category.id) === categoryId,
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
