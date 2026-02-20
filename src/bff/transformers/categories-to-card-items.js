import { formatMoney } from '../utils/money';

export const categoriesToCardItems = ({ categories, operations, type, limit = 3 }) => {
	const lastCategories = categories.filter((category) => category.type === type);

	const items = lastCategories
		.map((category) => {
			const total = operations
				.filter(
					(operation) =>
						operation.type === type && operation.categoryId === category.id,
				)
				.reduce((sum, operation) => sum + Number(operation.amount || 0), 0);

			return {
				id: category.id,
				name: category.name,
				total,
				amount: formatMoney(total),
			};
		})
		.filter((item) => item.total > 0)
		.map(({ id, name, amount }) => ({ id, name, amount }));

	return items.slice(0, limit);
};
