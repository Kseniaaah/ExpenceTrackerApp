import { http } from './http';

export const categoriesApi = {
	getByUser(userId) {
		return http.get(`/categories?userId=${encodeURIComponent(userId)}`);
	},

	getById(id) {
		return http.get(`/categories/${encodeURIComponent(id)}`);
	},

	create(payload) {
		return http.post('/categories', payload);
	},

	update(id, payload) {
		return http.patch(`/categories/${encodeURIComponent(id)}`, payload);
	},

	remove(id) {
		return http.delete(`/categories/${encodeURIComponent(id)}`);
	},
};
