import { accountsApi } from '../api';

export const saveAccount = ({ accountId, payload }) =>
	accountId
		? accountsApi.update(accountId, payload)
		: accountsApi.create(payload);
