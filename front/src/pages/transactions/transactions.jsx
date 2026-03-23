import { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import {
	EmptyState,
	Icon,
	Loader,
	PageHeading,
	PageHeaderAddButton,
} from '../../components';
import { fetchTransactions, removeTransactionAsync } from '../../actions';
import { PAGINATION_LIMIT } from '../../constants';
import { useTransactionsFilters } from '../../hooks';
import {
	selectTransactions,
	selectTransactionsError,
	selectTransactionsLoading,
	selectUserId,
} from '../../selectors';
import { Pagination, Transaction, TransactionsFilters } from './components';
import styled from 'styled-components';

const TransactionsContainer = ({ className }) => {
	const dispatch = useDispatch();
	const navigate = useNavigate();
	const location = useLocation();
	const userId = useSelector(selectUserId);
	const hasRestoredPageRef = useRef(false);

	const transactions = useSelector(selectTransactions);
	const loading = useSelector(selectTransactionsLoading);
	const error = useSelector(selectTransactionsError);

	const {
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
	} = useTransactionsFilters(transactions, PAGINATION_LIMIT);

	const hasAnyTransactions = transactions.length > 0;
	const restorePage = location.state?.restorePage;

	useEffect(() => {
		if (!userId) {
			return;
		}

		dispatch(fetchTransactions(userId));
	}, [dispatch, userId]);

	useEffect(() => {
		if (loading || hasRestoredPageRef.current || !restorePage) {
			return;
		}

		setPage(restorePage);
		hasRestoredPageRef.current = true;
	}, [loading, restorePage, setPage]);

	const handleDeleteTransaction = async (transactionId) => {
		if (!window.confirm('Удалить операцию?')) return;

		try {
			await dispatch(removeTransactionAsync(userId, transactionId));
		} catch (deleteError) {
			window.alert(deleteError.message || 'Не удалось удалить операцию');
		}
	};

	if (loading) return <Loader />;
	if (error) return <div>{error}</div>;

	return (
		<div className={className}>
			<div className="page-header">
				<PageHeading>История операций</PageHeading>

				<div className="btns-container">
					<TransactionsFilters
						isOpen={isFiltersOpen}
						filters={filters}
						categoryOptions={categoryOptions}
						accountOptions={accountOptions}
						onToggle={handleToggleFilterPopup}
						onClose={handleCloseFilterPopup}
						onDateChange={handleDateFilterChange}
						onToggleCategory={handleToggleCategoryFilter}
						onToggleAccount={handleToggleAccountFilter}
						onReset={handleResetFilters}
					/>

					<PageHeaderAddButton
						onClick={() =>
							navigate('/transactions/new', { state: { fromPage: page } })
						}
					>
						Добавить операцию
						<Icon id="fa-plus-square-o" size="21px" />
					</PageHeaderAddButton>
				</div>
			</div>

			<div className="transactions">
				{!hasAnyTransactions ? (
					<EmptyState
						title="Пока нет операций"
						subtitle="Нажмите +, чтобы добавить операцию"
					/>
				) : !hasFilteredTransactions ? (
					<EmptyState
						title="По выбранным фильтрам ничего не найдено"
						subtitle="Измените параметры фильтрации или сбросьте фильтры"
					>
						<button
							type="button"
							className="reset-filters-button"
							onClick={handleResetFilters}
						>
							Сбросить фильтры
						</button>
					</EmptyState>
				) : (
					paginatedTransactions.map((transaction) => (
						<Transaction
							key={transaction.id}
							{...transaction}
							onEdit={() =>
								navigate(`/transactions/${transaction.id}/edit`, {
									state: { fromPage: page },
								})
							}
							onDelete={() => handleDeleteTransaction(transaction.id)}
						/>
					))
				)}
			</div>

			{hasFilteredTransactions && (
				<Pagination
					page={page}
					lastPage={lastPage}
					items={paginationItems}
					setPage={setPage}
				/>
			)}
		</div>
	);
};

export const Transactions = styled(TransactionsContainer)`
	display: flex;
	flex-direction: column;
	padding: 0 32px;

	& .page-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	& .page-header h3 {
		margin: 0;
	}

	& .btns-container {
		display: flex;
		align-items: center;
		gap: 16px;
	}

	& .transactions {
		display: flex;
		flex-direction: column;
	}

	& .reset-filters-button {
		min-width: 170px;
		height: 38px;
		padding: 0 12px;
		font-size: 14px;
		font-weight: 500;
		color: #fff;
		background-color: #2563eb;
		border: none;
		border-radius: 8px;
		cursor: pointer;
	}

	& .reset-filters-button:hover {
		background-color: #1d4ed8;
	}

	& ${EmptyState} {
		margin-top: 15px;
	}
`;
