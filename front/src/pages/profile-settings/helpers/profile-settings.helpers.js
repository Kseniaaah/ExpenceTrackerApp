import {
	EMPTY_PASSWORD_SETTINGS_VALUES,
	EMPTY_PROFILE_SETTINGS_VALUES,
	PROFILE_SETTINGS_VALIDATION,
} from '../../../constants';

const { login: loginValidation, email: emailValidation, password: passwordValidation } =
	PROFILE_SETTINGS_VALIDATION;

export const getInitialProfileSettingsFormState = () => ({
	values: { ...EMPTY_PROFILE_SETTINGS_VALUES },
	errors: {},
	isValid: false,
	isSubmitting: false,
});

export const getInitialPasswordSettingsFormState = () => ({
	values: { ...EMPTY_PASSWORD_SETTINGS_VALUES },
	errors: {},
	isValid: false,
	isSubmitting: false,
});

export const validateProfileSettingsValues = (values) => {
	const { login = '', email = '' } = values;
	const errors = {};
	const loginValue = login.trim();
	const emailValue = email.trim();

	if (!loginValue) {
		errors.login = loginValidation.messages.required;
	} else if (!loginValidation.pattern.test(loginValue)) {
		errors.login = loginValidation.messages.invalid;
	} else if (loginValue.length < loginValidation.minLength) {
		errors.login = loginValidation.messages.minLength;
	} else if (loginValue.length > loginValidation.maxLength) {
		errors.login = loginValidation.messages.maxLength;
	}

	if (!emailValue) {
		errors.email = emailValidation.messages.required;
	} else if (!emailValidation.pattern.test(emailValue)) {
		errors.email = emailValidation.messages.invalid;
	}

	return {
		errors,
		isValid: Object.keys(errors).length === 0,
	};
};

export const validatePasswordSettingsValues = (values) => {
	const {
		currentPassword = '',
		newPassword = '',
		confirmPassword = '',
	} = values;
	const errors = {};

	if (!currentPassword) {
		errors.currentPassword = passwordValidation.messages.currentRequired;
	}

	if (!newPassword) {
		errors.newPassword = passwordValidation.messages.newRequired;
	} else if (!passwordValidation.pattern.test(newPassword)) {
		errors.newPassword = passwordValidation.messages.newInvalid;
	} else if (newPassword.length < passwordValidation.minLength) {
		errors.newPassword = passwordValidation.messages.newMinLength;
	} else if (newPassword.length > passwordValidation.maxLength) {
		errors.newPassword = passwordValidation.messages.newMaxLength;
	} else if (newPassword === currentPassword) {
		errors.newPassword = passwordValidation.messages.sameAsCurrent;
	}

	if (!confirmPassword) {
		errors.confirmPassword = passwordValidation.messages.confirmRequired;
	} else if (confirmPassword !== newPassword) {
		errors.confirmPassword = passwordValidation.messages.confirmMismatch;
	}

	return {
		errors,
		isValid: Object.keys(errors).length === 0,
	};
};

export const mapUserToProfileSettingsValues = ({
	login = '',
	email = '',
} = {}) => ({
	login: login ?? '',
	email: email ?? '',
});

export const buildProfileSettingsPayload = (values) => ({
	login: values.login.trim(),
	email: values.email.trim(),
});

export const buildPasswordSettingsPayload = (values) => ({
	currentPassword: values.currentPassword,
	password: values.newPassword,
});
