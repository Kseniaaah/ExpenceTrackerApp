import { ACCOUNT_TYPE_LABELS } from '../../constants';
import { accountsApi, categoriesApi, transactionsApi } from '../api';

export const loadTransactions = async (userId) => {
	const [accounts, categories, transactions] = await Promise.all([
		accountsApi.getByUser(userId),
		categoriesApi.getByUser(userId),
		transactionsApi.getByUser(userId),
	]);

	const accountsById = Object.fromEntries(
		accounts.map((account) => [account.id, ACCOUNT_TYPE_LABELS[account.type] ?? 'Счет']),
	);
	const categoriesById = Object.fromEntries(
		categories.map((category) => [category.id, category.name]),
	);

	return transactions.map((transaction) => ({
		id: transaction.id,
		type: transaction.type,
		amount: Number(transaction.amount ?? 0),
		date: transaction.date,
		comment: transaction.comment,
		account: accountsById[transaction.accountId],
		category: categoriesById[transaction.categoryId],
	}));
};
