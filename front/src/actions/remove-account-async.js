import { ACTION_TYPE } from './action-type';
import { request } from '../utils/request';

export const removeAccountAsync = (userId, accountId) => async (dispatch) => {
	await request(`/accounts/${encodeURIComponent(accountId)}`, 'DELETE', { userId });
	const updatedAccounts = await request(
		`/accounts?userId=${encodeURIComponent(userId)}`,
	);

	dispatch({
		type: ACTION_TYPE.accounts.SUCCESS,
		payload: updatedAccounts,
	});
};
