import { ACTION_TYPE } from './action-type';
import { loadHomeCards } from '../bff/operations';

export const fetchHomeCards = (userId) => async (dispatch) => {
	dispatch({ type: ACTION_TYPE.homeCards.REQUEST });

	try {
		const data = await loadHomeCards(userId);

		dispatch({ type: ACTION_TYPE.homeCards.SUCCESS, payload: data });
	} catch (e) {
		dispatch({
			type: ACTION_TYPE.homeCards.FAILURE,
			error: e.message || 'Ошибка загрузки карточек',
		});
	}
};
