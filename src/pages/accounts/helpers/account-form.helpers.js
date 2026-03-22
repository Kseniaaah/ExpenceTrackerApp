import { parseAmountInput } from '../../../bff/transformers';
import { EMPTY_ACCOUNT_VALUES } from '../../../constants';

export const getInitialAccountFormState = () => ({
	values: { ...EMPTY_ACCOUNT_VALUES },
	errors: {},
	touchedFields: {},
	isSubmitted: false,
	isValid: false,
	isSubmitting: false,
});

export const validateAccountValues = (values, { isEditMode = false } = {}) => {
	const { name = '', type = '', balance = '' } = values;
	const errors = {};
	const nameValue = name.trim();

	if (!nameValue) {
		errors.name = 'Введите название счета';
	}

	if (!type) {
		errors.type = 'Укажите тип счета';
	}

	if (!isEditMode) {
		const balanceValue = balance.trim();
		const parsedBalance = parseAmountInput(balanceValue);

		if (!balanceValue) {
			errors.balance = 'Введите начальный баланс';
		} else if (!Number.isFinite(parsedBalance) || parsedBalance < 0) {
			errors.balance = 'Баланс не может быть отрицательным';
		}
	}

	return {
		errors,
		isValid: Object.keys(errors).length === 0,
	};
};

export const mapAccountToValues = ({
	name = '',
	type = '',
	balance = '',
} = {}) => ({
	name: name ?? '',
	type: type ?? '',
	balance: balance == null ? '' : String(balance),
});

export const buildCreateAccountPayload = ({ values, userId }) => ({
	userId,
	name: values.name.trim(),
	type: values.type,
	balance: parseAmountInput(values.balance),
});

export const buildEditAccountPayload = ({ values, userId, currentAccount }) => ({
	userId: currentAccount?.userId ?? userId,
	name: values.name.trim(),
	type: values.type,
});
