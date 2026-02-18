import { generateDate } from "./generate-date";

export const addUser = ( login, email, password) =>
	fetch('http://localhost:3005/users', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json;charset=utf-8'
			},
			body: JSON.stringify({
				login,
				email,
				password,
				registed_at: generateDate(),
				role_id: 1,
			}),
		}).then((createdUser) => createdUser.json());

