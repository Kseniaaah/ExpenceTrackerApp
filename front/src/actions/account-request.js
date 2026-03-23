import { request } from '../utils/request';

export const createAccountRequest = (payload) =>
	request('/accounts', 'POST', payload);

export const getAccountFormDataRequest = (accountId) =>
	request(`/account-form-data?accountId=${encodeURIComponent(accountId)}`);

export const updateAccountRequest = (accountId, payload) =>
	request(`/accounts/${encodeURIComponent(accountId)}`, 'PATCH', payload);

export const deleteAccountRequest = (accountId) =>
	request(`/accounts/${encodeURIComponent(accountId)}`, 'DELETE');
