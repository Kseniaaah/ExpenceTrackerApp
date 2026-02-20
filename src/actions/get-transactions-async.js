import { ACTION_TYPE } from './action-type';
import { loadTransactions } from '../bff/operations';

export const fetchTransactions = (userId) => async (dispatch) => {
	dispatch({ type: ACTION_TYPE.transactions.REQUEST });

	try {
		const data = await loadTransactions(userId);

		dispatch({ type: ACTION_TYPE.transactions.SUCCESS, payload: data });
	} catch (e) {
		dispatch({
			type: ACTION_TYPE.transactions.FAILURE,
			error: e.message || 'Ошибка загрузки операций',
		});
	}
};
