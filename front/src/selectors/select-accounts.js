export const selectAccounts = (state) => state.accounts.data ?? [];

export const selectAccountsLoading = (state) => state.accounts.isLoading;
export const selectAccountsError = (state) => state.accounts.error;
