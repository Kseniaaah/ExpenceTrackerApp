import { parseAmountInput } from '../../../bff/transformers';
import { EMPTY_TRANSACTION_VALUES } from '../../../constants';

export const getInitialTransactionFormState = () => ({
	values: { ...EMPTY_TRANSACTION_VALUES },
	errors: {},
	isValid: false,
	isSubmitting: false,
});

export const validateTransactionValues = (values) => {
	const { amount = '', categoryId = '', accountId = '' } = values;
	const errors = {};
	const amountValue = amount.trim();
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

	return {
		errors,
		isValid: Object.keys(errors).length === 0,
	};
};
