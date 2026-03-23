export const selectHomeCards = (state) => state.homeCards.data;

const emptyCard = {
	total: '0',
	items: [],
};

export const selectIncomeCard = (state) => state.homeCards.data?.income ?? emptyCard;
export const selectAccountsCard = (state) =>
	state.homeCards.data?.accounts ?? emptyCard;
export const selectExpenseCard = (state) => state.homeCards.data?.expense ?? emptyCard;
export const selectHomeAnalyticsOperations = (state) =>
	state.homeCards.data?.analyticsOperations ?? [];

export const selectHomeCardsLoading = (state) => state.homeCards.isLoading;
export const selectHomeCardsError = (state) => state.homeCards.error;
