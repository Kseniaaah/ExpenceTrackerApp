import { Icon } from '../icon/icon';
import styled from 'styled-components';

const FilterBtnContainer = ({ className, ...props }) => {
	return (
		<button className={className} {...props}>
			Фильтры
			<Icon
				id="fa-list-ul"
				size="18px"
				margin="0 0 0 8px"
			/>
		</button>
	);
};

export const FilterButton = styled(FilterBtnContainer)`
	display: flex;
	justify-content: center;
	align-self: center;
	align-items: center;
	box-sizing: border-box;
	height: 40px;
	padding: 0 16px;
	font-size: 14px;
	color: #374151;
	background-color: #fff;
	border: 1px solid #d1d5db;
	border-radius: 10px;

	&:hover {
		color: #fff;
		background-color: #1d4ed8;
		cursor: pointer;
	}
`;
