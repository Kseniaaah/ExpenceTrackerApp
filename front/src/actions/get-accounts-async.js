import { ACTION_TYPE } from './action-type';
import { request } from '../utils/request';

export const fetchAccounts = (userId) => async (dispatch) => {
	dispatch({ type: ACTION_TYPE.accounts.REQUEST });

	try {
		const data = await request(`/accounts?userId=${encodeURIComponent(userId)}`);

		dispatch({ type: ACTION_TYPE.accounts.SUCCESS, payload: data });
	} catch (e) {
		dispatch({
			type: ACTION_TYPE.accounts.FAILURE,
			error: e.message || 'Ошибка загрузки счетов',
		});
	}
};
