import { ACTION_TYPE } from './action-type';
import { loadAccounts } from '../bff/operations';

export const fetchAccounts = (userId) => async (dispatch) => {
	dispatch({ type: ACTION_TYPE.accounts.REQUEST });

	try {
		const data = await loadAccounts(userId);

		dispatch({ type: ACTION_TYPE.accounts.SUCCESS, payload: data });
	} catch (e) {
		dispatch({
			type: ACTION_TYPE.accounts.FAILURE,
			error: e.message || 'Ошибка загрузки счетов',
		});
	}
};
