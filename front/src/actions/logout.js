import { ACTION_TYPE } from './action-type';
import { request } from '../utils/request';

export const logout = () => {
	request('/auth/logout', 'POST').catch(() => {
		// no-op: local auth state is cleared below
	});

	return {
		type: ACTION_TYPE.auth.LOGOUT,
	};
};
