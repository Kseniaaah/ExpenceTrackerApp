import { ACTION_TYPE } from './action-type';
import { ACCOUNT_TYPE_LABELS } from '../constants';
import { request } from '../utils/request';

const mapTransactions = ({ transactions, accounts, categories }) => {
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
		accountId: transaction.accountId,
		categoryId: transaction.categoryId,
		account: accountsById[transaction.accountId],
		category: categoriesById[transaction.categoryId],
	}));
};

export const fetchTransactions = (userId) => async (dispatch) => {
	dispatch({ type: ACTION_TYPE.transactions.REQUEST });

	try {
		const [accounts, categories, transactions] = await Promise.all([
			request(`/accounts?userId=${encodeURIComponent(userId)}`),
			request(`/categories?userId=${encodeURIComponent(userId)}`),
			request(`/transactions?userId=${encodeURIComponent(userId)}`),
		]);

		const data = mapTransactions({ transactions, accounts, categories });

		dispatch({ type: ACTION_TYPE.transactions.SUCCESS, payload: data });
	} catch (e) {
		dispatch({
			type: ACTION_TYPE.transactions.FAILURE,
			error: e.message || 'Ошибка загрузки операций',
		});
	}
};
