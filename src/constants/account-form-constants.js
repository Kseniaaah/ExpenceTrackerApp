export const EMPTY_ACCOUNT_VALUES = {
	name: '',
	type: '',
	balance: '',
};

export const ACCOUNT_TYPE_META = {
	debit: {
		label: 'Дебетовая карта',
		iconId: 'fa-credit-card',
		iconSize: '22px',
	},
	credit: {
		label: 'Кредитная карта',
		iconId: 'fa-credit-card-alt',
		iconSize: '19px',
	},
	cash: {
		label: 'Наличные',
		iconId: 'fa-money',
		iconSize: '22px',
	},
	deposit: {
		label: 'Вклад',
		iconId: 'fa-database',
		iconSize: '20px',
	},
	other: {
		label: 'Прочее',
		iconId: 'fa-folder-o',
		iconSize: '22px',
	},
};

export const ACCOUNT_TYPE_LABELS = Object.fromEntries(
	Object.entries(ACCOUNT_TYPE_META).map(([value, meta]) => [value, meta.label]),
);

export const ACCOUNT_TYPE_OPTIONS = Object.entries(ACCOUNT_TYPE_META).map(
	([value, meta]) => ({
		value,
		label: meta.label,
	}),
);

export const DEFAULT_ACCOUNT_FORM_TEXTS = {
	submitLabel: 'Сохранить',
	deleteLabel: 'Удалить',
	nameLabel: 'Название счета',
	typeLabel: 'Тип счета',
	initialBalanceLabel: 'Начальный баланс',
	typePlaceholder: 'Выберите тип',
	createTitle: 'Новый счет',
	editTitle: 'Редактирование счета',
	createSubtitle: 'Заполните данные счета для учета операций',
	editSubtitle: 'Изменения будут применены после сохранения',
	savingLabel: 'Сохранение...',
};
