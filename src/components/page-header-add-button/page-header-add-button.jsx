import styled from 'styled-components';

const PageHeaderAddButtonContainer = ({ children, className, ...props }) => {
	return (
		<button className={className} {...props}>
			{children}
		</button>
	);
};

export const PageHeaderAddButton = styled(PageHeaderAddButtonContainer)`
	display: flex;
	justify-content: center;
	align-self: center;
	align-items: center;
	box-sizing: border-box;
	width: 200px;
	height: 40px;
	margin-top: 0;
	font-size: 14px;
	color: #fff;
	background-color: #2563eb;
	border: none;
	border-radius: 10px;

	&:hover {
		background-color: #1d4ed8;
		cursor: pointer;
	}

	&:disabled {
		color: #9ca3af;
		background-color: #e5e7eb;
	}
`;
