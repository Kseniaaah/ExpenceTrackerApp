import { transactionsApi } from '../api';

export const saveTransaction = ({ transactionId, payload }) =>
	transactionId
		? transactionsApi.update(transactionId, payload)
		: transactionsApi.create(payload);
