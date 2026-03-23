import { request } from '../utils/request';

export const createTransactionRequest = (payload) =>
	request('/transactions', 'POST', payload);

export const getTransactionFormDataRequest = (transactionId = null) =>
	transactionId
		? request(
				`/transaction-form-data?transactionId=${encodeURIComponent(transactionId)}`,
			)
		: request('/transaction-form-data');

export const updateTransactionRequest = (transactionId, payload) =>
	request(`/transactions/${encodeURIComponent(transactionId)}`, 'PATCH', payload);

export const deleteTransactionRequest = (transactionId) =>
	request(`/transactions/${encodeURIComponent(transactionId)}`, 'DELETE');
