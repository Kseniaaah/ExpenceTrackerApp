const BASE_URL = 'http://localhost:3005';

export const http = {
	async get(path) {
		const res = await fetch(`${BASE_URL}${path}`);
		if (!res.ok) throw new Error(`GET ${path} failed: ${res.status}`);
		return res.json();
	},
};
