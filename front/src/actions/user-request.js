import { request } from '../utils/request';

export const getUserByIdRequest = (userId) =>
	request(`/users/${encodeURIComponent(userId)}`);

export const getUsersByEmailRequest = (email) =>
	request(`/users?email=${encodeURIComponent(email)}`);

export const updateUserRequest = (userId, payload) =>
	request(`/users/${encodeURIComponent(userId)}`, 'PATCH', payload);
