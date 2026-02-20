import { http } from './http';

export const transactionsApi = {
	getByUser(userId) {
		return http.get(`/operations?userId=${encodeURIComponent(userId)}`);
	},
};
