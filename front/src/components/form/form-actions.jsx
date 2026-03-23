import styled from 'styled-components';
import { Button, DeleteButton } from '../button';

const FormActionsContainer = ({
	className,
	showDelete = false,
	isSubmitting = false,
	isValid = true,
	disableWhenInvalid = true,
	onDelete,
	submitLabel = 'Сохранить',
	savingLabel = 'Сохранение...',
	deleteLabel = 'Удалить',
}) => {
	return (
		<div className={className}>
			<Button
				type="submit"
				disabled={isSubmitting || (disableWhenInvalid && !isValid)}
			>
				{isSubmitting ? savingLabel : submitLabel}
			</Button>

			{showDelete && (
				<DeleteButton
					type="button"
					disabled={isSubmitting}
					onClick={onDelete}
				>
					{deleteLabel}
				</DeleteButton>
			)}
		</div>
	);
};

export const FormActions = styled(FormActionsContainer)`
	display: flex;
	align-items: center;
	justify-content: center;
	gap: 24px;
`;
