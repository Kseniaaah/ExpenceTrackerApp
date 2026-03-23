export const selectTransactions = (state) => state.transactions.data ?? [];

export const selectTransactionsLoading = (state) => state.transactions.isLoading;
export const selectTransactionsError = (state) => state.transactions.error;
