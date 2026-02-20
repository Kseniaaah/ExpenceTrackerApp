import { ItemEditingPanel } from '../../../../components';
import styled from 'styled-components';

const TransactionContainer = ({
	className,
	type = 'income',
	category = 'Категория',
	date = 'Дата',
	account = 'Счет',
	amount = 15000,
	comment = 'Комментария нет',
}) => {
	const isExpense = type === 'expense';
	const prefix = isExpense ? '-' : '+';
	const formattedAmount =
		typeof amount === 'number' ? `${prefix} ${amount.toLocaleString('ru-RU')}` : amount;

	return (
		<div className={className}>
			<div className="transaction-info">
				<span className={`category ${isExpense ? 'expense' : 'income'}`}>
					{category}
				</span>

				<div className="details">
					<span className="chip">{date}</span>
					<span className="chip">{account}</span>
				</div>
			</div>

			<div className={`amount ${isExpense ? 'expense' : 'income'}`}>
				{formattedAmount}
			</div>

			<div className="comment">{comment || 'Комментария нет'}</div>

			<ItemEditingPanel />
		</div>
	);
};

export const Transaction = styled(TransactionContainer)`
	display: flex;
	align-items: flex-start;
	width: 100%;
	margin-top: 32px;
	padding: 24px 32px;
	background-color: #fff;
	border: 1px solid #e5e7eb;
	border-radius: 8px;

	& .transaction-info {
		display: flex;
		flex-direction: column;
		flex: 0 0 auto;
		gap: 14px;
	}

	& .category {
		width: fit-content;
		padding: 6px 12px;
		border-radius: 6px;
		font-size: 14px;
		font-weight: 500;
		line-height: 1;
	}

	& .category.income {
		color: #16a34a;
		background-color: #ecfdf3;
	}

	& .category.expense {
		color: #ef4444;
		background-color: #fef2f2;
	}

	& .details {
		display: flex;
		gap: 24px;
	}

	& .chip {
		min-width: 62px;
		padding: 6px 12px;
		border-radius: 6px;
		font-size: 10px;
		text-align: center;
		color: #9ca3af;
		background-color: #f3f4f6;
	}

	& .amount {
		flex: 0 0 auto;
		align-self: flex-start;
		margin-left: 70px;
		font-size: 16px;
		font-weight: 600;
	}

	& .amount.income {
		color: #16a34a;
	}

	& .amount.expense {
		color: #ef4444;
	}

	& .comment {
		display: flex;
		align-items: center;
		flex: 1 1 auto;
		margin-left: 66px;
		min-height: 34px;
		padding: 0 12px;
		border-radius: 6px;
		color: #9ca3af;
		font-size: 12px;
		background-color: #f9fafb;
	}

	& > ${ItemEditingPanel} {
		flex: 0 0 auto;
		align-self: center;
		margin-left: 82px;
	}

	@media (max-width: 960px) {
		flex-wrap: wrap;
		gap: 12px;

		& .amount,
		& .comment {
			margin-left: 0;
		}

		& .comment {
			flex: 1 0 100%;
		}

		& > ${ItemEditingPanel} {
			margin-left: auto;
		}
	}
`;
