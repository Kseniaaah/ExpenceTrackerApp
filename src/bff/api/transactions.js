import { http } from './http';

const generateTransactionId = () => crypto.randomUUID();

export const transactionsApi = {
	getByUser(userId) {
		return http.get(`/operations?userId=${encodeURIComponent(userId)}`);
	},

	getById(id) {
		return http.get(`/operations/${encodeURIComponent(id)}`);
	},

	create(payload) {
		return http.post('/operations', {
			...payload,
			id: payload?.id ?? generateTransactionId(),
		});
	},

	update(id, payload) {
		return http.patch(`/operations/${encodeURIComponent(id)}`, payload);
	},

	remove(id) {
		return http.delete(`/operations/${encodeURIComponent(id)}`);
	},
};
