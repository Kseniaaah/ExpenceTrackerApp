import { http } from './http';

export const usersApi = {
	getById(id) {
		return http.get(`/users/${encodeURIComponent(id)}`);
	},

	getByEmail(email) {
		return http.get(`/users?email=${encodeURIComponent(email)}`);
	},

	update(id, payload) {
		return http.patch(`/users/${encodeURIComponent(id)}`, payload);
	},
};
