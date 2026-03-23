import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { SummaryCard, AnalyticsCard } from './components';
import { fetchHomeCards } from '../../actions';
import { Loader } from '../../components';
import {
	selectUserId,
	selectIncomeCard,
	selectAccountsCard,
	selectExpenseCard,
	selectHomeCardsLoading,
	selectHomeCardsError,
} from '../../selectors';
import styled from 'styled-components';

const HomeContainer = ({ className }) => {
	const dispatch = useDispatch();

	const userId = useSelector(selectUserId);

	const income = useSelector(selectIncomeCard);
	const accounts = useSelector(selectAccountsCard);
	const expense = useSelector(selectExpenseCard);

	const loading = useSelector(selectHomeCardsLoading);
	const error = useSelector(selectHomeCardsError);

	useEffect(() => {
		dispatch(fetchHomeCards(userId));
	}, [dispatch, userId]);

	if (loading) return <Loader />;
	if (error) return <div>{error}</div>;

	return (
		<div className={className}>
			<div className="summary-container">
				<SummaryCard
					title="Доходы"
					total={income.total}
					subtitle="За текущий месяц"
					variant="income"
					items={income.items}
				/>

				<SummaryCard
					title="Счета"
					total={accounts.total}
					subtitle="Общий баланс"
					variant="accounts"
					items={accounts.items}
				/>

				<SummaryCard
					title="Расходы"
					total={expense.total}
					subtitle="За текущий месяц"
					variant="expense"
					items={expense.items}
				/>
			</div>

			<AnalyticsCard />
		</div>
	);
};

export const Home = styled(HomeContainer)`
	display: flex;
	flex-direction: column;
	padding: 0 32px;

	& .summary-container {
		display: flex;
		gap: 30px;
	}
`;
