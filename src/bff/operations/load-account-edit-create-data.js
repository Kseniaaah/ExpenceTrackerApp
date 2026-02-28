import { accountsApi } from '../api';

export const loadAccountEditCreateData = async ({ accountId }) => ({
	account: accountId ? await accountsApi.getById(accountId) : null,
});
