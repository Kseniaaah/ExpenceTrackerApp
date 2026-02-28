import { Button, DeleteButton } from '../../../../components';
import { DEFAULT_TRANSACTION_FORM_TEXTS } from '../../../../constants';
import styled from 'styled-components';

const TransactionFormActionsContainer = ({
	className,
	showDelete = false,
	isSubmitting = false,
	isValid = true,
	onDelete,
}) => {
	return (
		<div className={className}>
			<Button type="submit" disabled={isSubmitting || !isValid}>
				{isSubmitting
					? DEFAULT_TRANSACTION_FORM_TEXTS.savingLabel
					: DEFAULT_TRANSACTION_FORM_TEXTS.submitLabel}
			</Button>

			{showDelete && (
				<DeleteButton
					type="button"
					disabled={isSubmitting}
					onClick={onDelete}
				>
					{DEFAULT_TRANSACTION_FORM_TEXTS.deleteLabel}
				</DeleteButton>
			)}
		</div>
	);
};

export const TransactionFormActions = styled(TransactionFormActionsContainer)`
	display: flex;
	align-items: center;
	justify-content: center;
	gap: 24px;
`;
