import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { PageHeading, PageHeaderAddButton, Icon } from '../../components';
import { fetchAccounts, removeAccountAsync } from '../../actions';
import {
	selectUserId,
	selectAccounts,
	selectAccountsLoading,
	selectAccountsError,
} from '../../selectors';
import { Account } from './components';
import styled from 'styled-components';

const AccountsContainer = ({ className }) => {
	const dispatch = useDispatch();
	const navigate = useNavigate();
	const userId = useSelector(selectUserId);

	const accounts = useSelector(selectAccounts);
	const loading = useSelector(selectAccountsLoading);
	const error = useSelector(selectAccountsError);

	useEffect(() => {
		if (!userId) {
			return;
		}

		dispatch(fetchAccounts(userId));
	}, [dispatch, userId]);

	const handleDeleteAccount = async (accountId) => {
		if (!window.confirm('Удалить счет?')) return;

		try {
			await dispatch(removeAccountAsync(userId, accountId));
		} catch (deleteError) {
			window.alert(deleteError.message || 'Не удалось удалить счет');
		}
	};

	if (loading) return <div>Загрузка...</div>;
	if (error) return <div>{error}</div>;

	return (
		<div className={className}>
			<div className="page-header">
				<PageHeading>Счета</PageHeading>

				<div className="btns-container">
					<PageHeaderAddButton onClick={() => navigate('/accounts/new')}>
						Добавить счет
						<Icon id="fa-plus-square-o" size="21px" margin="0 0 0 8px" />
					</PageHeaderAddButton>
				</div>
			</div>

			<div className="accounts">
				{accounts.length === 0 ? (
					<div className="empty-state">
						<div className="empty-title">Пока нет счетов</div>
						<div className="empty-subtitle">
							Нажмите +, чтобы добавить счет
						</div>
					</div>
				) : (
					accounts.map((account) => (
						<Account
							key={account.id}
							{...account}
							onEdit={() => navigate(`/accounts/${account.id}/edit`)}
							onDelete={() => handleDeleteAccount(account.id)}
						/>
					))
				)}
			</div>
		</div>
	);
};

export const Accounts = styled(AccountsContainer)`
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

	& .accounts {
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
