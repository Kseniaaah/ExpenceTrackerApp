import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { PageHeading, FilterButton, PageHeaderAddButton, Icon } from '../../components';
import { fetchTransactions } from '../../actions';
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

const TransactionsContainer = ({ className }) => {
	const dispatch = useDispatch();
	const userId = useSelector(selectUserId);

	const transactions = useSelector(selectTransactions);
	const loading = useSelector(selectTransactionsLoading);
	const error = useSelector(selectTransactionsError);
	const { page, lastPage, paginatedTransactions, paginationItems, setPage } =
		useTransactionsPagination(transactions, PAGINATION_LIMIT);

	useEffect(() => {
		dispatch(fetchTransactions(userId));
	}, [dispatch, userId]);

	if (loading) return <div>Загрузка...</div>;
	if (error) return <div>{error}</div>;

	return (
		<div className={className}>
			<div className="page-header">
				<PageHeading>История операций</PageHeading>

				<div className="btns-container">
					<FilterButton />

					<PageHeaderAddButton>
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
						<Transaction key={transaction.id} {...transaction} />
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
