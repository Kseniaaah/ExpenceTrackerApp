const BASE_URL = 'http://localhost:3005';

export const http = {
	async request(path, { method = 'GET', body, headers } = {}) {
		const hasBody = body !== undefined;
		const requestHeaders = new Headers(headers);

		if (hasBody && !requestHeaders.has('Content-Type')) {
			requestHeaders.set('Content-Type', 'application/json');
		}

		const response = await fetch(`${BASE_URL}${path}`, {
			method,
			headers: requestHeaders,
			body: hasBody ? JSON.stringify(body) : undefined,
		});

		if (!response.ok) {
			const errorText = await response.text();
			const message = `${method} ${path} failed: ${response.status}${
				errorText ? ` ${errorText}` : ''
			}`;

			throw new Error(message);
		}

		const isJsonResponse = response.headers
			.get('content-type')
			?.includes('application/json');
		return isJsonResponse ? response.json() : null;
	},

	get(path) {
		return this.request(path, { method: 'GET' });
	},

	post(path, body) {
		return this.request(path, { method: 'POST', body });
	},

	patch(path, body) {
		return this.request(path, { method: 'PATCH', body });
	},

	delete(path) {
		return this.request(path, { method: 'DELETE' });
	},
};
