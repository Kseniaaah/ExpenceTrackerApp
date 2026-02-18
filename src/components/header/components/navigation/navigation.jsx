import { NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ROLE } from '../../../../constants';
import { selectUserRole } from '../../../../selectors';
import styled from 'styled-components';

const StyledNavLink = styled(NavLink)`
	color: #6b7280;
	font-size: 16px;
	text-decoration: none;

	&.active {
		color: #2563eb;
		text-decoration: underline;
	}
`;

const NavContainer = ({ className }) => {
  const roleId = useSelector(selectUserRole);

	if (roleId === ROLE.GUEST) return null;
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
