import { accountsApi, categoriesApi, transactionsApi } from '../api';
import { formatMoney } from '../utils';
import { accountsToCardItems, categoriesToCardItems } from '../transformers';

export const loadHomeCards = async (userId) => {
	const [accounts, categories, operations] = await Promise.all([
		accountsApi.getByUser(userId),
		categoriesApi.getByUser(userId),
		transactionsApi.getByUser(userId),
	]);

	const analyticsOperations = operations.map((operation) => ({
		type: operation.type,
		amount: Number(operation.amount || 0),
		date: operation.date,
	}));

	const incomeTotal = operations
		.filter((operation) => operation.type === 'income')
		.reduce((sum, operation) => sum + Number(operation.amount || 0), 0);

	const expenseTotal = operations
		.filter((operation) => operation.type === 'expense')
		.reduce((sum, operation) => sum + Number(operation.amount || 0), 0);

	const balanceTotal = accounts.reduce(
		(sum, account) => sum + Number(account.balance || 0),
		0,
	);

	return {
		income: {
			total: formatMoney(incomeTotal),
			items: categoriesToCardItems({ categories, operations, type: 'income' }),
		},
		accounts: {
			total: formatMoney(balanceTotal),
			items: accountsToCardItems(accounts),
		},
		expense: {
			total: formatMoney(expenseTotal),
			items: categoriesToCardItems({ categories, operations, type: 'expense' }),
		},
		analyticsOperations,
	};
};
