import { transactionsApi } from '../api';
import { loadTransactions } from './load-transactions';

export const deleteTransactionAndLoad = async ({ transactionId, userId }) => {
	await transactionsApi.remove(transactionId);
	return loadTransactions(userId);
};
