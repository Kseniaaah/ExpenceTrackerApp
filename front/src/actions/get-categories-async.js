import { ACTION_TYPE } from './action-type';
import { request } from '../utils/request';

export const fetchCategories = (userId) => async (dispatch) => {
	dispatch({ type: ACTION_TYPE.categories.REQUEST });

	try {
		const data = await request(
			`/categories?userId=${encodeURIComponent(userId)}`,
		);

		dispatch({ type: ACTION_TYPE.categories.SUCCESS, payload: data });
	} catch (e) {
		dispatch({
			type: ACTION_TYPE.categories.FAILURE,
			error: e.message || 'Ошибка загрузки категорий',
		});
	}
};
