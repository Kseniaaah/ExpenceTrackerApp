import { Button } from '../button/button';
import { Icon } from '../icon/icon';
import styled from 'styled-components';

export const PageHeaderAddButton = styled(Button)`
	width: 200px;
	height: 40px;
	margin-top: 0;
	font-size: 14px;
	line-height: 1;
	gap: 8px;

	& > ${Icon} {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 21px;
		height: 21px;
		margin: 0;
		line-height: 1;
		flex-shrink: 0;
	}

	& > ${Icon} i {
		display: block;
		line-height: 1;
	}
`;
