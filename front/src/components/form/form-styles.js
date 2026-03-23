import { css } from 'styled-components';

export const stateMessageStyles = css`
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
`;

export const submitErrorStyles = css`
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

export const submitFeedbackStyles = css`
	& .submit-feedback {
		margin-top: 12px;
		font-size: 12px;
	}

	& .submit-feedback.error {
		color: #b91c1c;
	}

	& .submit-feedback.success {
		color: #15803d;
	}
`;

export const formPageStyles = css`
	display: flex;
	flex-direction: column;
	align-items: center;
	width: 100%;
	padding: 0 32px;
	${stateMessageStyles}
	${submitErrorStyles}
`;

export const getBaseFormStyles = (LabelComponent) => css`
	display: flex;
	justify-content: center;
	width: 100%;

	& > form {
		width: 560px;
		padding: 24px;
		background-color: #fff;
		border-radius: 12px;
		box-shadow: 0 6px 18px rgba(17, 24, 39, 0.08);
	}

	& h2 {
		margin: 0;
		text-align: center;
		color: #111827;
		font-size: 20px;
		font-weight: 600;
	}

	& .subtitle {
		margin-top: 12px;
		text-align: center;
		color: #6b7280;
		font-size: 12px;
	}

	& ${LabelComponent} {
		margin-top: 16px;
		margin-bottom: 6px;
	}

	& .field-select {
		padding: 0 12px;
		font-size: 16px;
		color: #111827;
	}
`;
