import { PageHeading, FilterButton, Button } from '../../components';
import { Icon } from '../../components';
import styled from 'styled-components';

const PageSubheader = styled.div`
	display: flex;
	justify-content: space-between;
`;

const BtnContainer = styled.div`
	display: flex;
	gap: 16px;
`;

const TransactionsContainer = ({ className }) => {
	const incomeItems = [
		{ id: 1, name: 'Зарплата', amount: '+ 60 000 ₽' },
		{ id: 2, name: 'Фриланс', amount: '+ 25 000 ₽' },
		{ id: 3, name: 'Переводы', amount: '+ 26 000 ₽' },
	];

	const accountsItems = [
		{ id: 1, name: 'Дебетовая карта', amount: '58 900 ₽' },
		{ id: 2, name: 'Наличные', amount: '12 000 ₽' },
		{ id: 3, name: 'Вклад', amount: '190 000 ₽' },
	];

	const expenseItems = [
		{ id: 1, name: 'Продукты', amount: '- 12 500 ₽' },
		{ id: 2, name: 'Рестораны', amount: '- 7 200 ₽' },
		{ id: 3, name: 'Аптеки', amount: '- 6 000 ₽' },
	];

	return (
		<div className={className}>
			<PageSubheader>
				<PageHeading>История операций</PageHeading>

				<BtnContainer>
					<FilterButton />
					<Button>
						Добавить операцию
						<Icon id="fa-plus-square-o" margin="0 0 0 8px" />
					</Button>
				</BtnContainer>
			</PageSubheader>
		</div>
	);
};

export const Transactions = styled(TransactionsContainer)`
	display: flex;
	flex-direction: column;
	padding: 0 32px;
`;
