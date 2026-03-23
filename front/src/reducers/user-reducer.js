import { ACTION_TYPE } from '../actions';

const initialUserState = {
	id: null,
	login: null,
	email: null,
	session: null,
};

export const userReducer = (state = initialUserState, action) => {
	switch (action.type) {
		case ACTION_TYPE.auth.SET_USER:
			return {
				...state,
				...action.payload,
			};
		case ACTION_TYPE.auth.LOGOUT:
			return initialUserState;
		default:
			return state;
	}
};
