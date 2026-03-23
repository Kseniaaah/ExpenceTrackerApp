import { useCallback, useMemo, useState } from 'react';
import { getPaginationItems } from '../pages/transactions/utils';

const clampPage = (value, lastPage) => {
	const numericValue = Number(value) || 1;
	return Math.min(Math.max(1, numericValue), lastPage);
};

export const useTransactionsPagination = (transactions, limit) => {
	const [page, setPage] = useState(1);

	const lastPage = Math.max(1, Math.ceil(transactions.length / limit));
	const currentPage = clampPage(page, lastPage);

	const paginatedTransactions = useMemo(() => {
		const startIndex = (currentPage - 1) * limit;
		return transactions.slice(startIndex, startIndex + limit);
	}, [currentPage, limit, transactions]);

	const paginationItems = useMemo(
		() => getPaginationItems(currentPage, lastPage),
		[currentPage, lastPage],
	);

	const setSafePage = useCallback(
		(nextPage) => {
			setPage(clampPage(nextPage, lastPage));
		},
		[lastPage],
	);

	return {
		page: currentPage,
		lastPage,
		paginatedTransactions,
		paginationItems,
		setPage: setSafePage,
	};
};
