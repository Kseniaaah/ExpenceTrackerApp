import { ItemEditingPanel } from '../../../../components';
import { ACCOUNT_TYPE_LABELS } from '../../../../constants';
import { AccountTypeIcon } from '../account-type-icon';
import styled from 'styled-components';

const AccountContainer = ({
	className,
	name = '',
	type = '',
	balance,
	onEdit = () => {},
	onDelete = () => {},
}) => {
	const numericBalance = typeof balance === 'number' ? balance : Number(balance);
	const typeLabel = ACCOUNT_TYPE_LABELS[type] ?? ACCOUNT_TYPE_LABELS.other;
	const balanceText = Number.isFinite(numericBalance)
		? `${numericBalance.toLocaleString('ru-RU')} руб.`
		: '0 руб.';

	return (
		<div className={className}>
			<div className="account-info">
				<AccountTypeIcon type={type} />

				<div className="account-details">
					<div className="account-name" title={name}>
						{name}
					</div>
					<div className="account-type">{typeLabel}</div>
				</div>
			</div>

			<div className="account-balance-block">
				<div className="account-balance">{balanceText}</div>
				<div className="account-balance-label">Баланс</div>
			</div>

			<ItemEditingPanel onEdit={onEdit} onDelete={onDelete} />
		</div>
	);
};

export const Account = styled(AccountContainer)`
	display: flex;
	align-items: flex-start;
	width: 100%;
	margin-top: 32px;
	padding: 20px 32px;
	background-color: #fff;
	border: 1px solid #e5e7eb;
	border-radius: 8px;

	& .account-info {
		display: flex;
		align-items: flex-start;
		width: 400px;
	}

	& ${AccountTypeIcon} {
		margin-top: 2px;
	}

	& .account-details {
		margin-left: 22px;
		width: 278px;
	}

	& .account-name {
		overflow: hidden;
		font-size: 16px;
		font-weight: 500;
		color: #111827;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	& .account-type {
		margin-top: 8px;
		width: fit-content;
		padding: 6px 12px;
		font-size: 12px;
		line-height: 16px;
		color: #6b7280;
		background-color: #f3f4f6;
		border-radius: 6px;
	}

	& .account-balance-block {
		margin-left: 40px;
	}

	& .account-balance {
		padding-top: 1px;
		font-size: 16px;
		font-weight: 600;
		color: #2563eb;
		white-space: nowrap;
	}

	& .account-balance-label {
		margin-top: 14px;
		font-size: 12px;
		line-height: 16px;
		color: #9ca3af;
		white-space: nowrap;
	}

	& > ${ItemEditingPanel} {
		margin-left: auto;
	}
`;
