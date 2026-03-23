import { NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectIsAuthenticated } from '../../../../selectors';
import styled from 'styled-components';

const StyledNavLink = styled(NavLink)`
	color: #6b7280;
	font-size: 16px;
	text-decoration: none;
	transition: color 0.15s ease;

	&:hover {
		color: #9ca3af;
	}

	&.active {
		color: #2563eb;
		text-decoration: none;
	}

	&.active:hover {
		color: #2563eb;
	}
`;

const NavContainer = ({ className }) => {
	const isAuthenticated = useSelector(selectIsAuthenticated);

	if (!isAuthenticated) return null;
	return (
		<div className={className}>
			<StyledNavLink to="/home">Главная</StyledNavLink>
			<StyledNavLink to="/transactions">История</StyledNavLink>
			<StyledNavLink to="/accounts">Счета</StyledNavLink>
			<StyledNavLink to="/categories">Категории</StyledNavLink>
		</div>
	);
};

export const Navigation = styled(NavContainer)`
	display: flex;
	gap: 24px;
	font-weight: medium;
`;
