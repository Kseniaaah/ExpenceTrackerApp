import { accountsApi, categoriesApi, transactionsApi } from '../api';

export const loadTransactionEditCreateData = async ({ userId, transactionId }) => {
	const [accounts, categories, transaction] = await Promise.all([
		accountsApi.getByUser(userId),
		categoriesApi.getByUser(userId),
		transactionId ? transactionsApi.getById(transactionId) : Promise.resolve(null),
	]);

	return {
		accounts,
		categories,
		transaction,
	};
};
