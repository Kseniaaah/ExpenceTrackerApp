import { ACTION_TYPE } from './action-type';
import { deleteTransactionAndLoad } from '../bff/operations';

export const removeTransactionAsync = (userId, transactionId) => async (dispatch) => {
	const updatedTransactions = await deleteTransactionAndLoad({
		transactionId,
		userId,
	});

	dispatch({
		type: ACTION_TYPE.transactions.SUCCESS,
		payload: updatedTransactions,
	});
};
