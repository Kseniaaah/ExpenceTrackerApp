import { ACTION_TYPE } from './action-type';
import { request } from '../utils/request';

export const removeCategoryAsync = (userId, categoryId) => async (dispatch) => {
	await request(`/categories/${encodeURIComponent(categoryId)}`, 'DELETE', { userId });
	const updatedCategories = await request(
		`/categories?userId=${encodeURIComponent(userId)}`,
	);

	dispatch({
		type: ACTION_TYPE.categories.SUCCESS,
		payload: updatedCategories,
	});
};
