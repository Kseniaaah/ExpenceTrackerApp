import styled from 'styled-components';
import { Button } from './button';

export const DeleteButton = styled(Button)`
	color: #ef4444;
	background-color: #fff;
	border: 1px solid #ef4444;

	&:hover:not(:disabled) {
		background-color: #fef2f2;
		color: #ef4444;
	}

	&:disabled {
		color: #fca5a5;
		background-color: #fff;
		border-color: #fca5a5;
	}
`;
