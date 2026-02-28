import { accountsApi } from '../api';
import { loadAccounts } from './load-accounts';

export const deleteAccountAndLoad = async ({ accountId, userId }) => {
	await accountsApi.remove(accountId);
	return loadAccounts(userId);
};

