import { http } from './http';

export const accountsApi = {
	getByUser(userId) {
		return http.get(`/accounts?userId=${encodeURIComponent(userId)}`);
	},
};
