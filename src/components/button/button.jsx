import { Children } from 'react';
import styled from 'styled-components';

const ButtonContainer = ({ children, className, ...props }) => {
	return (
		<button className={className} {...props}>
			{children}
		</button>
	);
};

export const Button = styled(ButtonContainer)`
	display: flex;
	justify-content: center;
	align-self: center;
	align-items: center;
	width: 200px;
	height: 48px;
	margin-top: 24px;
	font-size: 16px;
	color: #fff;
	background-color: #2563eb;
	border: none;
	border-radius: 10px;

	&: hover {
		background-color: #1d4ed8;
		cursor: pointer;
	}

	&: disabled {
		color: #9ca3af;
		background-color: #E5E7EB;
	}
`;
