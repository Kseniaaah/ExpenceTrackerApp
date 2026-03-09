export const selectCategories = (state) => state.categories.data ?? [];

export const selectCategoriesLoading = (state) => state.categories.isLoading;
export const selectCategoriesError = (state) => state.categories.error;
