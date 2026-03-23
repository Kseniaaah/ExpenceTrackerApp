import { ACTION_TYPE } from '../actions';

const initialState = {
	data: [],
	isLoading: true,
	error: null,
};

export const categoriesReducer = (state = initialState, action) => {
	switch (action.type) {
		case ACTION_TYPE.categories.REQUEST:
			return { ...state, isLoading: true, error: null };

		case ACTION_TYPE.categories.SUCCESS:
			return {
				...state,
				data: action.payload,
				isLoading: false,
				error: null,
			};

		case ACTION_TYPE.categories.FAILURE:
			return { ...state, isLoading: false, error: action.error };

		default:
			return state;
	}
};
