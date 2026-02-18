import { http } from './http';

export const categoriesApi = {
	getByUser(userId) {
		return http.get(`/categories?userId=${encodeURIComponent(userId)}`);
	},
};
