import { ACTION_TYPE } from "../actions";

const initialAppState = {
	wasLogout: false,
};

export const appReducer = (state = initialAppState, action ) => {
	switch (action.type) {
		case ACTION_TYPE.auth.LOGOUT:
			return {
				...state,
				wasLogout: !state.wasLogout,
			};

		default:
			return state;

	}
};
