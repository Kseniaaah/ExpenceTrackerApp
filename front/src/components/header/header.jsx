import { ControlPanel, Logo, Navigation } from './components';
import styled from 'styled-components';

const HeaderContainer = ({ className }) => (
	<header className={className}>
		<Logo />
		<Navigation />
		<ControlPanel />
	</header>
);

export const Header = styled(HeaderContainer)`
	display: flex;
	align-items: center;
	position: fixed;
	top: 0;
	left: 0;
	width: 100%;
	height: 64px;
	padding: 0 32px;
	background-color: #fff;
	border-bottom: 1px solid #e5e7eb;
	z-index: 10;

	& > ${Logo} {
		margin-right: 56px;
		flex-shrink: 0;
	}

	& > ${Navigation} {
		display: flex;
		gap: 32px;
	}

	& > ${ControlPanel} {
		margin-left: auto;
		flex-shrink: 0;
	}
`;


