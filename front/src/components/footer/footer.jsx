import styled from 'styled-components';

const FooterContainer = ({ className }) => {

	return (
		<div className={className}>
			<div>
				© 2026 Expense Tracker
			</div>
		</div>
	);
};

export const Footer = styled(FooterContainer)`
	display: flex;
	justify-content: center;
	align-items: center;
	width: 100%;
	height: 56px;
	margin-top: 64px;
	padding: 0 32px;
	font-weight: normal;
	font-size: 12px;
	color: #9CA3AF;
	background-color: rgb(255, 255, 255);
	border-top: 1px solid #E5E7EB;
`;
