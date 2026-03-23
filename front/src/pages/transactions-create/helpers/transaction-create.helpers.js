import { parseAmountInput } from "../../../utils";

export const buildCreateTransactionPayload = ({ values, categories, userId }) => {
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
		type: selectedCategory?.type || 'expense',
		date: values.date,
	};
};
