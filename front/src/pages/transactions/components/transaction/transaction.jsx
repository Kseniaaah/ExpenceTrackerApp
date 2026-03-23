import { ItemEditingPanel } from '../../../../components';
import { getVariantColor } from '../../../../utils';
import styled from 'styled-components';

const TransactionContainer = ({
	className,
	type = 'income',
	category,
	date,
	account,
	amount,
	comment,
	onEdit = () => {},
	onDelete = () => {},
}) => {
	const isExpense = type === 'expense';
	const variant = isExpense ? 'expense' : 'income';
	const prefix = isExpense ? '-' : '+';
	const textColor = getVariantColor(variant);
	const categoryBgColor = variant === 'income' ? '#ecfdf3' : '#fef2f2';
	const numericAmount = typeof amount === 'number' ? amount : Number(amount);
	const formattedAmount = Number.isFinite(numericAmount)
		? `${prefix} ${numericAmount.toLocaleString('ru-RU')}`
		: `${prefix} 0`;
	const categoryText = category || 'Категория';
	const dateText = date || 'Дата';
	const accountText = account || 'Счет';
	const commentText = comment || 'Комментария нет';

	return (
		<div className={className}>
			<div className="transaction-info">
				<span
					className="category"
					style={{ color: textColor, backgroundColor: categoryBgColor }}
				>
					{categoryText}
				</span>

				<div className="details">
					<span className="chip date-chip">{dateText}</span>
					<span className="chip account-chip">{accountText}</span>
				</div>
			</div>

			<div className="amount" style={{ color: textColor }}>
				{formattedAmount}
			</div>

			<div className="comment">{commentText}</div>

			<ItemEditingPanel onEdit={onEdit} onDelete={onDelete} />
		</div>
	);
};

export const Transaction = styled(TransactionContainer)`
	display: flex;
	align-items: center;
	gap: 24px;
	width: 100%;
	margin-top: 32px;
	padding: 24px 32px;
	background-color: #fff;
	border: 1px solid #e5e7eb;
	border-radius: 8px;

	& .transaction-info {
		display: flex;
		flex-direction: column;
		flex: 0 0 320px;
		gap: 14px;
	}

	& .category {
		width: fit-content;
		max-width: 100%;
		padding: 6px 12px;
		font-size: 14px;
		font-weight: 500;
		line-height: 1;
	}

	& .details {
		display: flex;
		gap: 12px;
	}

	& .date-chip {
		flex: 0 0 96px;
	}

	& .account-chip {
		flex: 0 0 160px;
	}

	& .chip {
		min-width: 0;
		padding: 6px 12px;
		font-size: 10px;
		text-align: center;
		color: #9ca3af;
		background-color: #f3f4f6;
	}

	& .amount {
		flex: 0 0 140px;
		margin: 0;
		font-size: 16px;
		font-weight: 600;
		text-align: left;
		font-variant-numeric: tabular-nums;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	& .comment {
		display: flex;
		align-items: center;
		flex: 1 1 auto;
		margin: 0 8px;
		min-height: 34px;
		padding: 0 12px;
		color: #9ca3af;
		font-size: 12px;
		background-color: #f9fafb;
	}

	& > ${ItemEditingPanel} {
		flex: 0 0 auto;
		margin-left: 0;
	}

	& .category,
	& .chip {
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	& .category,
	& .chip,
	& .comment {
		border-radius: 6px;
	}

	& .amount,
	& .comment,
	& > ${ItemEditingPanel} {
		align-self: flex-start;
	}

	@media (max-width: 960px) {
		flex-wrap: wrap;
		gap: 12px;

		& .transaction-info {
			flex: 1 0 100%;
		}

		& .comment {
			flex: 1 0 100%;
		}

		& > ${ItemEditingPanel} {
			margin-left: auto;
		}
	}
`;
