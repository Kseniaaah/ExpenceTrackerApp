import { ACTION_TYPE } from './action-type';
import { deleteCategoryAndLoad } from '../bff/operations';

export const removeCategoryAsync = (userId, categoryId) => async (dispatch) => {
	const updatedCategories = await deleteCategoryAndLoad({
		categoryId,
		userId,
	});

	dispatch({
		type: ACTION_TYPE.categories.SUCCESS,
		payload: updatedCategories,
	});
};
