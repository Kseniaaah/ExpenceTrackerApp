import { request } from '../utils/request';

export const loginRequest = ({ email, password }) =>
	request('/auth/login', 'POST', { email, password });

export const registerRequest = ({ login, email, password }) =>
	request('/auth/register', 'POST', { login, email, password });
