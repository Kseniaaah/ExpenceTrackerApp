import { useEffect, useMemo, useRef, useState } from 'react';
import { useTransactionsPagination } from './use-transactions-pagination';

const createInitialFilters = () => ({
	dateFrom: '',
	dateTo: '',
	categoryIds: [],
	accountIds: [],
});

const getFilterOptions = (
	transactions,
	idField,
	labelField,
	fallbackLabel,
) => {
	const optionsMap = new Map();

	transactions.forEach((transaction) => {
		const rawId = transaction[idField];
		if (rawId == null) {
			return;
		}

		const id = String(rawId);
		const label = transaction[labelField] || fallbackLabel;

		if (!optionsMap.has(id)) {
			optionsMap.set(id, label);
		}
	});

	return Array.from(optionsMap.entries())
		.map(([id, label]) => ({ id, label }))
		.sort((first, second) => first.label.localeCompare(second.label, 'ru'));
};

const toggleIdInList = (values, id) => {
	const normalizedId = String(id);

	return values.includes(normalizedId)
		? values.filter((value) => value !== normalizedId)
		: [...values, normalizedId];
};

export const useTransactionsFilters = (transactions, paginationLimit) => {
	const [isFiltersOpen, setIsFiltersOpen] = useState(false);
	const [filters, setFilters] = useState(createInitialFilters);

	const categoryOptions = useMemo(
		() => getFilterOptions(transactions, 'categoryId', 'category', 'Категория'),
		[transactions],
	);
	const accountOptions = useMemo(
		() => getFilterOptions(transactions, 'accountId', 'account', 'Счет'),
		[transactions],
	);

	const selectedCategoryIds = useMemo(
		() => new Set(filters.categoryIds),
		[filters.categoryIds],
	);
	const selectedAccountIds = useMemo(
		() => new Set(filters.accountIds),
		[filters.accountIds],
	);

	const filteredTransactions = useMemo(() => {
		return transactions.filter((transaction) => {
			const transactionDate =
				typeof transaction.date === 'string' ? transaction.date : '';

			if (filters.dateFrom && transactionDate < filters.dateFrom) {
				return false;
			}

			if (filters.dateTo && transactionDate > filters.dateTo) {
				return false;
			}

			if (selectedCategoryIds.size > 0) {
				const categoryId =
					transaction.categoryId == null ? '' : String(transaction.categoryId);
				if (!selectedCategoryIds.has(categoryId)) {
					return false;
				}
			}

			if (selectedAccountIds.size > 0) {
				const accountId =
					transaction.accountId == null ? '' : String(transaction.accountId);
				if (!selectedAccountIds.has(accountId)) {
					return false;
				}
			}

			return true;
		});
	}, [transactions, filters.dateFrom, filters.dateTo, selectedCategoryIds, selectedAccountIds]);

	const hasFilteredTransactions = filteredTransactions.length > 0;

	const { page, lastPage, paginatedTransactions, paginationItems, setPage } =
		useTransactionsPagination(filteredTransactions, paginationLimit);

	const hasMountedRef = useRef(false);

	useEffect(() => {
		if (!hasMountedRef.current) {
			hasMountedRef.current = true;
			return;
		}

		setPage(1);
	}, [filters.dateFrom, filters.dateTo, filters.categoryIds, filters.accountIds, setPage]);

	const handleToggleFilterPopup = () => {
		setIsFiltersOpen((isOpen) => !isOpen);
	};

	const handleCloseFilterPopup = () => {
		setIsFiltersOpen(false);
	};

	const handleDateFilterChange = (fieldName, value) => {
		setFilters((currentFilters) => ({
			...currentFilters,
			[fieldName]: value,
		}));
	};

	const handleToggleIdFilter = (fieldName, id) => {
		setFilters((currentFilters) => ({
			...currentFilters,
			[fieldName]: toggleIdInList(currentFilters[fieldName], id),
		}));
	};

	const handleToggleCategoryFilter = (id) => {
		handleToggleIdFilter('categoryIds', id);
	};

	const handleToggleAccountFilter = (id) => {
		handleToggleIdFilter('accountIds', id);
	};

	const handleResetFilters = () => {
		setFilters(createInitialFilters());
	};

	return {
		page,
		lastPage,
		paginatedTransactions,
		paginationItems,
		setPage,
		isFiltersOpen,
		filters,
		categoryOptions,
		accountOptions,
		hasFilteredTransactions,
		handleToggleFilterPopup,
		handleCloseFilterPopup,
		handleDateFilterChange,
		handleToggleCategoryFilter,
		handleToggleAccountFilter,
		handleResetFilters,
	};
};
