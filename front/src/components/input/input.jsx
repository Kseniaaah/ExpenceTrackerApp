import styled from 'styled-components';

export const Input = styled.input`
	width: ${({ width = '100%' }) => width};
	height: 48px;
	background-color: #fff;
	border: 1px solid #d1d5db;
	border-radius: 10px;
	padding: 8px 12px;
	font-size: 16px;
	outline: none;
	transition: border-color 0.2s ease;

	&:focus {
		border-color: #2563EB;
	}

	&[aria-invalid='true'],
	&[aria-invalid='true']:focus {
		border-color: #DC2626;
	}
`;
