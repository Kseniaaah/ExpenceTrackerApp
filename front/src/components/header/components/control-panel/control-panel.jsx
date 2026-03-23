import { useDispatch, useSelector } from 'react-redux';
import { NavLink } from 'react-router-dom';
import { Icon } from '../../../icon/icon';
import styled from 'styled-components';
import {
	selectIsAuthenticated,
	selectUserLogin,
	selectUserSession,
} from '../../../../selectors';
import { logout } from '../../../../actions';

const StyledIcon = styled.div`
	display: inline-flex;
	align-items: center;
	color: #6b7280;
	cursor: pointer;
	line-height: 1;

	&:hover {
		color: #4b5563;
	}
`;

const UserNameLink = styled(NavLink)`
	display: inline-flex;
	align-items: center;
	gap: 8px;
	font-size: 18px;
	margin-right: 50px;
	font-weight: bold;
	color: inherit;
	text-decoration: none;
	line-height: 1;

	& > ${Icon} {
		margin: 0;
	}

	&:hover {
		color: #4b5563;
	}

	&.active {
		color: #2563eb;
		text-decoration: none;
	}

	&.active:hover {
		color: #2563eb;
	}
`;

const ControlPanelContainer = ({ className }) => {
	const dispatch = useDispatch();
	const isAuthenticated = useSelector(selectIsAuthenticated);
	const login = useSelector(selectUserLogin);
	const session = useSelector(selectUserSession);

	if (!isAuthenticated) return null;

	return (
		<div className={className}>
			<UserNameLink
				to="/settings"
				title={'Настройки пользователя'}
			>
				<Icon id="fa-user-circle-o" size="20px" />
				<span>{login}</span>
			</UserNameLink>
			<StyledIcon title={'Выход'}>
				<Icon
					id="fa-sign-out"
					size="26px"
					margin="0"
					onClick={() => dispatch(logout(session))}
				/>
			</StyledIcon>
		</div>
	);
};

export const ControlPanel = styled(ControlPanelContainer)`
	display: flex;
	justify-content: flex-end;
	align-items: center;
	gap: 10px;
`;

