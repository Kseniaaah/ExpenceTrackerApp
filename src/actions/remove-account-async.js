import { ACTION_TYPE } from './action-type';
import { deleteAccountAndLoad } from '../bff/operations';

export const removeAccountAsync = (userId, accountId) => async (dispatch) => {
	const updatedAccounts = await deleteAccountAndLoad({
		accountId,
		userId,
	});

	dispatch({
		type: ACTION_TYPE.accounts.SUCCESS,
		payload: updatedAccounts,
	});
};

