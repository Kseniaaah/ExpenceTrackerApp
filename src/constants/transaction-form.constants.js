export const FORM_MODE = {
	CREATE: 'create',
	EDIT: 'edit',
};

export const EMPTY_TRANSACTION_VALUES = {
	amount: '',
	categoryId: '',
	accountId: '',
	comment: '',
};

export const DEFAULT_TRANSACTION_FORM_TEXTS = {
	submitLabel: 'Сохранить',
	deleteLabel: 'Удалить',
	amountLabel: 'Сумма',
	categoryLabel: 'Категория',
	accountLabel: 'Счет',
	commentLabel: 'Комментарий',
	categoryPlaceholder: 'Выберите категорию',
	accountPlaceholder: 'Выберите счет',
	commentPlaceholder: '',
	createTitle: 'Новая операция',
	editTitle: 'Редактирование операции',
	createSubtitle: 'Заполните данные о расходе или доходе',
	editSubtitle: 'Изменения будут применены после сохранения',
	savingLabel: 'Сохранение...',
};
