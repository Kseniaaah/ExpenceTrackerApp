import { formatMoney } from '../utils';

export const accountsToCardItems = (accounts, limit = 3) =>
	accounts.slice(0, limit).map((account) => ({
		id: account.id,
		name: account.name,
		amount: formatMoney(account.balance),
	}));
