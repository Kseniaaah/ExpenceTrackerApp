import { Children } from 'react';
import { Icon } from '../icon/icon';
import styled from 'styled-components';

const FilterBtnContainer = ({ className, ...props }) => {
	return (
		<button className={className} {...props}>
			Фильтры
			<Icon
				id="fa-plus-square-o"
				margin="0 0 0 10px"
			/>
		</button>
	);
};

export const FilterButton = styled(FilterBtnContainer)`
	display: flex;
	justify-content: center;
	align-self: center;
	align-items: center;
	height: 40px;
	font-size: 14px;
	color: #374151;
	background-color: #fff;
	border: 1px solid #d1d5db;
	border-radius: 10px;

	&: hover {
		background-color: #1d4ed8;
		cursor: pointer;
	}
`;
