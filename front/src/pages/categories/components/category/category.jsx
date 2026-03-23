import { ItemEditingPanel } from '../../../../components';
import styled from 'styled-components';

const CategoryContainer = ({
	className,
	name = '',
	onEdit = () => {},
	onDelete = () => {},
}) => {
	return (
		<div className={className}>
			<div className="category-title" title={name}>
				{name}
			</div>

			<ItemEditingPanel onEdit={onEdit} onDelete={onDelete} />
		</div>
	);
};

export const Category = styled(CategoryContainer)`
	display: flex;
	align-items: center;
	width: 100%;
	margin-top: 15px;
	padding: 12px 32px;
	background-color: #fff;
	border: 1px solid #e5e7eb;
	border-radius: 12px;

	& .category-title {
		display: flex;
		align-items: center;
		max-width: 400px;
		padding: 0;
		color: #111827;
		font-weight: 600;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	& > ${ItemEditingPanel} {
		margin-left: auto;
	}
`;
