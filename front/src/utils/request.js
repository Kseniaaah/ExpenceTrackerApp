import { baseUrl } from '../constants';

export function request(url, method, data) {
	return fetch(baseUrl + url, {
		headers: {
			'content-type': 'application/json',
		},
		credentials: 'include',
		method: method || 'GET',
		body: data ? JSON.stringify(data) : undefined,
	}).then(async (res) => {
		const payload = await res.json();

		if (!res.ok) {
			throw new Error(payload?.error || `Request failed with status ${res.status}`);
		}

		if (payload?.error) {
			throw new Error(payload.error);
		}

		if (Object.prototype.hasOwnProperty.call(payload, 'data')) {
			return payload.data;
		}

		return payload;
	});
}
