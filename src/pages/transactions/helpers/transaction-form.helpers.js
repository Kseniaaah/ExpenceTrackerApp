import { parseAmountInput } from '../../../bff/transformers';
import { EMPTY_TRANSACTION_VALUES } from '../../../constants';

export const getTodayDate = () => new Date().toISOString().slice(0, 10);

export const getInitialTransactionFormState = () => ({
	values: {
		...EMPTY_TRANSACTION_VALUES,
		date: getTodayDate(),
	},
	errors: {},
	touchedFields: {},
	isSubmitted: false,
	isValid: false,
	isSubmitting: false,
});

export const validateTransactionValues = (values) => {
	const { amount = '', date = '', categoryId = '', accountId = '' } = values;
	const errors = {};
	const amountValue = amount.trim();
	const dateValue = String(date).trim();
	const parsedAmount = parseAmountInput(amountValue);

	if (!amountValue) {
		errors.amount = 'Введите сумму';
	} else if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
		errors.amount = 'Сумма должна быть больше 0';
	}

	if (!categoryId) {
		errors.categoryId = 'Укажите категорию';
	}

	if (!accountId) {
		errors.accountId = 'Укажите счет';
	}

	if (!dateValue) {
		errors.date = 'Укажите дату операции';
	} else if (!/^\d{4}-\d{2}-\d{2}$/.test(dateValue)) {
		errors.date = 'Некорректная дата операции';
	}

	return {
		errors,
		isValid: Object.keys(errors).length === 0,
	};
};
