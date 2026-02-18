import { forwardRef } from 'react';
import styled from 'styled-components';


const InputContainer = forwardRef(({ className, width, ...props }, ref) => {
	return (
		<input className={className} {...props} ref={ref} />
	);
});

export const Input = styled(InputContainer)`
	width: ${({ width = '100%' }) => width};
	height: 48px;
	background-color: white;
	border: 1px solid #d1d5db;
	border-radius: 10px;
	padding: 8px 12px;
	font-size: 16px;
	outline: none;

	&:focus {
		border-color: #2563EB;
	}
`;
