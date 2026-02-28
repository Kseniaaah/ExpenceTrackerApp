import { accountsApi } from '../api';

export const deleteAccount = (accountId) => accountsApi.remove(accountId);
