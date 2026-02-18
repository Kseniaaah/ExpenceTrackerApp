import { LogoIcon } from '../../../icon/logoIcon';
import styled from 'styled-components';

const AppName = styled.div`
	font-size: 18px;
	font-weight: 600;
	line-height: 48px;
	color: #111827;
`;

const LogoContainer = ({ className }) => (
	<div className={className} to="/">
		<LogoIcon />
		<AppName>Expense Tracker</AppName>
	</div>
);

export const Logo = styled(LogoContainer)`
	display: flex;
	align-items: center;
`;
