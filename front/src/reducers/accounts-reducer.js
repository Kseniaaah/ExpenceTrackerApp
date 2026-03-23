import { ACTION_TYPE } from '../actions';

const initialState = {
	data: [],
	isLoading: true,
	error: null,
};

export const accountsReducer = (state = initialState, action) => {
	switch (action.type) {
		case ACTION_TYPE.accounts.REQUEST:
			return { ...state, isLoading: true, error: null };

		case ACTION_TYPE.accounts.SUCCESS:
			return {
				...state,
				data: action.payload,
				isLoading: false,
				error: null,
			};

		case ACTION_TYPE.accounts.FAILURE:
			return { ...state, isLoading: false, error: action.error };

		default:
			return state;
	}
};

