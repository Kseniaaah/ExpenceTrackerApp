import { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import {
	Button,
	PageHeading,
	PageHeaderAddButton,
	Icon,
} from '../../components';
import { fetchTransactions, removeTransactionAsync } from '../../actions';
import { PAGINATION_LIMIT } from '../../constants';
import { useTransactionsPagination } from '../../hooks';
import {
	selectUserId,
	selectTransactions,
	selectTransactionsLoading,
	selectTransactionsError,
} from '../../selectors';
import { Transaction, Pagination } from './components';
import styled from 'styled-components';

const TransactionsFilterButton = styled(Button)`
	width: auto;
	height: 40px;
	margin-top: 0;
	padding: 0 16px;
	font-size: 14px;
	color: #374151;
	background-color: #fff;
	border: 1px solid #d1d5db;

	&:hover {
		color: #fff;
		background-color: #1d4ed8;
	}
`;

const TransactionsContainer = ({ className }) => {
	const dispatch = useDispatch();
	const navigate = useNavigate();
	const location = useLocation();
	const userId = useSelector(selectUserId);
	const hasRestoredPageRef = useRef(false);

	const transactions = useSelector(selectTransactions);
	const loading = useSelector(selectTransactionsLoading);
	const error = useSelector(selectTransactionsError);
	
	const { page, lastPage, paginatedTransactions, paginationItems, setPage } =
		useTransactionsPagination(transactions, PAGINATION_LIMIT);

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

	if (loading) return <div>Загрузка...</div>;
	if (error) return <div>{error}</div>;

	return (
		<div className={className}>
			<div className="page-header">
				<PageHeading>История операций</PageHeading>

				<div className="btns-container">
					<TransactionsFilterButton>
						Фильтры
						<Icon id="fa-list-ul" size="18px" margin="0 0 0 8px" />
					</TransactionsFilterButton>

					<PageHeaderAddButton
						onClick={() =>
							navigate('/transactions/new', { state: { fromPage: page } })
						}
					>
						Добавить операцию
						<Icon id="fa-plus-square-o" size="21px" margin="0 0 0 8px" />
					</PageHeaderAddButton>
				</div>
			</div>

			<div className="transactions">
				{transactions.length === 0 ? (
					<div className="empty-state">
						<div className="empty-title">Пока нет операций</div>
						<div className="empty-subtitle">
							Нажмите +, чтобы добавить операцию
						</div>
					</div>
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

			<Pagination
				page={page}
				lastPage={lastPage}
				items={paginationItems}
				setPage={setPage}
			/>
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

	& .empty-state {
		margin-top: 32px;
		padding: 24px 32px;
		background-color: #fff;
		border: 1px solid #e5e7eb;
		border-radius: 8px;
	}

	& .empty-title {
		font-size: 14px;
		font-weight: 500;
		color: #374151;
	}

	& .empty-subtitle {
		margin-top: 4px;
		font-size: 12px;
		font-weight: 400;
		color: #9ca3af;
	}
`;
