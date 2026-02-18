import { http } from './http';

export const operationsApi = {
	getByUser(userId) {
		return http.get(`/operations?userId=${encodeURIComponent(userId)}`);
	},
};
