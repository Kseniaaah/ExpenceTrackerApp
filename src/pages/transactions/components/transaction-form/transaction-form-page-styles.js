import { css } from 'styled-components';

export const transactionFormPageStyles = css`
	display: flex;
	flex-direction: column;
	align-items: center;
	width: 100%;
	padding: 0 32px;

	& .state-message {
		margin-top: 32px;
		padding: 24px 32px;
		border-radius: 8px;
		border: 1px solid #e5e7eb;
		background-color: #fff;
		color: #374151;
		font-size: 14px;
	}

	& .state-message.error {
		color: #b91c1c;
		border-color: #fecaca;
		background-color: #fef2f2;
	}

	& .submit-error {
		width: 100%;
		max-width: 460px;
		margin-bottom: 12px;
		padding: 10px 12px;
		border-radius: 8px;
		border: 1px solid #fecaca;
		background-color: #fef2f2;
		color: #b91c1c;
		font-size: 13px;
	}
`;

