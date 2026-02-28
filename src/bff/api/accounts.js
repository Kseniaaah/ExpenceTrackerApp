import { http } from './http';

export const accountsApi = {
	getByUser(userId) {
		return http.get(`/accounts?userId=${encodeURIComponent(userId)}`);
	},

	getById(id) {
		return http.get(`/accounts/${encodeURIComponent(id)}`);
	},

	create(payload) {
		return http.post('/accounts', payload);
	},

	update(id, payload) {
		return http.patch(`/accounts/${encodeURIComponent(id)}`, payload);
	},

	remove(id) {
		return http.delete(`/accounts/${encodeURIComponent(id)}`);
	},
};
