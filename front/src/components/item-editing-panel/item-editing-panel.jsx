import styled from 'styled-components';
import { Icon } from '../icon/icon';

const ItemEditingPanelContainer = ({
	className,
	onEdit = () => {},
	onDelete = () => {},
	showEdit = true,
	showDelete = true,
}) => {
	return (
		<div className={className}>
			{showEdit && (
				<button
					type="button"
					className="action-btn edit-btn"
					onClick={onEdit}
					aria-label="Редактировать"
				>
					<Icon id="fa-pencil-square-o" size="24px" />
				</button>
			)}

			{showDelete && (
				<button
					type="button"
					className="action-btn"
					onClick={onDelete}
					aria-label="Удалить"
				>
					<Icon id="fa-trash-o" size="24px" />
				</button>
			)}
		</div>
	);
};

export const ItemEditingPanel = styled(ItemEditingPanelContainer)`
	display: flex;
	align-items: center;
	gap: 16px;

	& .action-btn {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 32px;
		height: 32px;
		padding: 0;
		border: none;
		border-radius: 6px;
		background-color: transparent;
		color: #6b7280;
		line-height: 1;
		cursor: pointer;
	}

	& .action-btn > ${Icon} {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 24px;
		height: 24px;
		margin: 0;
	}

	& .action-btn > ${Icon} i {
		display: block;
		line-height: 1;
	}

	& .edit-btn > ${Icon} i {
		transform: translateY(2px);
	}

	& .action-btn:hover {
		background: #f3f4f6;
		color: #374151;
	}
`;
