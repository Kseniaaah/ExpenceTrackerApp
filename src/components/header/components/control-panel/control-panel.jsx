import { useDispatch, useSelector } from 'react-redux';
import { Icon } from '../../../../components';
import styled from 'styled-components';
import { ROLE } from '../../../../constants';
import {
	selectUserRole,
	selectUserLogin,
	selectUserSession,
} from '../../../../selectors';
import { logout } from '../../../../actions';

const RightAligned = styled.div`
	display: flex;
	justify-content: flex-end;
	align-items: center;
`;

const StyledIcon = styled.div`
	&:hover {
		cursor: pointer;
	}
`;

const UserName = styled.div`
	font-size: 18px;
	font-weight: bold;
`;

const ControlPanelContainer = ({ className }) => {
	const dispatch = useDispatch();
	const roleId = useSelector(selectUserRole);
	const login = useSelector(selectUserLogin);
	const session = useSelector(selectUserSession);

	if (roleId === ROLE.GUEST) return null;

	return (
		<div className={className}>
			<RightAligned>
				<UserName>{login}</UserName>
				<StyledIcon>
					<Icon
						id="fa-sign-out"
						margin="0 0 0 10px"
						onClick={() => dispatch(logout(session))}
					/>
				</StyledIcon>
			</RightAligned>
		</div>
	);
};

export const ControlPanel = styled(ControlPanelContainer)``;
