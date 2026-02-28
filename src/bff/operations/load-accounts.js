import { accountsApi } from '../api';

export const loadAccounts = async (userId) => {
	const accounts = await accountsApi.getByUser(userId);

	return accounts.map((account) => ({
		id: account.id,
		name: account.name,
		type: account.type ?? 'other',
		balance: Number(account.balance ?? 0),
	}));
};
