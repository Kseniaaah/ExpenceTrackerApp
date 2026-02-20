import { accountsApi, categoriesApi, transactionsApi } from '../api';

export const loadTransactions = async (userId) => {
	const [accounts, categories, operations] = await Promise.all([
		accountsApi.getByUser(userId),
		categoriesApi.getByUser(userId),
		transactionsApi.getByUser(userId),
	]);

	const accountsById = Object.fromEntries(
		accounts.map((account) => [account.id, account.name]),
	);
	const categoriesById = Object.fromEntries(
		categories.map((category) => [category.id, category.name]),
	);

	return operations.map((operation) => ({
		id: operation.id,
		type: operation.type,
		amount: Number(operation.amount || 0),
		date: operation.date,
		comment: operation.comment || 'Комментария нет',
		account: accountsById[operation.accountId] || 'Счет',
		category: categoriesById[operation.categoryId] || 'Категория',
	}));
};
