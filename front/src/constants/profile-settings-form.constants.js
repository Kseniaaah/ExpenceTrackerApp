export const EMPTY_PROFILE_SETTINGS_VALUES = {
	login: '',
	email: '',
};

export const EMPTY_PASSWORD_SETTINGS_VALUES = {
	currentPassword: '',
	newPassword: '',
	confirmPassword: '',
};

export const PROFILE_SETTINGS_VALIDATION = {
	login: {
		pattern: /^\w+$/,
		minLength: 3,
		maxLength: 15,
		messages: {
			required: 'Заполните логин',
			invalid: 'Неверный логин, допускаются только буквы и цифры',
			minLength: 'Минимум 3 символа',
			maxLength: 'Максимум 15 символов',
		},
	},
	email: {
		pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
		messages: {
			required: 'Заполните email',
			invalid: 'Неверный email',
		},
	},
	password: {
		pattern: /^[\w#%]+$/,
		minLength: 6,
		maxLength: 30,
		messages: {
			currentRequired: 'Введите текущий пароль',
			newRequired: 'Введите новый пароль',
			newInvalid: 'Допускаются только буквы, цифры и символы # %',
			newMinLength: 'Минимум 6 символов',
			newMaxLength: 'Максимум 30 символов',
			sameAsCurrent: 'Новый пароль должен отличаться от текущего',
			confirmRequired: 'Повторите новый пароль',
			confirmMismatch: 'Пароли не совпадают',
		},
	},
};

export const DEFAULT_PROFILE_SETTINGS_TEXTS = {
	pageTitle: 'Настройки',
	pageSubtitle: 'Обновите данные профиля и пароль',
	profileTitle: 'Профиль',
	profileSubmitLabel: 'Сохранить',
	securityTitle: 'Безопасность',
	securitySubmitLabel: 'Сохранить',
	savingLabel: 'Сохранение...',
	loginLabel: 'Логин',
	emailLabel: 'Email',
	currentPasswordLabel: 'Текущий пароль',
	newPasswordLabel: 'Новый пароль',
	confirmPasswordLabel: 'Повтор нового пароля',
	profileSuccessMessage: 'Данные профиля обновлены',
	passwordSuccessMessage: 'Пароль обновлен',
};
