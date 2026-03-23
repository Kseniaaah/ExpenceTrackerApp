import { Icon } from '../../../../components';
import { ACCOUNT_TYPE_META } from '../../../../constants';
import styled from 'styled-components';

const AccountTypeIconContainer = ({ className, type = 'other' }) => {
	const meta = ACCOUNT_TYPE_META[type] ?? ACCOUNT_TYPE_META.other;

	return (
		<div className={className}>
			<Icon id={meta.iconId} size={meta.iconSize} margin="0" />
		</div>
	);
};

export const AccountTypeIcon = styled(AccountTypeIconContainer)`
	display: flex;
	align-items: center;
	justify-content: center;
	width: 55px;
	height: 55px;
	border-radius: 50%;
	background-color: #f3f4f6;
	color: #6b7280;
`;
