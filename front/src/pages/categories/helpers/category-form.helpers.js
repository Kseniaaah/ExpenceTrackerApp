import { EMPTY_CATEGORY_VALUES } from '../../../constants';

export const getInitialCategoryFormState = () => ({
	values: { ...EMPTY_CATEGORY_VALUES },
	errors: {},
	touchedFields: {},
	isSubmitted: false,
	isValid: false,
	isSubmitting: false,
});

export const validateCategoryValues = (values) => {
	const { name = '', type = '' } = values;
	const errors = {};
	const nameValue = name.trim();

	if (!nameValue) {
		errors.name = 'Введите название категории';
	}

	if (!type) {
		errors.type = 'Укажите тип категории';
	}

	return {
		errors,
		isValid: Object.keys(errors).length === 0,
	};
};

export const mapCategoryToValues = ({ name = '', type = '' } = {}) => ({
	name: name ?? '',
	type: type ?? '',
});

export const buildCreateCategoryPayload = ({ values, userId }) => ({
	userId,
	name: values.name.trim(),
	type: values.type,
});

export const buildEditCategoryPayload = ({ values, userId, currentCategory }) => ({
	userId: currentCategory?.userId ?? userId,
	name: values.name.trim(),
	type: values.type,
});
