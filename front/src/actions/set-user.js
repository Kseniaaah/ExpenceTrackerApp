import { ACTION_TYPE } from './action-type';

export const setUser = (user) => ({
	type: ACTION_TYPE.auth.SET_USER,
	payload: user,
});
