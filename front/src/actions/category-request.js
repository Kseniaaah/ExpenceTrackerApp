import { request } from '../utils/request';

export const createCategoryRequest = (payload) =>
	request('/categories', 'POST', payload);

export const getCategoryFormDataRequest = (categoryId) =>
	request(`/category-form-data?categoryId=${encodeURIComponent(categoryId)}`);

export const updateCategoryRequest = (categoryId, payload) =>
	request(`/categories/${encodeURIComponent(categoryId)}`, 'PATCH', payload);

export const deleteCategoryRequest = (categoryId) =>
	request(`/categories/${encodeURIComponent(categoryId)}`, 'DELETE');
